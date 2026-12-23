/**
 * Custom Hexo Tag for Collapsible Full Travel Notes in Travel-Notes-of-All.md
 *
 * Usage in Markdown posts:
 *   {% travel_note [自定义标题] %}
 *   完整游记正文，支持普通 Markdown、图片/拼图、{% video %} 等
 *   {% endtravel_note %}
 */

'use strict'

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

function countWords(markdown = '') {
  const plain = String(markdown)
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~>#-]/g, ' ')
  const cjk = (plain.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length
  const words = (plain.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*/g) || []).length
  return cjk + words
}

function countImages(markdown = '') {
  const mdImgs = (String(markdown).match(/!\[[^\]]*\]\([^)]+\)/g) || []).length
  const htmlImgs = (String(markdown).match(/<img\b[^>]*>/gi) || []).length
  return mdImgs + htmlImgs
}

function formatWordCount(count) {
  if (count >= 500) {
    return `约 ${Math.round(count / 100) * 100} 字`
  }
  if (count >= 100) {
    return `约 ${Math.round(count / 50) * 50} 字`
  }
  return `${count} 字`
}

hexo.extend.tag.register(
  'travel_note',
  (args, content) => {
    const customLabel = args.join(' ').trim()
    const closedLabel = customLabel || '展开完整游记'
    const openLabel = customLabel ? '收起内容' : '收起完整游记'

    const wordCount = countWords(content)
    const imgCount = countImages(content)
    const metaParts = [formatWordCount(wordCount)]
    if (imgCount > 0) {
      metaParts.push(`含 ${imgCount} 图`)
    }
    const metaText = metaParts.join(' · ')

    const renderedContent = hexo.render
      .renderSync({
        text: content,
        engine: 'markdown'
      })
      .replace(/<img\b(?![^>]*\bdecoding=)/gi, '<img decoding="async"')

    return `<details class="travel-note-fold">
  <summary class="travel-note-fold-summary">
    <span class="tnf-left">
      <i class="fas fa-book-open tnf-icon" aria-hidden="true"></i>
      <span class="tnf-label-closed">${escapeHtml(closedLabel)}</span>
      <span class="tnf-label-open">${escapeHtml(openLabel)}</span>
    </span>
    <span class="tnf-right">
      <span class="tnf-meta">${escapeHtml(metaText)}</span>
      <i class="fas fa-chevron-down tnf-arrow" aria-hidden="true"></i>
    </span>
  </summary>
  <div class="travel-note-fold-body">
${renderedContent}
    <div class="travel-note-fold-footer">
      <button type="button" class="tnf-collapse-btn">
        <i class="fas fa-chevron-up" aria-hidden="true"></i> 收起本篇游记
      </button>
    </div>
  </div>
</details>`
  },
  { ends: true }
)
