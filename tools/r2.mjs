#!/usr/bin/env node
/**
 * Cloudflare R2 Media Manager (Zero-Dependency AWS SigV4 Client)
 *
 * Default image pipeline (per AGENTS.md):
 *   - Format: original untouched (.jpg/.png/.webp/...), cross-platform (Windows/macOS/Linux)
 *   - Optional compression on macOS via --format avif|jpg (smart fallback if not smaller)
 *   - Enforces the 10 GB free-tier hard circuit breaker (9.5 GB hard stop, 8.5 GB warning)
 *
 * Commands:
 *   node tools/r2.mjs status
 *   node tools/r2.mjs test
 *   node tools/r2.mjs upload <file_or_dir> --prefix <posts/Slug|videos/Slug|covers>
 *       [--format avif|jpg|original] [--quality 85] [--max-short 0] [--max-px 0] [--no-compress]
 *   node tools/r2.mjs delete <key>
 *   node tools/r2.mjs delete-prefix <prefix>
 */

import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import crypto from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '..')
const ENV_FILE = path.join(REPO_ROOT, '.env.r2')

const GB = 1024 * 1024 * 1024
const FREE_LIMIT_BYTES = 10 * GB
const HARD_LIMIT_BYTES = 9.5 * GB
const WARN_LIMIT_BYTES = 8.5 * GB

