#!/usr/bin/env node
/**
 * Full-Site Image Migration to Cloudflare R2 (100% Original Files, Per-Post Directory Isolation)
 *
 * R2 Bucket Directory Layout (`blog-media`):
 *   posts/<Post-Slug>/<filename>   — Per-post body images
 *   covers/<filename>              — Post cover images (from source/post_images/)
 *   thumbs/gallery/<filename>      — Gallery masonry thumbnails
 *   thumbs/footprint/<filename>    — Footprint & featured thumbnails
 *   site/<filename>                — Site banners, avatar, QR codes (from source/images/)
 *
 * Features:
 *   - Hard 9.5 GB circuit breaker BEFORE uploading (enforces 10 GB R2 free-tier cap)
 *   - 100% idempotent & resumable (skips objects already in R2 with identical byte size)
 *   - 12 concurrent uploads with automatic retry (3 attempts with exponential backoff)
 *   - Rewrites all Markdown posts, _data/*.yml, page frontmatter, and _config.butterfly.yml
 *   - Keeps local files untouched until user confirms deletion
 */

import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const SOURCE_DIR = path.join(REPO_ROOT, 'source')
const ENV_FILE = path.join(REPO_ROOT, '.env.r2')

const GB = 1024 * 1024 * 1024
const HARD_LIMIT_BYTES = 9.5 * GB
const CONCURRENCY = 12

function loadEnv() {
  const env = {}
  for (const rawLine of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eq = line.indexOf('=')
    if (eq === -1) continue
    env[line.slice(0, eq).trim()] = line.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '')
  }
  env.R2_ENDPOINT = env.R2_ENDPOINT.replace(/\/+$/, '')
  if (env.R2_ENDPOINT.endsWith('/' + env.R2_BUCKET)) {
    env.R2_ENDPOINT = env.R2_ENDPOINT.slice(0, -('/' + env.R2_BUCKET).length)
  }
  env.R2_PUBLIC_URL = env.R2_PUBLIC_URL.replace(/\/+$/, '')
  return env
}

const sha256Hex = (data) => crypto.createHash('sha256').update(data).digest('hex')
const hmac = (key, data) => crypto.createHmac('sha256', key).update(data).digest()

function encodeS3Key(key) {
  return key
    .split('/')
    .map((seg) => encodeURIComponent(seg).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase()))
    .join('/')
}

function mimeFor(filePath) {
  const ext = path.extname(filePath).toLowerCase()
  const map = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.avif': 'image/avif',
    '.svg': 'image/svg+xml',
  }
  return map[ext] || 'application/octet-stream'
}

function formatBytes(b) {
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`
  if (b < GB) return `${(b / (1024 * 1024)).toFixed(2)} MB`
  return `${(b / GB).toFixed(3)} GB`
}

async function s3Request(env, { method, key = '', query = {}, body = Buffer.alloc(0), headers = {} }) {
  const endpointUrl = new URL(env.R2_ENDPOINT)
  const host = endpointUrl.host
  const pathPart = key ? `/${env.R2_BUCKET}/${encodeS3Key(key)}` : `/${env.R2_BUCKET}`
  const canonicalQuery = Object.keys(query)
    .sort()
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`)
    .join('&')

  const now = new Date()
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '')
  const dateStamp = amzDate.slice(0, 8)
  const payloadBuf = Buffer.isBuffer(body) ? body : Buffer.from(body)
  const payloadHash = sha256Hex(payloadBuf)

  const lowerHeaders = {
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  }
  for (const [k, v] of Object.entries(headers)) lowerHeaders[k.toLowerCase()] = String(v).trim()

  const signedHeaderKeys = Object.keys(lowerHeaders).sort()
  const canonicalHeaders = signedHeaderKeys.map((k) => `${k}:${lowerHeaders[k]}\n`).join('')
  const signedHeaders = signedHeaderKeys.join(';')
  const canonicalRequest = [method, pathPart, canonicalQuery, canonicalHeaders, signedHeaders, payloadHash].join('\n')
  const credentialScope = `${dateStamp}/auto/s3/aws4_request`
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, credentialScope, sha256Hex(canonicalRequest)].join('\n')

  const kDate = hmac('AWS4' + env.R2_SECRET_ACCESS_KEY, dateStamp)
  const kRegion = hmac(kDate, 'auto')
  const kService = hmac(kRegion, 's3')
  const kSigning = hmac(kService, 'aws4_request')
  const signature = crypto.createHmac('sha256', kSigning).update(stringToSign).digest('hex')
  const authorization = `AWS4-HMAC-SHA256 Credential=${env.R2_ACCESS_KEY_ID}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`

  const finalUrl = `${env.R2_ENDPOINT}${pathPart}${canonicalQuery ? '?' + canonicalQuery : ''}`
  const fetchHeaders = { ...lowerHeaders, authorization }
  delete fetchHeaders.host

  return fetch(finalUrl, {
    method,
    headers: fetchHeaders,
    body: method === 'GET' || method === 'HEAD' || method === 'DELETE' ? undefined : payloadBuf,
  })
}

