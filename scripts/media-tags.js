/**
 * Custom Hexo Media Tag Plugins for jiangshibiao.github.io
 *
 * Usage in Markdown posts:
 *   {% video https://media.example.com/clip.mp4 [posterUrl] [caption] %}
 *   {% livephoto https://media.example.com/aurora.mp4 [posterUrl] [caption] %}
 *   {% bilibili BV1xx411c7mD [page=1] [caption] %}
 *   {% youtube dQw4w9WgXcQ [caption] %}
 */

'use strict'

const escapeAttr = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

// {% video src [poster] [caption...] %}
hexo.extend.tag.register('video', (args) => {
  const src = (args[0] || '').trim()
  if (!src) return ''
  let poster = ''
  let caption = ''
  if (args[1] && (/^https?:\/\//i.test(args[1]) || args[1].startsWith('/'))) {
    poster = args[1].trim()
    caption = args.slice(2).join(' ').trim()
  } else {
    caption = args.slice(1).join(' ').trim()
  }
  const posterAttr = poster ? ` poster="${escapeAttr(poster)}"` : ''
  const capHtml = caption ? `<figcaption class="media-caption">${escapeHtml(caption)}</figcaption>` : ''
  return `<figure class="media-player-card">
  <div class="media-video-frame">
    <video controls preload="metadata" playsinline${posterAttr}>
      <source src="${escapeAttr(src)}" type="video/mp4">
      您的浏览器暂不支持 HTML5 视频播放。
    </video>
  </div>
  ${capHtml}
</figure>`
})

// {% livephoto src [poster] [caption...] %}
hexo.extend.tag.register('livephoto', (args) => {
  const src = (args[0] || '').trim()
  if (!src) return ''
  let poster = ''
  let caption = ''
  if (args[1] && (/^https?:\/\//i.test(args[1]) || args[1].startsWith('/'))) {
    poster = args[1].trim()
    caption = args.slice(2).join(' ').trim()
  } else {
    caption = args.slice(1).join(' ').trim()
  }
  const posterAttr = poster ? ` poster="${escapeAttr(poster)}"` : ''
  const capHtml = caption ? `<figcaption class="media-caption">${escapeHtml(caption)}</figcaption>` : ''
  return `<figure class="media-player-card livephoto-card">
  <div class="media-video-frame" data-livephoto>
    <span class="livephoto-badge" title="点击暂停 / 播放"><i class="fas fa-bullseye"></i> LIVE</span>
    <video autoplay muted loop playsinline preload="metadata"${posterAttr}>
      <source src="${escapeAttr(src)}" type="video/mp4">
    </video>
  </div>
  ${capHtml}
</figure>`
})

// {% bilibili BV1xx411c7mD [p] [caption...] %}
hexo.extend.tag.register('bilibili', (args) => {
  const bvid = (args[0] || '').trim()
  if (!bvid) return ''
  let page = '1'
  let caption = ''
  if (args[1] && /^\d+$/.test(args[1])) {
    page = args[1]
    caption = args.slice(2).join(' ').trim()
  } else {
    caption = args.slice(1).join(' ').trim()
  }
  const embedUrl = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(bvid)}&page=${page}&high_quality=1&danmaku=0&autoplay=0`
  const capHtml = caption ? `<figcaption class="media-caption">${escapeHtml(caption)}</figcaption>` : ''
  return `<figure class="media-player-card media-embed-card">
  <div class="media-iframe-wrap">
    <iframe src="${embedUrl}" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true" loading="lazy" referrerpolicy="no-referrer"></iframe>
  </div>
  ${capHtml}
</figure>`
})

// {% youtube videoId [caption...] %}
hexo.extend.tag.register('youtube', (args) => {
  const id = (args[0] || '').trim()
  if (!id) return ''
  const caption = args.slice(1).join(' ').trim()
  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}`
  const capHtml = caption ? `<figcaption class="media-caption">${escapeHtml(caption)}</figcaption>` : ''
  return `<figure class="media-player-card media-embed-card">
  <div class="media-iframe-wrap">
    <iframe src="${embedUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>
  </div>
  ${capHtml}
</figure>`
})