function loadEnv() {
  if (!fs.existsSync(ENV_FILE)) {
    console.error(`ERROR: 未找到 ${ENV_FILE}，请参考 .env.r2.example 创建并填入凭证。`)
    process.exit(1)
  }
  const env = {}
  for (const rawLine of fs.readFileSync(ENV_FILE, 'utf8').split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eq = line.indexOf('=')
    if (eq === -1) continue
    const key = line.slice(0, eq).trim()
    let val = line.slice(eq + 1).trim()
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1)
    }
    env[key] = val
  }
  const required = ['R2_ENDPOINT', 'R2_BUCKET', 'R2_PUBLIC_URL', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY']
  for (const k of required) {
    if (!env[k] || /替换|粘贴|补全/.test(env[k])) {
      console.error(`ERROR: .env.r2 中 ${k} 尚未填写完整。`)
      process.exit(1)
    }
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

async function s3Request(env, { method, key = '', query = {}, body = Buffer.alloc(0), headers = {} }) {
  const endpointUrl = new URL(env.R2_ENDPOINT)
  const host = endpointUrl.host
  const pathPart = key ? `/${env.R2_BUCKET}/${encodeS3Key(key)}` : `/${env.R2_BUCKET}`

  const sortedQueryKeys = Object.keys(query).sort()
  const canonicalQuery = sortedQueryKeys
    .map((k) => `${encodeURIComponent(k)}=${encodeURIComponent(query[k])}`)
    .join('&')

  const now = new Date()
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '')
  const dateStamp = amzDate.slice(0, 8)
  const region = 'auto'
  const service = 's3'

  const payloadBuf = Buffer.isBuffer(body) ? body : Buffer.from(body)
  const payloadHash = sha256Hex(payloadBuf)

  const reqHeaders = {
    host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
    ...headers,
  }

  const lowerHeaders = {}
  for (const [k, v] of Object.entries(reqHeaders)) {
    lowerHeaders[k.toLowerCase()] = String(v).trim()
  }
  const signedHeaderKeys = Object.keys(lowerHeaders).sort()
  const canonicalHeaders = signedHeaderKeys.map((k) => `${k}:${lowerHeaders[k]}\n`).join('')
  const signedHeaders = signedHeaderKeys.join(';')

  const canonicalRequest = [method, pathPart, canonicalQuery, canonicalHeaders, signedHeaders, payloadHash].join('\n')
  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`
  const stringToSign = ['AWS4-HMAC-SHA256', amzDate, credentialScope, sha256Hex(canonicalRequest)].join('\n')

  const kDate = hmac('AWS4' + env.R2_SECRET_ACCESS_KEY, dateStamp)
  const kRegion = hmac(kDate, region)
  const kService = hmac(kRegion, service)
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

async function listAllObjects(env, prefix = '') {
  const objects = []
  let continuationToken = ''
  while (true) {
    const query = { 'list-type': '2', 'max-keys': '1000' }
    if (prefix) query.prefix = prefix
    if (continuationToken) query['continuation-token'] = continuationToken

    const res = await s3Request(env, { method: 'GET', query })
    const xml = await res.text()
    if (!res.ok) {
      throw new Error(`ListObjectsV2 failed (HTTP ${res.status}): ${xml.slice(0, 300)}`)
    }
    for (const m of xml.matchAll(/<Contents>([\s\S]*?)<\/Contents>/g)) {
      const block = m[1]
      const key = (block.match(/<Key>([\s\S]*?)<\/Key>/) || [])[1] || ''
      const size = Number((block.match(/<Size>(\d+)<\/Size>/) || [])[1] || 0)
      objects.push({
        key: key.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'),
        size,
      })
    }
    const isTrunc = /<IsTruncated>true<\/IsTruncated>/.test(xml)
    const nextToken = (xml.match(/<NextContinuationToken>([\s\S]*?)<\/NextContinuationToken>/) || [])[1]
    if (!isTrunc || !nextToken) break
    continuationToken = nextToken
  }
  return objects
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < GB) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
  return `${(bytes / GB).toFixed(3)} GB`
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
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.mov': 'video/quicktime',
    '.txt': 'text/plain; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
  }
  return map[ext] || 'application/octet-stream'
}

// Compile a tiny cached macOS native ImageIO AVIF encoder once in /tmp
function ensureAvifHelper() {
  const binPath = path.join(os.tmpdir(), 'blog-r2-avif-encoder-v1')
  if (fs.existsSync(binPath)) return binPath
  const srcPath = path.join(os.tmpdir(), 'blog-r2-avif-encoder-v1.swift')
  const swiftCode = `
import Foundation
import ImageIO

guard CommandLine.arguments.count >= 4 else { exit(2) }
let srcPath = CommandLine.arguments[1]
let dstPath = CommandLine.arguments[2]
let quality = Double(CommandLine.arguments[3]) ?? 0.85
let maxShort = Int(CommandLine.arguments.count > 4 ? CommandLine.arguments[4] : "0") ?? 0

guard let src = CGImageSourceCreateWithURL(URL(fileURLWithPath: srcPath) as CFURL, nil) else { exit(3) }
var cgImg: CGImage?
if maxShort > 0,
   let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any],
   let pw = props[kCGImagePropertyPixelWidth] as? Int,
   let ph = props[kCGImagePropertyPixelHeight] as? Int,
   min(pw, ph) > maxShort {
    let scale = Double(maxShort) / Double(min(pw, ph))
    let maxPix = Int(round(Double(max(pw, ph)) * scale))
    let opts: [CFString: Any] = [
        kCGImageSourceCreateThumbnailFromImageAlways: true,
        kCGImageSourceCreateThumbnailWithTransform: true,
        kCGImageSourceThumbnailMaxPixelSize: maxPix
    ]
    cgImg = CGImageSourceCreateThumbnailAtIndex(src, 0, opts as CFDictionary)
} else {
    // Respect EXIF orientation by reading properties and applying transform if needed
    let props = CGImageSourceCopyPropertiesAtIndex(src, 0, nil) as? [CFString: Any]
    let orient = (props?[kCGImagePropertyOrientation] as? Int) ?? 1
    if orient != 1,
       let pw = props?[kCGImagePropertyPixelWidth] as? Int,
       let ph = props?[kCGImagePropertyPixelHeight] as? Int {
        let opts: [CFString: Any] = [
            kCGImageSourceCreateThumbnailFromImageAlways: true,
            kCGImageSourceCreateThumbnailWithTransform: true,
            kCGImageSourceThumbnailMaxPixelSize: max(pw, ph)
        ]
        cgImg = CGImageSourceCreateThumbnailAtIndex(src, 0, opts as CFDictionary)
    } else {
        cgImg = CGImageSourceCreateImageAtIndex(src, 0, nil)
    }
}

guard let img = cgImg,
      let dst = CGImageDestinationCreateWithURL(URL(fileURLWithPath: dstPath) as CFURL, "public.avif" as CFString, 1, nil) else { exit(4) }
let encOpts: [CFString: Any] = [kCGImageDestinationLossyCompressionQuality: quality]
CGImageDestinationAddImage(dst, img, encOpts as CFDictionary)
guard CGImageDestinationFinalize(dst) else { exit(5) }
`
  fs.writeFileSync(srcPath, swiftCode, 'utf8')
  execFileSync('swiftc', ['-O', srcPath, '-o', binPath], { stdio: 'inherit' })
  return binPath
}

function getImageDims(filePath) {
  const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', filePath], { encoding: 'utf8' })
  const w = Number((out.match(/pixelWidth:\s*(\d+)/) || [])[1] || 0)
  const h = Number((out.match(/pixelHeight:\s*(\d+)/) || [])[1] || 0)
  return { w, h }
}

function prepareImage(srcPath, { format, quality, maxShort, maxPx, noCompress }) {
  const ext = path.extname(srcPath).toLowerCase()
  const isImg = ['.jpg', '.jpeg', '.png'].includes(ext)
  if (noCompress || format === 'original' || !isImg) {
    return { uploadPath: srcPath, finalName: path.basename(srcPath), cleanup: null }
  }

  const origSize = fs.statSync(srcPath).size
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'r2-opt-'))
  const base = path.basename(srcPath, ext)

  if (format === 'avif' && process.platform === 'darwin') {
    const helper = ensureAvifHelper()
    const outPath = path.join(tmpDir, `${base}.avif`)
    try {
      execFileSync(helper, [srcPath, outPath, String(quality / 100), String(maxShort || 0)], { stdio: 'ignore' })
      if (fs.existsSync(outPath) && fs.statSync(outPath).size < origSize) {
        return {
          uploadPath: outPath,
          finalName: `${base}.avif`,
          cleanup: () => fs.rmSync(tmpDir, { recursive: true, force: true }),
        }
      }
    } catch {
      // Fall back to original untouched on any encoder failure
    }
    fs.rmSync(tmpDir, { recursive: true, force: true })
    return { uploadPath: srcPath, finalName: path.basename(srcPath), cleanup: null }
  }

  if (format === 'jpg' && process.platform === 'darwin') {
    const outPath = path.join(tmpDir, `${base}.jpg`)
    const args = ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(quality)]
    if (maxShort > 0) {
      const { w, h } = getImageDims(srcPath)
      if (Math.min(w, h) > maxShort) {
        const newMax = Math.round(Math.max(w, h) * (maxShort / Math.min(w, h)))
        args.push('-Z', String(newMax))
      }
    } else if (maxPx > 0) {
      args.push('-Z', String(maxPx))
    }
    args.push(srcPath, '--out', outPath)
    execFileSync('sips', args, { stdio: 'ignore' })
    if (fs.existsSync(outPath) && fs.statSync(outPath).size < origSize) {
      return {
        uploadPath: outPath,
        finalName: `${base}.jpg`,
        cleanup: () => fs.rmSync(tmpDir, { recursive: true, force: true }),
      }
    }
  }

  fs.rmSync(tmpDir, { recursive: true, force: true })
  return { uploadPath: srcPath, finalName: path.basename(srcPath), cleanup: null }
}

async function cmdStatus(env) {
  const objects = await listAllObjects(env)
  const totalBytes = objects.reduce((acc, o) => acc + o.size, 0)
  const pct = ((totalBytes / FREE_LIMIT_BYTES) * 100).toFixed(2)
  console.log(`Bucket      : ${env.R2_BUCKET}`)
  console.log(`Public URL  : ${env.R2_PUBLIC_URL}`)
  console.log(`Objects     : ${objects.length}`)
  console.log(`Used Space  : ${formatBytes(totalBytes)} / 10.000 GB (${pct}%)`)
  console.log(`Safe Margin : ${formatBytes(Math.max(0, HARD_LIMIT_BYTES - totalBytes))} remaining before 9.5 GB hard stop`)
  if (totalBytes >= HARD_LIMIT_BYTES) {
    console.error('CRITICAL: 已触及 9.5 GB 硬熔断红线，禁止继续上传！')
    process.exitCode = 2
  } else if (totalBytes >= WARN_LIMIT_BYTES) {
    console.warn('WARNING: 已超过 8.5 GB 预警阈值，请及时清理旧大文件！')
  }
}

async function cmdTest(env) {
  const testKey = '_healthcheck/r2-ping.txt'
  const payload = `r2-ok-${Date.now()}\n`

  console.log('1/4 检查 Bucket 列表权限与当前用量...')
  const objects = await listAllObjects(env)
  const used = objects.reduce((acc, o) => acc + o.size, 0)
  console.log(`    OK — 当前对象数: ${objects.length}, 已用空间: ${formatBytes(used)} / 10 GB`)

  console.log('2/4 测试 S3 API 写入...')
  const putRes = await s3Request(env, {
    method: 'PUT',
    key: testKey,
    body: Buffer.from(payload, 'utf8'),
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  })
  if (!putRes.ok) {
    throw new Error(`PUT failed (HTTP ${putRes.status}): ${(await putRes.text()).slice(0, 300)}`)
  }
  console.log(`    OK — PUT HTTP ${putRes.status}`)

  console.log('3/4 测试 Public Development URL 公网读取...')
  const pubUrl = `${env.R2_PUBLIC_URL}/${testKey}`
  const getRes = await fetch(pubUrl, { headers: { 'cache-control': 'no-cache' } })
  const text = await getRes.text()
  if (!getRes.ok || text !== payload) {
    throw new Error(`Public GET mismatch (HTTP ${getRes.status}): ${text.slice(0, 120)}`)
  }
  console.log(`    OK — GET ${pubUrl} HTTP ${getRes.status} (内容完全一致)`)

  console.log('4/4 清理测试文件...')
  const delRes = await s3Request(env, { method: 'DELETE', key: testKey })
  if (!delRes.ok) {
    throw new Error(`DELETE failed (HTTP ${delRes.status})`)
  }
  console.log(`    OK — DELETE HTTP ${delRes.status}`)
  console.log('\n✅ Cloudflare R2 写入 / 公网读取 / 删除全链路验证通过！')
}

async function cmdUpload(env, args) {
  const target = args[0]
  if (!target) {
    console.error('用法: node tools/r2.mjs upload <文件或目录> --prefix <posts/Slug|videos/Slug|covers> [--format avif|jpg|original] [--quality 85] [--max-short 0] [--no-compress]')
    process.exit(1)
  }
  let prefix = ''
  let format = 'original'
  let quality = 85
  let maxShort = 0
  let maxPx = 0
  let noCompress = false
  let manifestOut = ''
  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--prefix' && args[i + 1]) prefix = args[++i].replace(/^\/+|\/+$/g, '')
    else if (args[i] === '--format' && args[i + 1]) format = args[++i].toLowerCase()
    else if (args[i] === '--quality' && args[i + 1]) quality = Number(args[++i])
    else if (args[i] === '--max-short' && args[i + 1]) maxShort = Number(args[++i])
    else if (args[i] === '--max-px' && args[i + 1]) maxPx = Number(args[++i])
    else if (args[i] === '--manifest' && args[i + 1]) manifestOut = args[++i]
    else if (args[i] === '--no-compress') noCompress = true
  }
  if (!prefix) {
    console.error('ERROR: 请通过 --prefix 指定目录前缀（例如 --prefix posts/Travel-Notes-of-Paris）')
    process.exit(1)
  }

  const absTarget = path.resolve(target)
  const stat = fs.statSync(absTarget)
  const files = stat.isDirectory()
    ? fs.readdirSync(absTarget)
        .filter((f) => !f.startsWith('.'))
        .sort()
        .map((f) => path.join(absTarget, f))
        .filter((p) => fs.statSync(p).isFile())
    : [absTarget]

  const prepared = files.map((f) => ({
    original: f,
    origName: path.basename(f),
    ...prepareImage(f, { format, quality, maxShort, maxPx, noCompress }),
  }))

  try {
    const batchBytes = prepared.reduce((acc, item) => acc + fs.statSync(item.uploadPath).size, 0)
    const existing = await listAllObjects(env)
    const existingMap = new Map(existing.map((o) => [o.key, o.size]))
    const usedBytes = existing.reduce((acc, o) => acc + o.size, 0)

    // Subtract bytes of keys that will be overwritten
    let netAddBytes = 0
    for (const item of prepared) {
      const key = `${prefix}/${item.finalName}`
      const sz = fs.statSync(item.uploadPath).size
      netAddBytes += sz - (existingMap.get(key) || 0)
    }

    if (usedBytes + netAddBytes > HARD_LIMIT_BYTES) {
      console.error(
        `ABORT: 当前已用 ${formatBytes(usedBytes)} + 净增 ${formatBytes(netAddBytes)} = ${formatBytes(usedBytes + netAddBytes)}，超过 9.5 GB 安全熔断上限！`
      )
      process.exit(2)
    }

    if (usedBytes + netAddBytes > WARN_LIMIT_BYTES) {
      console.warn(`WARNING: 上传后总用量将达 ${formatBytes(usedBytes + netAddBytes)}（接近 10 GB 免费上限）。`)
    }

    const manifest = {}
    const snippets = []
    for (const item of prepared) {
      const key = `${prefix}/${item.finalName}`
      const buf = fs.readFileSync(item.uploadPath)
      const contentType = mimeFor(item.uploadPath)
      const res = await s3Request(env, {
        method: 'PUT',
        key,
        body: buf,
        headers: {
          'content-type': contentType,
          'cache-control': 'public, max-age=31536000, immutable',
        },
      })
      if (!res.ok) {
        throw new Error(`Upload failed for ${key} (HTTP ${res.status}): ${(await res.text()).slice(0, 200)}`)
      }
      const pubUrl = `${env.R2_PUBLIC_URL}/${encodeS3Key(key)}`
      const origSize = fs.statSync(item.original).size
      const tag = item.finalName.endsWith('.avif') ? 'AVIF' : 'ORIG'
      console.log(`✔ [${tag}] ${key} (${formatBytes(origSize)} -> ${formatBytes(buf.length)})`)
      manifest[item.origName] = { key, url: pubUrl, origSize, size: buf.length, format: tag }
      if (contentType.startsWith('video/')) {
        snippets.push(`{% video ${pubUrl} %}`)
      } else {
        snippets.push(`![](${pubUrl})`)
      }
    }

    if (manifestOut) {
      fs.writeFileSync(manifestOut, JSON.stringify(manifest, null, 2), 'utf8')
    }

    console.log(`\n本次上传总计: ${formatBytes(batchBytes)} | 桶净用量预计: ${formatBytes(usedBytes + netAddBytes)} / 10.000 GB`)
    console.log('\n可直接粘贴到 Markdown 的引用代码:')
    for (const s of snippets) console.log(s)
  } finally {
    for (const item of prepared) {
      if (item.cleanup) item.cleanup()
    }
  }
}

async function cmdDelete(env, args) {
  const key = (args[0] || '').replace(/^\/+/, '')
  if (!key) {
    console.error('用法: node tools/r2.mjs delete <object-key>')
    process.exit(1)
  }
  const res = await s3Request(env, { method: 'DELETE', key })
  if (!res.ok) {
    throw new Error(`DELETE failed (HTTP ${res.status}): ${(await res.text()).slice(0, 200)}`)
  }
  console.log(`✔ Deleted ${key} (HTTP ${res.status})`)
}

async function cmdDeletePrefix(env, args) {
  const prefix = (args[0] || '').replace(/^\/+/, '')
  if (!prefix) {
    console.error('用法: node tools/r2.mjs delete-prefix <prefix/>')
    process.exit(1)
  }
  const objs = await listAllObjects(env, prefix)
  console.log(`Found ${objs.length} objects under "${prefix}"`)
  for (const o of objs) {
    const res = await s3Request(env, { method: 'DELETE', key: o.key })
    if (!res.ok) throw new Error(`DELETE failed for ${o.key}: HTTP ${res.status}`)
  }
  console.log(`✔ Deleted ${objs.length} objects under "${prefix}"`)
}

const env = loadEnv()
const [cmd, ...rest] = process.argv.slice(2)
try {
  if (cmd === 'status') await cmdStatus(env)
  else if (cmd === 'test') await cmdTest(env)
  else if (cmd === 'upload') await cmdUpload(env, rest)
  else if (cmd === 'delete') await cmdDelete(env, rest)
  else if (cmd === 'delete-prefix') await cmdDeletePrefix(env, rest)
  else {
    console.log('用法: node tools/r2.mjs <status|test|upload|delete|delete-prefix>')
    process.exit(1)
  }
} catch (err) {
  console.error('ERROR:', err.message)
  process.exit(1)
}