async function listAllObjects(env) {
  const objects = []
  let token = ''
  while (true) {
    const query = { 'list-type': '2', 'max-keys': '1000' }
    if (token) query['continuation-token'] = token
    const res = await s3Request(env, { method: 'GET', query })
    const xml = await res.text()
    if (!res.ok) throw new Error(`ListObjectsV2 HTTP ${res.status}: ${xml.slice(0, 200)}`)
    for (const m of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
      const blk = m[1]
      const key = ((blk.match(/<Key>([\s\S]*?)<\/Key>/) || [])[1] || '')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      const size = Number((blk.match(/<Size>(\d+)<\/Size>/) || [])[1] || 0)
      objects.push({ key, size })
    }
    const isTrunc = /<IsTruncated>true<\/IsTruncated>/.test(xml)
    const next = (xml.match(/<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/) || [])[1]
    if (!isTrunc || !next) break
    token = next
  }
  return objects
}

const IMAGE_EXTS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.svg'])

function collectUploadTasks() {
  const tasks = [] // { localPath, r2Key, size }

  // 1. Per-post asset folders: source/_posts/<Slug>/* -> posts/<Slug>/*
  const postsDir = path.join(SOURCE_DIR, '_posts')
  for (const entry of fs.readdirSync(postsDir).sort()) {
    const full = path.join(postsDir, entry)
    if (!fs.statSync(full).isDirectory()) continue
    for (const fn of fs.readdirSync(full).sort()) {
      if (fn.startsWith('.')) continue
      const fp = path.join(full, fn)
      if (!fs.statSync(fp).isFile()) continue
      if (!IMAGE_EXTS.has(path.extname(fn).toLowerCase())) continue
      tasks.push({ localPath: fp, r2Key: `posts/${entry}/${fn}`, size: fs.statSync(fp).size })
    }
  }

  // 2. Post covers: source/post_images/* -> covers/*
  const coversDir = path.join(SOURCE_DIR, 'post_images')
  for (const fn of fs.readdirSync(coversDir).sort()) {
    if (fn.startsWith('.')) continue
    const fp = path.join(coversDir, fn)
    if (!fs.statSync(fp).isFile() || !IMAGE_EXTS.has(path.extname(fn).toLowerCase())) continue
    tasks.push({ localPath: fp, r2Key: `covers/${fn}`, size: fs.statSync(fp).size })
  }

  // 3. Gallery & Footprint thumbs -> thumbs/gallery/* & thumbs/footprint/*
  for (const kind of ['gallery', 'footprint']) {
    const dir = path.join(SOURCE_DIR, kind, 'thumbs')
    if (!fs.existsSync(dir)) continue
    for (const fn of fs.readdirSync(dir).sort()) {
      if (fn.startsWith('.')) continue
      const fp = path.join(dir, fn)
      if (!fs.statSync(fp).isFile() || !IMAGE_EXTS.has(path.extname(fn).toLowerCase())) continue
      tasks.push({ localPath: fp, r2Key: `thumbs/${kind}/${fn}`, size: fs.statSync(fp).size })
    }
  }

  // 4. Site theme images: source/images/* -> site/*
  const siteDir = path.join(SOURCE_DIR, 'images')
  for (const fn of fs.readdirSync(siteDir).sort()) {
    if (fn.startsWith('.')) continue
    const fp = path.join(siteDir, fn)
    if (!fs.statSync(fp).isFile() || !IMAGE_EXTS.has(path.extname(fn).toLowerCase())) continue
    tasks.push({ localPath: fp, r2Key: `site/${fn}`, size: fs.statSync(fp).size })
  }

  return tasks
}

async function uploadOneWithRetry(env, task, maxAttempts = 4) {
  const buf = fs.readFileSync(task.localPath)
  const contentType = mimeFor(task.localPath)
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await s3Request(env, {
        method: 'PUT',
        key: task.r2Key,
        body: buf,
        headers: {
          'content-type': contentType,
          'cache-control': 'public, max-age=31536000, immutable',
        },
      })
      if (res.ok) return
      const errTxt = (await res.text()).slice(0, 160)
      if (attempt === maxAttempts) throw new Error(`HTTP ${res.status}: ${errTxt}`)
    } catch (err) {
      if (attempt === maxAttempts) throw err
    }
    await new Promise((r) => setTimeout(r, 800 * attempt))
  }
}

async function main() {
  const env = loadEnv()
  const R2 = env.R2_PUBLIC_URL

  console.log('1/4 扫描 R2 现有对象并清理旧 .avif 试点文件...')
  const existing = await listAllObjects(env)
  const avifOld = existing.filter((o) => o.key.endsWith('.avif'))
  for (const o of avifOld) {
    const res = await s3Request(env, { method: 'DELETE', key: o.key })
    if (!res.ok) throw new Error(`Failed deleting old avif ${o.key}: HTTP ${res.status}`)
  }
  if (avifOld.length) console.log(`    已清理 ${avifOld.length} 个旧 .avif 试点对象`)

  const remainingExisting = existing.filter((o) => !o.key.endsWith('.avif'))
  const existingMap = new Map(remainingExisting.map((o) => [o.key, o.size]))
  const existingBytes = remainingExisting.reduce((a, o) => a + o.size, 0)

  console.log('2/4 统计全站图片清单并执行 9.5 GB 容量硬熔断校验...')
  const allTasks = collectUploadTasks()
  const toUpload = allTasks.filter((t) => existingMap.get(t.r2Key) !== t.size)
  const skippedCount = allTasks.length - toUpload.length

  // Calculate projected final size cleanly
  const finalMap = new Map(existingMap)
  for (const t of allTasks) finalMap.set(t.r2Key, t.size)
  let projectedBytes = 0
  for (const sz of finalMap.values()) projectedBytes += sz

  const uploadBytes = toUpload.reduce((a, t) => a + t.size, 0)
  console.log(`    全站图片总计: ${allTasks.length} 个 (${formatBytes(allTasks.reduce((a, t) => a + t.size, 0))})`)
  console.log(`    R2 已有跳过 : ${skippedCount} 个 (${formatBytes(existingBytes)})`)
  console.log(`    本次需上传  : ${toUpload.length} 个 (${formatBytes(uploadBytes)})`)
  console.log(`    预计最终占用: ${formatBytes(projectedBytes)} / 10.000 GB (硬熔断上限 9.500 GB)`)

  if (projectedBytes > HARD_LIMIT_BYTES) {
    console.error(`ABORT: 预计占用 ${formatBytes(projectedBytes)} 超过 9.5 GB 安全红线！`)
    process.exit(2)
  }

  console.log(`3/4 开始并发上传（并发度=${CONCURRENCY}）...`)
  const tStart = Date.now()
  let done = 0
  let doneBytes = 0
  let cursor = 0
  const failures = []

  async function worker() {
    while (true) {
      const idx = cursor++
      if (idx >= toUpload.length) return
      const task = toUpload[idx]
      try {
        await uploadOneWithRetry(env, task)
        done++
        doneBytes += task.size
        if (done % 100 === 0 || done === toUpload.length) {
          const sec = ((Date.now() - tStart) / 1000).toFixed(1)
          const mbps = (doneBytes / (1024 * 1024) / Math.max(0.1, (Date.now() - tStart) / 1000)).toFixed(2)
          console.log(`    进度: ${done}/${toUpload.length} (${formatBytes(doneBytes)} / ${formatBytes(uploadBytes)}, ${mbps} MB/s, ${sec}s)`)
        }
      } catch (err) {
        failures.push({ key: task.r2Key, error: err.message })
        console.error(`    FAIL ${task.r2Key}: ${err.message}`)
      }
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, () => worker()))
  if (failures.length) {
    console.error(`ABORT: ${failures.length} 个文件上传失败，暂不改写本地 Markdown。`)
    process.exit(1)
  }

  console.log('4/4 全部上传成功！开始重写全站 Markdown / YAML / 主题配置为 R2 CDN 链接...')
  const r2Url = (key) => `${R2}/${encodeS3Key(key)}`
  const uploadedKeySet = new Set(allTasks.map((t) => t.r2Key))

  // 4a. Rewrite all 92 posts in source/_posts/*.md
  const postsDir = path.join(SOURCE_DIR, '_posts')
  let postsModified = 0
  let coversRewritten = 0
  let bodyImgsRewritten = 0

  for (const fn of fs.readdirSync(postsDir).sort()) {
    if (!fn.endsWith('.md')) continue
    const slug = fn.slice(0, -3)
    const mdPath = path.join(postsDir, fn)
    const orig = fs.readFileSync(mdPath, 'utf8')
    let txt = orig

    // Rewrite frontmatter `cover:` (both ../post_images/<file> and old R2 .avif cover)
    txt = txt.replace(/^(cover:\s*)(.+)$/m, (full, prefix, rawVal) => {
      const val = rawVal.trim().replace(/^['"]|['"]$/g, '')
      if (val.startsWith('../post_images/')) {
        const fname = val.slice('../post_images/'.length)
        const key = `covers/${fname}`
        if (uploadedKeySet.has(key)) {
          coversRewritten++
          return `${prefix}${r2Url(key)}`
        }
      } else if (val.startsWith(`${R2}/covers/`) && val.endsWith('.avif')) {
        const stem = decodeURIComponent(val.slice(`${R2}/covers/`.length)).replace(/\.avif$/i, '')
        const jpgKey = `covers/${stem}.jpg`
        if (uploadedKeySet.has(jpgKey)) {
          coversRewritten++
          return `${prefix}${r2Url(jpgKey)}`
        }
      }
      return full
    })

    // Protect fenced code blocks so we never rewrite example snippets like <title>/<image>.png
    const codeBlocks = []
    txt = txt.replace(/```[\s\S]*?```/g, (block) => {
      codeBlocks.push(block)
      return `__CODE_BLOCK_${codeBlocks.length - 1}__`
    })

    // Rewrite Markdown images ![alt](target)
    txt = txt.replace(/!\[([^\]]*)\]\(([^)\s]+)([^)]*)\)/g, (full, alt, target, rest) => {
      // Handle old Paris R2 .avif links -> switch back to original .jpg
      if (target.startsWith(`${R2}/posts/${slug}/`) && target.endsWith('.avif')) {
        const stem = decodeURIComponent(target.slice(`${R2}/posts/${slug}/`.length)).replace(/\.avif$/i, '')
        const jpgKey = `posts/${slug}/${stem}.jpg`
        if (uploadedKeySet.has(jpgKey)) {
          bodyImgsRewritten++
          return `![${alt}](${r2Url(jpgKey)}${rest})`
        }
      }
      if (/^https?:\/\//i.test(target) || target.includes('<')) return full
      const norm = target.replace(/\\/g, '/')
      let key = ''
      if (norm.startsWith(`${slug}/`)) {
        key = `posts/${norm}`
      } else if (norm.startsWith('../post_images/')) {
        key = `covers/${norm.slice('../post_images/'.length)}`
      } else if (norm.startsWith('/images/')) {
        key = `site/${norm.slice('/images/'.length)}`
      } else if (!norm.includes('/')) {
        key = `posts/${slug}/${norm}`
      }
      if (key && uploadedKeySet.has(key)) {
        bodyImgsRewritten++
        return `![${alt}](${r2Url(key)}${rest})`
      }
      return full
    })

    // Rewrite HTML <img src="..."> (e.g. Travel-Notes-of-Italy)
    txt = txt.replace(/(<img\b[^>]*\bsrc=["'])([^"']+)(["'][^>]*>)/gi, (full, pre, src, post) => {
      if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return full
      const norm = src.replace(/\\/g, '/')
      let key = norm.includes('/') ? `posts/${norm.replace(/^\/+/, '')}` : `posts/${slug}/${norm}`
      if (uploadedKeySet.has(key)) {
        bodyImgsRewritten++
        return `${pre}${r2Url(key)}${post}`
      }
      return full
    })

    // Restore code blocks
    txt = txt.replace(/__CODE_BLOCK_(\d+)__/g, (_, i) => codeBlocks[Number(i)])

    if (txt !== orig) {
      fs.writeFileSync(mdPath, txt, 'utf8')
      postsModified++
    }
  }
  console.log(`    已更新 ${postsModified} 篇博文（封面 ${coversRewritten} 处，正文图片 ${bodyImgsRewritten} 处）`)

  // 4b. Rewrite source/_data/featured.yml
  const featPath = path.join(SOURCE_DIR, '_data/featured.yml')
  let featTxt = fs.readFileSync(featPath, 'utf8')
  featTxt = featTxt.replace(/\/footprint\/thumbs\/([^\s"']+)/g, (_, fn) => r2Url(`thumbs/footprint/${fn}`))
  fs.writeFileSync(featPath, featTxt, 'utf8')

  // 4c. Rewrite source/_data/footprint.yml
  const fpPath = path.join(SOURCE_DIR, '_data/footprint.yml')
  let fpTxt = fs.readFileSync(fpPath, 'utf8')
  fpTxt = fpTxt.replace(/\/footprint\/thumbs\/([^\s"']+)/g, (_, fn) => r2Url(`thumbs/footprint/${fn}`))
  fs.writeFileSync(fpPath, fpTxt, 'utf8')

  // 4d. Rewrite source/_data/gallery.yml (both thumb: AND full: pointing to R2!)
  const gyPath = path.join(SOURCE_DIR, '_data/gallery.yml')
  const gyLines = fs.readFileSync(gyPath, 'utf8').split('\n')
  const gyOut = []
  let curSlug = ''
  for (let i = 0; i < gyLines.length; i++) {
    let line = gyLines[i]
    const sm = line.match(/^\s*slug:\s*(\S+)/)
    if (sm) curSlug = sm[1]
    // Skip any existing full: line so we regenerate cleanly for ALL 144 items
    if (/^\s*full:\s*/.test(line)) continue
    line = line.replace(/\/gallery\/thumbs\/([^\s"']+)/g, (_, fn) => r2Url(`thumbs/gallery/${fn}`))
    gyOut.push(line)
    const fm = line.match(/^\s*file:\s*"([^"]+)"/)
    if (fm && curSlug) {
      const key = `posts/${curSlug}/${fm[1]}`
      if (uploadedKeySet.has(key)) {
        gyOut.push(`    full: "${r2Url(key)}"`)
      }
    }
  }
  fs.writeFileSync(gyPath, gyOut.join('\n'), 'utf8')

  // 4e. Rewrite top_img in source/about/index.md, source/gallery/index.md, source/footprint/index.md
  for (const rel of ['about/index.md', 'gallery/index.md', 'footprint/index.md']) {
    const p = path.join(SOURCE_DIR, rel)
    if (!fs.existsSync(p)) continue
    let t = fs.readFileSync(p, 'utf8')
    t = t.replace(/\/images\/([^\s"']+)/g, (m, fn) => uploadedKeySet.has(`site/${fn}`) ? r2Url(`site/${fn}`) : m)
    fs.writeFileSync(p, t, 'utf8')
  }

  // 4f. Rewrite _config.butterfly.yml site images (/images/... -> R2 site/...)
  const bfPath = path.join(REPO_ROOT, '_config.butterfly.yml')
  let bfTxt = fs.readFileSync(bfPath, 'utf8')
  bfTxt = bfTxt.replace(/(\s+)(\/images\/([^\s"']+))/g, (m, ws, _, fn) =>
    uploadedKeySet.has(`site/${fn}`) ? `${ws}${r2Url(`site/${fn}`)}` : m
  )
  fs.writeFileSync(bfPath, bfTxt, 'utf8')

  console.log('\n✅ 全站图片已全部上传至 Cloudflare R2 并完成本地全量链接替换！')
}

main().catch((err) => {
  console.error('FATAL:', err)
  process.exit(1)
})
