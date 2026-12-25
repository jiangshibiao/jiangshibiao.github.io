/**
 * Data-driven Showcase & Explorer Builders for jiangshibiao.github.io
 *
 *   - source/_data/featured.yml  -> Build-time Homepage 2x2 Featured Showcase
 *   - {% explore_app %}          -> Unified Categories + Tags + Years + Live Search explorer (auto-built from all posts)
 *   - {% footprint_app %}        -> Unified Interactive Footprint Map + City Multi-Photo Carousels + Region Slideshow
 *   - {% gallery_app %}          -> Standalone Gallery fallback (kept for backward compatibility on /gallery/)
 */

'use strict'

const CATEGORY_COLORS = {
  Travel: '#10b981',
  Dev: '#06b6d4',
  AI: '#3b82f6',
  Algo: '#f59e0b',
  Math: '#8b5cf6',
  Fun: '#ef4444',
  Life: '#ec4899'
}

const escHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')

const escAttr = (str = '') =>
  escHtml(str).replace(/"/g, '&quot;')

const safeJson = (obj) =>
  JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')

const moment = require('moment-timezone')

function formatMoment(val) {
  if (!val) return ''
  const tz = (hexo && hexo.config && hexo.config.timezone) || 'Asia/Shanghai'
  if (typeof val.valueOf === 'function') {
    const ms = val.valueOf()
    if (!Number.isNaN(ms)) return moment.tz(ms, tz).format('YYYY-MM-DD')
  }
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val).slice(0, 10)
  return moment.tz(d.getTime(), tz).format('YYYY-MM-DD')
}

/**
 * 1. Build-time Homepage Featured Showcase (driven by source/_data/featured.yml)
 */
hexo.extend.filter.register('after_render:html', function (html, data) {
  if (!data || data.path !== 'index.html') return html
  const siteData = hexo.locals.get('data') || {}
  const cfg = siteData.featured
  if (!cfg || cfg.enabled === false || !Array.isArray(cfg.items) || !cfg.items.length) {
    return html
  }

  const postMap = new Map()
  const posts = hexo.locals.get('posts')
  const postCount = posts ? posts.length : 0
  if (posts) {
    posts.forEach((p) => {
      const slug = (p.slug || '').replace(/^.*\//, '')
      if (slug) postMap.set(slug, p)
    })
  }

  const fpCities = siteData.footprint && Array.isArray(siteData.footprint.places)
    ? siteData.footprint.places.length
    : 0
  const glPhotos = siteData.gallery && Array.isArray(siteData.gallery.photos)
    ? siteData.gallery.photos.length
    : 0

  function countFirstTableRows(post) {
    const raw = (post && (post.raw || post._content)) || ''
    if (!raw) return 0
    const lines = raw.split(/\r?\n/)
    let inTable = false
    let rows = 0
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim()
      if (!inTable) {
        if (/^\|[\s:|-]+\|$/.test(line) && line.includes('---') || /^\|(\s*:?-+:?\s*\|)+$/.test(line)) {
          inTable = true
        }
      } else {
        if (line.startsWith('|')) rows++
        else if (rows > 0) break
      }
    }
    return rows
  }

  function interpolate(str, vars) {
    return String(str || '').replace(/\{\{(\w+)\}\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : ''))
  }

  function resolveItem(raw) {
    const p = raw.post ? postMap.get(String(raw.post).trim()) : null
    const vars = {
      post_count: postCount,
      footprint_cities: fpCities,
      gallery_photos: glPhotos,
      table_rows: p ? countFirstTableRows(p) : 0
    }
    const cover = raw.cover || (p && p.cover) || 'https://pub-a338b0c9f9fc462fbd223cd0f8ad4cd1.r2.dev/site/cover.jpg'
    const url = raw.url || (p ? '/' + p.path.replace(/^\/+/, '') : '#')
    const title = interpolate(raw.title || (p && p.title) || '未命名专题', vars)
    const desc = interpolate(raw.desc || (p && p.description) || '', vars)
    const badge = interpolate(
      raw.badge || (p && p.categories && p.categories.length ? String(p.categories.data[0].name).toUpperCase() : 'FEATURED'),
      vars
    )
    const icon = raw.icon || 'fas fa-star'
    return { title, desc, url, cover, badge, icon }
  }

  const resolved = cfg.items.map((raw) => {
    if (Array.isArray(raw.split) && raw.split.length) {
      return { isSplit: true, halves: raw.split.map(resolveItem) }
    }
    return resolveItem(raw)
  })

  const heading = cfg.heading || '精选专题 · Featured'
  const hint = cfg.hint || ''

  const cardsHtml = resolved
    .map((c) => {
      if (c.isSplit) {
        const halvesHtml = c.halves
          .map(
            (h) =>
              `<a class="hf-split-half" href="${escAttr(h.url)}">` +
                `<img class="hf-card-bg no-lightbox" src="${escAttr(h.cover)}" alt="${escAttr(h.title)}" loading="eager">` +
                `<div class="hf-card-body">` +
                  `<span class="hf-badge"><i class="${escAttr(h.icon)}"></i> ${escHtml(h.badge)}</span>` +
                  `<h3 class="hf-card-title">${escHtml(h.title)}</h3>` +
                  `<p class="hf-card-desc">${escHtml(h.desc)}</p>` +
                `</div>` +
              `</a>`
          )
          .join('')
        return `<div class="hf-card hf-card-split">${halvesHtml}</div>`
      }
      return (
        `<a class="hf-card" href="${escAttr(c.url)}">` +
          `<img class="hf-card-bg no-lightbox" src="${escAttr(c.cover)}" alt="${escAttr(c.title)}" loading="eager">` +
          `<div class="hf-card-body">` +
            `<span class="hf-badge"><i class="${escAttr(c.icon)}"></i> ${escHtml(c.badge)}</span>` +
            `<h3 class="hf-card-title">${escHtml(c.title)}</h3>` +
            `<p class="hf-card-desc">${escHtml(c.desc)}</p>` +
          `</div>` +
        `</a>`
      )
    })
    .join('')

  const sectionHtml =
    `<section id="home-featured" class="home-featured-section">` +
      `<div class="home-featured-header">` +
        `<span class="home-featured-title"><i class="fas fa-star"></i> ${escHtml(heading)}</span>` +
        (hint ? `<span class="home-featured-hint">${escHtml(hint)}</span>` : '') +
      `</div>` +
      `<div class="home-featured-grid">${cardsHtml}</div>` +
    `</section>`

  return html.replace(
    /(<div[^>]*\bid="recent-posts"[^>]*>)/i,
    `$1\n${sectionHtml}`
  )
})

/**
 * 1b. Promote colored category pill to the left of post titles on all index-style post lists
 */
hexo.extend.filter.register('after_render:html', function (html) {
  if (!html || html.indexOf('recent-post-info') === -1) return html
  const catBlockRe = /<span class="article-meta">(?:<span class="article-meta-separator">\|<\/span>)?<i class="fas fa-inbox"><\/i><a class="article-meta__categories" href="([^"]+)">([^<]+)<\/a>(?:<i class="fas fa-angle-right article-meta-link"><\/i><i class="fas fa-inbox"><\/i><a class="article-meta__categories"[^>]*>[^<]+<\/a>)*<\/span>/
  return html.replace(
    /(<div class="recent-post-info(?:\s+[^"]*)?">)(<a class="article-title"[\s\S]*?<\/a>)(<div class="article-meta-wrap">[\s\S]*?<\/div>)/g,
    (full, openDiv, titleHtml, metaHtml) => {
      const m = metaHtml.match(catBlockRe)
      if (!m) return full
      const catHref = m[1]
      const catName = m[2].trim()
      const color = CATEGORY_COLORS[catName] || '#64748b'
      const newMeta = metaHtml.replace(catBlockRe, '')
      const catPill = `<a class="home-post-cat" href="${catHref}" style="--cat-c:${color}" title="分类：${escAttr(catName)}">${escHtml(catName)}</a>`
      return `${openDiv}<div class="home-post-title-row">${catPill}${titleHtml}</div>${newMeta}`
    }
  )
})

/**
 * 2. Unified Full-Site Article Explorer: {% explore_app %}
 *    Combines Categories + Tags + Year Timeline + Live Search + Card/List Views
 */
hexo.extend.tag.register('explore_app', function () {
  const postsCol = hexo.locals.get('posts')
  const items = []
  const catCounts = {}
  const tagCounts = {}
  const yearCounts = {}
  const rawBySlug = new Map()
  const slugSet = new Set()

  if (postsCol) {
    postsCol.forEach((p) => {
      const slug = String(p.slug || '').replace(/^.*\//, '')
      const cats = p.categories && p.categories.data ? p.categories.data.map((c) => c.name) : []
      const tags = p.tags && p.tags.data ? p.tags.data.map((t) => t.name) : []
      const dateStr = formatMoment(p.date)
      const updatedStr = formatMoment(p.updated) || dateStr
      const year = dateStr.slice(0, 4) || '2020'
      const cover = p.cover || ''
      const series = p.series ? String(p.series).trim() : ''
      cats.forEach((c) => { catCounts[c] = (catCounts[c] || 0) + 1 })
      tags.forEach((t) => { tagCounts[t] = (tagCounts[t] || 0) + 1 })
      yearCounts[year] = (yearCounts[year] || 0) + 1
      if (slug) {
        slugSet.add(slug)
        rawBySlug.set(slug, String(p.raw || p._content || ''))
      }

      items.push({
        slug,
        title: p.title || '',
        desc: p.description || '',
        url: '/' + String(p.path || '').replace(/^\/+/, ''),
        date: dateStr,
        updated: updatedStr,
        year,
        cat: cats[0] || 'Other',
        series,
        tags,
        cover
      })
    })
  }

  // Extract directed internal cross-links & series chain edges for the Knowledge Graph
  const graphEdges = []
  const linkSeen = new Set()
  const linkRe = /(?:\]\(|href=["'])\/([A-Za-z0-9._-]+)(?:\/[^)"'#\s]*)?(?:#[^)"'\s]*)?[)"']/g
  rawBySlug.forEach((rawText, srcSlug) => {
    const cleaned = rawText
      .replace(/```[\s\S]*?```/g, '')
      .replace(/~~~[\s\S]*?~~~/g, '')
    let m
    linkRe.lastIndex = 0
    while ((m = linkRe.exec(cleaned)) !== null) {
      const dstSlug = m[1]
      if (dstSlug && dstSlug !== srcSlug && slugSet.has(dstSlug)) {
        const key = srcSlug + '->' + dstSlug
        if (!linkSeen.has(key)) {
          linkSeen.add(key)
          graphEdges.push({ s: srcSlug, t: dstSlug, type: 'link' })
        }
      }
    }
  })

  const seriesGroups = new Map()
  items.forEach((it) => {
    if (!it.series || !it.slug) return
    if (!seriesGroups.has(it.series)) seriesGroups.set(it.series, [])
    seriesGroups.get(it.series).push(it)
  })
  seriesGroups.forEach((list, seriesName) => {
    list.sort((a, b) => a.date.localeCompare(b.date) || a.title.localeCompare(b.title))
    for (let i = 0; i < list.length - 1; i++) {
      graphEdges.push({
        s: list[i].slug,
        t: list[i + 1].slug,
        type: 'series',
        label: seriesName
      })
    }
  })

  // Sort default by updated desc, then date desc
  items.sort((a, b) => (b.updated || b.date).localeCompare(a.updated || a.date) || b.date.localeCompare(a.date))

  const sortedCats = Object.entries(catCounts).sort((a, b) => b[1] - a[1])
  const sortedYears = Object.entries(yearCounts).sort((a, b) => b[0].localeCompare(a[0]))
  const sortedTags = Object.entries(tagCounts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))

  return `<div class="ex-shell" id="ex-shell">
  <div class="showcase-hero ex-hero">
    <div class="showcase-stats">
      <div class="showcase-stat"><strong>${items.length}</strong><span>全站博文</span></div>
      <div class="showcase-stat"><strong>${sortedCats.length}</strong><span>核心分类</span></div>
      <div class="showcase-stat"><strong>${sortedTags.length}</strong><span>主题标签</span></div>
      <div class="showcase-stat"><strong>${sortedYears.length}</strong><span>跨度年份</span></div>
    </div>
    <div class="ex-top-actions">
      <div class="ex-seg" id="ex-sort-seg">
        <button class="ex-seg-btn is-active" data-sort="updated" type="button"><i class="fas fa-clock"></i> 最近更新</button>
        <button class="ex-seg-btn" data-sort="date" type="button"><i class="fas fa-calendar-alt"></i> 最近首发</button>
      </div>
      <div class="ex-seg" id="ex-view-seg">
        <button class="ex-seg-btn is-active" data-view="cards" type="button" title="卡片视图"><i class="fas fa-th-large"></i> 卡片</button>
        <button class="ex-seg-btn" data-view="list" type="button" title="时间轴目录"><i class="fas fa-list-ul"></i> 目录</button>
        <button class="ex-seg-btn" data-view="graph" type="button" title="博客知识图谱"><i class="fas fa-project-diagram"></i> 图谱</button>
      </div>
    </div>
  </div>

  <div class="ex-panel">
    <div class="ex-search-row">
      <div class="ex-search-wrap">
        <i class="fas fa-search ex-search-icon"></i>
        <input id="ex-search-input" class="ex-search-input" type="search" placeholder="输入关键词实时检索标题、摘要或标签（支持 / 快捷键）..." autocomplete="off">
        <button id="ex-search-clear" class="ex-search-clear" type="button" style="display:none;" aria-label="清空搜索">×</button>
      </div>
    </div>

    <div class="ex-filter-row">
      <span class="ex-filter-label"><i class="fas fa-folder-open"></i> 分类</span>
      <div class="ex-chips" id="ex-cat-chips"></div>
    </div>

    <div class="ex-filter-row">
      <span class="ex-filter-label"><i class="fas fa-calendar"></i> 年份</span>
      <div class="ex-chips" id="ex-year-chips"></div>
    </div>

    <div class="ex-filter-row">
      <span class="ex-filter-label"><i class="fas fa-tags"></i> 标签</span>
      <div class="ex-chips" id="ex-tag-chips"></div>
    </div>

    <div class="ex-status-bar">
      <span id="ex-count-text">共显示 <strong>${items.length}</strong> / ${items.length} 篇博文</span>
      <div class="ex-active-pills" id="ex-active-pills"></div>
      <button id="ex-reset-btn" class="ex-reset-btn" type="button" style="display:none;"><i class="fas fa-undo"></i> 重置筛选</button>
    </div>
  </div>

  <div id="ex-results" class="ex-results"></div>
</div>

<script>
(function () {
  var POSTS = ${safeJson(items)};
  var GRAPH_EDGES = ${safeJson(graphEdges)};
  var CATS = ${safeJson(sortedCats)};
  var YEARS = ${safeJson(sortedYears)};
  var TAGS = ${safeJson(sortedTags)};
  var CAT_COLORS = ${safeJson(CATEGORY_COLORS)};

  var state = {
    q: '',
    cat: 'all',
    year: 'all',
    tags: [],
    sort: 'updated',
    view: 'cards',
    showAllTags: false,
    graphLinks: true,
    graphSeries: true,
    graphConnectedOnly: false
  };

  var graphCtrl = null;

  // Support URL query params (?cat=...&tag=...&year=...&q=...&view=cards|list|graph)
  try {
    var sp = new URLSearchParams(window.location.search);
    if (sp.get('cat')) state.cat = sp.get('cat');
    if (sp.get('year')) state.year = sp.get('year');
    if (sp.get('tag')) state.tags = [sp.get('tag')];
    if (sp.get('q')) state.q = sp.get('q');
    if (sp.get('view') === 'list' || sp.get('view') === 'graph') state.view = sp.get('view');
  } catch (e) {}

  var searchInput = document.getElementById('ex-search-input');
  var searchClear = document.getElementById('ex-search-clear');
  var catEl = document.getElementById('ex-cat-chips');
  var yearEl = document.getElementById('ex-year-chips');
  var tagEl = document.getElementById('ex-tag-chips');
  var countEl = document.getElementById('ex-count-text');
  var activeEl = document.getElementById('ex-active-pills');
  var resetBtn = document.getElementById('ex-reset-btn');
  var resultsEl = document.getElementById('ex-results');
  var sortSeg = document.getElementById('ex-sort-seg');
  var viewSeg = document.getElementById('ex-view-seg');
  if (!resultsEl) return;

  if (state.q && searchInput) {
    searchInput.value = state.q;
    if (searchClear) searchClear.style.display = 'inline-flex';
  }
  if (viewSeg) {
    viewSeg.querySelectorAll('button[data-view]').forEach(function (b) {
      b.classList.toggle('is-active', b.dataset.view === state.view);
    });
  }

  function activeYear(p) {
    return (state.sort === 'updated' ? (p.updated || p.date) : p.date).slice(0, 4);
  }

  function matchesBase(p, ignoreField) {
    if (state.q) {
      var ql = state.q.toLowerCase();
      var hay = (p.title + ' ' + p.desc + ' ' + p.cat + ' ' + p.tags.join(' ')).toLowerCase();
      if (hay.indexOf(ql) === -1) return false;
    }
    if (ignoreField !== 'cat' && state.cat !== 'all' && p.cat !== state.cat) return false;
    if (ignoreField !== 'year' && state.year !== 'all' && activeYear(p) !== state.year) return false;
    if (ignoreField !== 'tags' && state.tags.length) {
      for (var i = 0; i < state.tags.length; i++) {
        if (p.tags.indexOf(state.tags[i]) === -1) return false;
      }
    }
    return true;
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderChips() {
    // Dynamic counts per category
    var catDyn = {};
    var catTotal = 0;
    POSTS.forEach(function (p) {
      if (matchesBase(p, 'cat')) {
        catTotal++;
        catDyn[p.cat] = (catDyn[p.cat] || 0) + 1;
      }
    });

    catEl.innerHTML =
      '<button type="button" class="ex-chip' + (state.cat === 'all' ? ' is-active' : '') + '" data-cat="all">All <span>' + catTotal + '</span></button>' +
      CATS.map(function (c) {
        var name = c[0];
        var cnt = catDyn[name] || 0;
        var dot = CAT_COLORS[name] || '#64748b';
        return '<button type="button" class="ex-chip' + (state.cat === name ? ' is-active' : '') + (cnt === 0 ? ' is-dim' : '') + '" data-cat="' + esc(name) + '">' +
          '<i class="ex-cat-dot" style="background:' + dot + '"></i>' + esc(name) + ' <span>' + cnt + '</span></button>';
      }).join('');

    // Dynamic counts per year (aligned with active sort dimension)
    var yrDyn = {};
    var yrTotal = 0;
    POSTS.forEach(function (p) {
      if (matchesBase(p, 'year')) {
        yrTotal++;
        var y = activeYear(p);
        yrDyn[y] = (yrDyn[y] || 0) + 1;
      }
    });

    yearEl.innerHTML =
      '<button type="button" class="ex-chip' + (state.year === 'all' ? ' is-active' : '') + '" data-year="all">All <span>' + yrTotal + '</span></button>' +
      YEARS.map(function (y) {
        var yr = y[0];
        var cnt = yrDyn[yr] || 0;
        return '<button type="button" class="ex-chip' + (state.year === yr ? ' is-active' : '') + (cnt === 0 ? ' is-dim' : '') + '" data-year="' + yr + '">' +
          yr + ' <span>' + cnt + '</span></button>';
      }).join('');

    // Dynamic counts per tag
    var tagDyn = {};
    POSTS.forEach(function (p) {
      if (matchesBase(p, 'tags')) {
        p.tags.forEach(function (t) { tagDyn[t] = (tagDyn[t] || 0) + 1; });
      }
    });

    var visibleTags = state.showAllTags ? TAGS : TAGS.slice(0, 16);
    // Always keep currently selected tags visible even if outside top 16
    state.tags.forEach(function (sel) {
      if (!visibleTags.some(function (x) { return x[0] === sel; })) {
        var found = TAGS.find(function (x) { return x[0] === sel; });
        if (found) visibleTags = visibleTags.concat([found]);
      }
    });

    var tagsHtml = visibleTags.map(function (t) {
      var name = t[0];
      var cnt = tagDyn[name] || 0;
      var active = state.tags.indexOf(name) !== -1;
      return '<button type="button" class="ex-chip ex-tag-chip' + (active ? ' is-active' : '') + (!active && cnt === 0 ? ' is-dim' : '') + '" data-tag="' + esc(name) + '">#' + esc(name) + ' <span>' + cnt + '</span></button>';
    }).join('');

    if (TAGS.length > 16) {
      tagsHtml += '<button type="button" class="ex-chip ex-more-chip" data-toggle-tags="1">' +
        (state.showAllTags ? '收起标签 ▲' : '展开全部 ' + TAGS.length + ' 个标签 ▼') + '</button>';
    }
    tagEl.innerHTML = tagsHtml;
  }

  function destroyGraph() {
    if (graphCtrl && typeof graphCtrl.destroy === 'function') {
      graphCtrl.destroy();
    }
    graphCtrl = null;
  }

  function renderGraphView(filtered) {
    var matchSlugs = {};
    filtered.forEach(function (p) { if (p.slug) matchSlugs[p.slug] = true; });
    var hasFilter = !!(state.q || state.cat !== 'all' || state.year !== 'all' || state.tags.length);

    if (graphCtrl && graphCtrl.root && resultsEl.contains(graphCtrl.root)) {
      graphCtrl.updateFilter(matchSlugs, hasFilter);
      return;
    }

    destroyGraph();

    var linkTotal = GRAPH_EDGES.filter(function (e) { return e.type === 'link'; }).length;
    var seriesTotal = GRAPH_EDGES.filter(function (e) { return e.type === 'series'; }).length;

    var stage = document.createElement('div');
    stage.className = 'ex-graph-stage';
    stage.innerHTML =
      '<div class="ex-graph-bar">' +
        '<div class="ex-graph-metrics" id="ex-graph-metrics">' +
          '<span><i class="fas fa-circle-nodes"></i> <strong id="ex-gm-nodes">' + POSTS.length + '</strong> 节点</span>' +
          '<span><i class="fas fa-link"></i> <strong id="ex-gm-links">' + linkTotal + '</strong> 正文互链</span>' +
          '<span><i class="fas fa-layer-group"></i> <strong id="ex-gm-series">' + seriesTotal + '</strong> 系列串联</span>' +
        '</div>' +
        '<div class="ex-graph-toggles">' +
          '<label class="ex-g-check"><input type="checkbox" id="ex-gt-links"' + (state.graphLinks ? ' checked' : '') + '> <span>正文互链</span></label>' +
          '<label class="ex-g-check"><input type="checkbox" id="ex-gt-series"' + (state.graphSeries ? ' checked' : '') + '> <span>同系列串联</span></label>' +
          '<label class="ex-g-check"><input type="checkbox" id="ex-gt-conn"' + (state.graphConnectedOnly ? ' checked' : '') + '> <span>隐去孤立点</span></label>' +
        '</div>' +
        '<div class="ex-graph-btns">' +
          '<button type="button" class="ex-g-btn" data-gact="zoom-in" title="放大"><i class="fas fa-plus"></i></button>' +
          '<button type="button" class="ex-g-btn" data-gact="zoom-out" title="缩小"><i class="fas fa-minus"></i></button>' +
          '<button type="button" class="ex-g-btn" data-gact="reset-view" title="重置视角"><i class="fas fa-crosshairs"></i></button>' +
          '<button type="button" class="ex-g-btn" data-gact="relayout" title="重新排布"><i class="fas fa-sync-alt"></i></button>' +
          '<button type="button" class="ex-g-btn" data-gact="fullscreen" title="全屏浏览"><i class="fas fa-expand"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="ex-graph-canvas-wrap">' +
        '<canvas class="ex-graph-canvas" id="ex-graph-canvas"></canvas>' +
        '<div class="ex-graph-hint">拖拽节点 · 滚轮缩放 · 单击锁定详情 · 双击阅读全文</div>' +
        '<aside class="ex-graph-card" id="ex-graph-card" hidden></aside>' +
      '</div>' +
      '<div class="ex-graph-legend" id="ex-graph-legend"></div>';

    resultsEl.innerHTML = '';
    resultsEl.appendChild(stage);

    var canvas = stage.querySelector('#ex-graph-canvas');
    var wrap = stage.querySelector('.ex-graph-canvas-wrap');
    var cardEl = stage.querySelector('#ex-graph-card');
    var legendEl = stage.querySelector('#ex-graph-legend');
    var gmNodes = stage.querySelector('#ex-gm-nodes');
    var gmLinks = stage.querySelector('#ex-gm-links');
    var gmSeries = stage.querySelector('#ex-gm-series');
    var ctx = canvas.getContext('2d');

    // Deterministic seeded PRNG for stable initial positions
    var seed = 20261222;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    var catList = CATS.map(function (c) { return c[0]; });
    var catAnchors = {};
    catList.forEach(function (c, idx) {
      var ang = (idx / Math.max(catList.length, 1)) * Math.PI * 2 - Math.PI / 2;
      catAnchors[c] = { x: Math.cos(ang) * 265, y: Math.sin(ang) * 205 };
    });

    var nodeBySlug = {};
    var nodes = POSTS.map(function (p) {
      var anc = catAnchors[p.cat] || { x: 0, y: 0 };
      var n = {
        slug: p.slug,
        post: p,
        color: CAT_COLORS[p.cat] || '#64748b',
        x: anc.x + (rand() - 0.5) * 190,
        y: anc.y + (rand() - 0.5) * 160,
        vx: 0,
        vy: 0,
        inDeg: 0,
        outDeg: 0,
        seriesDeg: 0,
        deg: 0,
        r: 6
      };
      nodeBySlug[p.slug] = n;
      return n;
    });

    var allEdges = [];
    GRAPH_EDGES.forEach(function (e) {
      var sn = nodeBySlug[e.s];
      var tn = nodeBySlug[e.t];
      if (!sn || !tn) return;
      allEdges.push({ s: sn, t: tn, type: e.type, label: e.label || '' });
    });

    var activeEdges = [];
    var adjMap = {};
    var visibleNodes = [];

    function recomputeTopology() {
      activeEdges = allEdges.filter(function (e) {
        if (e.type === 'link' && !state.graphLinks) return false;
        if (e.type === 'series' && !state.graphSeries) return false;
        return true;
      });
      nodes.forEach(function (n) {
        n.inDeg = 0; n.outDeg = 0; n.seriesDeg = 0; n.deg = 0;
        adjMap[n.slug] = { out: [], inLinks: [], series: [] };
      });
      var lCnt = 0, sCnt = 0;
      activeEdges.forEach(function (e) {
        if (e.type === 'link') {
          lCnt++;
          e.s.outDeg++; e.t.inDeg++;
          e.s.deg++; e.t.deg++;
          adjMap[e.s.slug].out.push(e.t);
          adjMap[e.t.slug].inLinks.push(e.s);
        } else {
          sCnt++;
          e.s.seriesDeg++; e.t.seriesDeg++;
          e.s.deg++; e.t.deg++;
          adjMap[e.s.slug].series.push(e.t);
          adjMap[e.t.slug].series.push(e.s);
        }
      });
      nodes.forEach(function (n) {
        n.r = Math.min(18, 5.4 + Math.sqrt(n.deg) * 2.55);
      });
      visibleNodes = state.graphConnectedOnly
        ? nodes.filter(function (n) { return n.deg > 0; })
        : nodes.slice();

      if (gmNodes) gmNodes.textContent = visibleNodes.length;
      if (gmLinks) gmLinks.textContent = lCnt;
      if (gmSeries) gmSeries.textContent = sCnt;
    }

    function renderLegend() {
      legendEl.innerHTML =
        '<span class="ex-gl-edge"><i class="ex-gl-line is-solid"></i>正文互链</span>' +
        '<span class="ex-gl-edge"><i class="ex-gl-line is-dashed"></i>同系列串联</span>' +
        '<span class="ex-gl-sep"></span>' +
        CATS.map(function (c) {
          var name = c[0];
          var dot = CAT_COLORS[name] || '#64748b';
          var active = state.cat === name;
          return '<button type="button" class="ex-gl-cat' + (active ? ' is-active' : '') + '" data-gcat="' + esc(name) + '">' +
            '<i style="background:' + dot + '"></i>' + esc(name) + '</button>';
        }).join('');
    }

    var filterMatch = matchSlugs;
    var filterActive = hasFilter;

    // Viewport camera state
    var cam = { x: 0, y: 0, k: 0.92 };
    var width = 800, height = 600, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var hoverNode = null;
    var pinnedNode = null;
    var dragNode = null;
    var isPanning = false;
    var panStart = { x: 0, y: 0, cx: 0, cy: 0 };
    var dragMoved = false;
    var simAlpha = 1.0;
    var rafId = null;
    var destroyed = false;

    function resizeCanvas() {
      if (!wrap) return;
      var rect = wrap.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(420, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      draw();
    }

    function screenToWorld(sx, sy) {
      return {
        x: (sx - width / 2) / cam.k + cam.x,
        y: (sy - height / 2) / cam.k + cam.y
      };
    }

    function worldToScreen(wx, wy) {
      return {
        x: (wx - cam.x) * cam.k + width / 2,
        y: (wy - cam.y) * cam.k + height / 2
      };
    }

    function findNodeAt(sx, sy) {
      var pt = screenToWorld(sx, sy);
      var hit = null;
      var bestD = Infinity;
      for (var i = visibleNodes.length - 1; i >= 0; i--) {
        var n = visibleNodes[i];
        var dx = pt.x - n.x;
        var dy = pt.y - n.y;
        var rad = n.r + 5 / cam.k;
        var d2 = dx * dx + dy * dy;
        if (d2 <= rad * rad && d2 < bestD) {
          bestD = d2;
          hit = n;
        }
      }
      return hit;
    }

    function getNeighborSet(node) {
      var set = {};
      if (!node) return set;
      set[node.slug] = true;
      var a = adjMap[node.slug];
      if (!a) return set;
      a.out.forEach(function (x) { set[x.slug] = true; });
      a.inLinks.forEach(function (x) { set[x.slug] = true; });
      a.series.forEach(function (x) { set[x.slug] = true; });
      return set;
    }

    function renderInspector(node) {
      if (!node) {
        cardEl.hidden = true;
        cardEl.innerHTML = '';
        return;
      }
      var p = node.post;
      var a = adjMap[node.slug] || { out: [], inLinks: [], series: [] };
      cardEl.hidden = false;
      cardEl.innerHTML = '';

      if (p.cover) {
        var coverBox = document.createElement('div');
        coverBox.className = 'ex-gc-cover';
        var img = document.createElement('img');
        img.className = 'no-lightbox';
        img.src = p.cover;
        img.alt = p.title;
        img.loading = 'lazy';
        coverBox.appendChild(img);
        cardEl.appendChild(coverBox);
      }

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'ex-gc-close';
      closeBtn.setAttribute('aria-label', '关闭详情');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', function () {
        pinnedNode = null;
        hoverNode = null;
        renderInspector(null);
        draw();
      });
      cardEl.appendChild(closeBtn);

      var body = document.createElement('div');
      body.className = 'ex-gc-body';

      var metaHtml =
        '<div class="ex-gc-meta">' +
          '<span class="ex-gc-cat" style="--cat-c:' + node.color + '">' + esc(p.cat) + '</span>' +
          (p.series ? '<span class="ex-gc-series"><i class="fas fa-layer-group"></i> ' + esc(p.series) + '</span>' : '') +
          '<span class="ex-gc-date">' + esc(p.updated || p.date) + '</span>' +
        '</div>' +
        '<h4 class="ex-gc-title">' + esc(p.title) + '</h4>' +
        (p.desc ? '<p class="ex-gc-desc">' + esc(p.desc) + '</p>' : '') +
        '<div class="ex-gc-counts">' +
          '<span><i class="fas fa-arrow-right"></i> 引用 ' + a.out.length + ' 篇</span>' +
          '<span><i class="fas fa-arrow-left"></i> 被引 ' + a.inLinks.length + ' 篇</span>' +
          (a.series.length ? '<span><i class="fas fa-link"></i> 同系列相邻 ' + a.series.length + ' 篇</span>' : '') +
        '</div>';

      // Collect unique neighbors to display as quick jump pills
      var seenNb = {};
      var nbList = [];
      a.out.forEach(function (x) { if (!seenNb[x.slug]) { seenNb[x.slug] = 1; nbList.push({ node: x, kind: '引用' }); } });
      a.inLinks.forEach(function (x) { if (!seenNb[x.slug]) { seenNb[x.slug] = 1; nbList.push({ node: x, kind: '被引' }); } });
      a.series.forEach(function (x) { if (!seenNb[x.slug]) { seenNb[x.slug] = 1; nbList.push({ node: x, kind: '系列' }); } });

      var nbHtml = '';
      if (nbList.length) {
        nbHtml = '<div class="ex-gc-neighbors">' +
          nbList.slice(0, 6).map(function (it) {
            return '<button type="button" class="ex-gc-nb" data-focus-slug="' + esc(it.node.slug) + '">' +
              '<i style="background:' + it.node.color + '"></i>' + esc(it.node.post.title) + '</button>';
          }).join('') +
          (nbList.length > 6 ? '<span class="ex-gc-more">+' + (nbList.length - 6) + '</span>' : '') +
          '</div>';
      }

      body.innerHTML = metaHtml + nbHtml +
        '<a class="ex-gc-read" href="' + esc(p.url) + '">阅读全文 <i class="fas fa-arrow-right"></i></a>';
      cardEl.appendChild(body);
    }

    cardEl.addEventListener('click', function (e) {
      var nb = e.target.closest('button[data-focus-slug]');
      if (!nb) return;
      var target = nodeBySlug[nb.dataset.focusSlug];
      if (!target) return;
      pinnedNode = target;
      cam.x = target.x;
      cam.y = target.y;
      if (cam.k < 1.05) cam.k = 1.12;
      renderInspector(pinnedNode);
      draw();
    });

    function stepPhysics() {
      var N = visibleNodes.length;
      if (!N) return;
      var kRepel = 2750;
      var centerPull = 0.007;
      var catPull = 0.01;

      for (var i = 0; i < N; i++) {
        var a = visibleNodes[i];
        // Center + category constellation gravity
        var anc = catAnchors[a.post.cat] || { x: 0, y: 0 };
        a.vx += (-a.x * centerPull + (anc.x - a.x) * catPull) * simAlpha;
        a.vy += (-a.y * centerPull + (anc.y - a.y) * catPull) * simAlpha;

        for (var j = i + 1; j < N; j++) {
          var b = visibleNodes[j];
          var dx = a.x - b.x;
          var dy = a.y - b.y;
          var dist2 = dx * dx + dy * dy + 36;
          var dist = Math.sqrt(dist2);
          var minD = a.r + b.r + 32;
          var f = kRepel / dist2;
          if (dist < minD) f += (minD - dist) * 0.14;
          var fx = (dx / dist) * Math.min(f, 20) * simAlpha;
          var fy = (dy / dist) * Math.min(f, 20) * simAlpha;
          a.vx += fx; a.vy += fy;
          b.vx -= fx; b.vy -= fy;
        }
      }

      // Edge springs
      for (var k = 0; k < activeEdges.length; k++) {
        var e = activeEdges[k];
        var s = e.s, t = e.t;
        if (state.graphConnectedOnly && (s.deg === 0 || t.deg === 0)) continue;
        var dx2 = t.x - s.x;
        var dy2 = t.y - s.y;
        var d = Math.sqrt(dx2 * dx2 + dy2 * dy2) || 1;
        var targetLen = e.type === 'link' ? 122 : 90;
        var strength = e.type === 'link' ? 0.02 : 0.028;
        var force = (d - targetLen) * strength * simAlpha;
        var ux = dx2 / d, uy = dy2 / d;
        s.vx += ux * force; s.vy += uy * force;
        t.vx -= ux * force; t.vy -= uy * force;
      }

      var maxSpeed = 0;
      for (var m = 0; m < N; m++) {
        var n = visibleNodes[m];
        if (n === dragNode) {
          n.vx = 0; n.vy = 0;
          continue;
        }
        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x += n.vx;
        n.y += n.vy;
        var spd = Math.abs(n.vx) + Math.abs(n.vy);
        if (spd > maxSpeed) maxSpeed = spd;
      }

      simAlpha *= 0.991;
      if (simAlpha < 0.012 && maxSpeed < 0.06 && !dragNode) {
        simAlpha = 0;
      }
    }

    function draw() {
      if (destroyed) return;
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Subtle dot grid background
      ctx.fillStyle = isDark ? 'rgba(148, 163, 184, 0.09)' : 'rgba(100, 116, 139, 0.11)';
      var step = Math.max(22, 32 * cam.k);
      var ox = ((width / 2 - cam.x * cam.k) % step + step) % step;
      var oy = ((height / 2 - cam.y * cam.k) % step + step) % step;
      for (var gx = ox; gx < width; gx += step) {
        for (var gy = oy; gy < height; gy += step) {
          ctx.fillRect(gx, gy, 1.3, 1.3);
        }
      }

      ctx.translate(width / 2, height / 2);
      ctx.scale(cam.k, cam.k);
      ctx.translate(-cam.x, -cam.y);

      var focusNode = hoverNode || pinnedNode;
      var focusSet = focusNode ? getNeighborSet(focusNode) : null;

      // 1. Draw edges
      for (var i = 0; i < activeEdges.length; i++) {
        var e = activeEdges[i];
        var s = e.s, t = e.t;
        if (state.graphConnectedOnly && (s.deg === 0 || t.deg === 0)) continue;

        var isHighlighted = focusNode && (s === focusNode || t === focusNode);
        var isFilterMatch = !filterActive || (filterMatch[s.slug] && filterMatch[t.slug]);
        var alpha;
        if (focusNode) {
          alpha = isHighlighted ? 0.88 : 0.07;
        } else if (filterActive) {
          alpha = isFilterMatch ? 0.52 : 0.07;
        } else {
          alpha = e.type === 'link' ? 0.32 : 0.28;
        }

        var dx = t.x - s.x;
        var dy = t.y - s.y;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        // Slight quadratic curve to separate bidirectional links cleanly
        var bend = e.type === 'link' ? Math.min(22, dist * 0.12) : 0;
        var mx = (s.x + t.x) / 2 - (dy / dist) * bend;
        var my = (s.y + t.y) / 2 + (dx / dist) * bend;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        if (bend) ctx.quadraticCurveTo(mx, my, t.x, t.y);
        else ctx.lineTo(t.x, t.y);

        if (e.type === 'series') {
          ctx.setLineDash([4 / cam.k, 4 / cam.k]);
          ctx.strokeStyle = isHighlighted
            ? s.color
            : (isDark ? 'rgba(148, 163, 184,' + alpha + ')' : 'rgba(100, 116, 139,' + alpha + ')');
          ctx.lineWidth = (isHighlighted ? 2.1 : 1.15) / cam.k;
        } else {
          ctx.strokeStyle = isHighlighted
            ? (s === focusNode ? '#3b82f6' : '#10b981')
            : (isDark ? 'rgba(148, 163, 184,' + alpha + ')' : 'rgba(71, 85, 105,' + alpha + ')');
          ctx.lineWidth = (isHighlighted ? 2.1 : 1.1) / cam.k;
        }
        ctx.stroke();

        // Directional arrowhead for link edges
        if (e.type === 'link' && alpha > 0.14) {
          var tAng = Math.atan2(t.y - my, t.x - mx);
          var tipX = t.x - Math.cos(tAng) * (t.r + 3 / cam.k);
          var tipY = t.y - Math.sin(tAng) * (t.r + 3 / cam.k);
          var headLen = (isHighlighted ? 8.5 : 5.8) / cam.k;
          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(tipX, tipY);
          ctx.lineTo(tipX - headLen * Math.cos(tAng - 0.42), tipY - headLen * Math.sin(tAng - 0.42));
          ctx.lineTo(tipX - headLen * Math.cos(tAng + 0.42), tipY - headLen * Math.sin(tAng + 0.42));
          ctx.closePath();
          ctx.fillStyle = ctx.strokeStyle;
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Draw nodes
      for (var j = 0; j < visibleNodes.length; j++) {
        var n = visibleNodes[j];
        var inFocus = !focusNode || focusSet[n.slug];
        var inFilter = !filterActive || filterMatch[n.slug];
        var dimmed = (focusNode && !inFocus) || (!focusNode && filterActive && !inFilter);
        var isMain = (n === focusNode);

        ctx.save();
        ctx.globalAlpha = dimmed ? 0.16 : 1;

        if (isMain || (filterActive && inFilter && !focusNode)) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 5 / cam.k, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.globalAlpha = dimmed ? 0.05 : 0.22;
          ctx.fill();
          ctx.globalAlpha = dimmed ? 0.16 : 1;
        }

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color;
        ctx.fill();

        ctx.lineWidth = (isMain ? 2.6 : 1.4) / cam.k;
        ctx.strokeStyle = isMain
          ? (isDark ? '#f8fafc' : '#0f172a')
          : (isDark ? 'rgba(15, 23, 42, 0.85)' : 'rgba(255, 255, 255, 0.92)');
        ctx.stroke();
        ctx.restore();
      }

      // 3. Draw labels with 2D bounding-box de-overlap (highest-degree / focused first)
      var fontSize = Math.max(9.5, Math.min(13, 11.5 / Math.sqrt(cam.k)));
      ctx.font = '600 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';

      var labelOrder = visibleNodes.slice().sort(function (a, b) {
        if (a === focusNode) return -1;
        if (b === focusNode) return 1;
        return b.deg - a.deg;
      });
      var placedBoxes = [];
      var padX = 5 / cam.k;
      var padY = 3 / cam.k;

      for (var l = 0; l < labelOrder.length; l++) {
        var nd = labelOrder[l];
        var showLabel = false;
        if (focusNode) {
          showLabel = !!focusSet[nd.slug];
        } else if (filterActive) {
          showLabel = !!filterMatch[nd.slug] && filtered.length <= 28;
        } else {
          showLabel = (nd.deg >= 4) || (cam.k >= 1.25 && nd.deg >= 2) || (cam.k >= 1.75);
        }
        if (!showLabel) continue;

        var label = nd.post.title;
        if (label.length > 14 && nd !== focusNode) label = label.slice(0, 13) + '…';
        var tw = ctx.measureText(label).width;
        var th = fontSize * 1.2;
        var ly = nd.y + nd.r + 4 / cam.k;
        var box = { x1: nd.x - tw / 2 - padX, x2: nd.x + tw / 2 + padX, y1: ly - padY, y2: ly + th + padY };

        if (nd !== focusNode) {
          var collides = false;
          for (var pb = 0; pb < placedBoxes.length; pb++) {
            var o = placedBoxes[pb];
            if (box.x1 < o.x2 && box.x2 > o.x1 && box.y1 < o.y2 && box.y2 > o.y1) {
              collides = true;
              break;
            }
          }
          if (collides) continue;
        }
        placedBoxes.push(box);

        ctx.save();
        ctx.lineWidth = 3.2 / cam.k;
        ctx.strokeStyle = isDark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(255, 255, 255, 0.92)';
        ctx.strokeText(label, nd.x, ly);
        ctx.fillStyle = nd === focusNode
          ? (isDark ? '#ffffff' : '#0f172a')
          : (isDark ? '#e2e8f0' : '#1e293b');
        ctx.fillText(label, nd.x, ly);
        ctx.restore();
      }

      ctx.restore();
    }

    function loop() {
      if (destroyed) return;
      if (simAlpha > 0) {
        stepPhysics();
        draw();
        rafId = requestAnimationFrame(loop);
      } else {
        rafId = null;
      }
    }

    function kickSim(alphaVal) {
      simAlpha = Math.max(simAlpha, alphaVal || 0.75);
      if (!rafId && !destroyed) rafId = requestAnimationFrame(loop);
    }

    function fitView() {
      if (!visibleNodes.length) return;
      var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
      visibleNodes.forEach(function (n) {
        if (n.x < minX) minX = n.x;
        if (n.x > maxX) maxX = n.x;
        if (n.y < minY) minY = n.y;
        if (n.y > maxY) maxY = n.y;
      });
      var pad = 64;
      var spanX = Math.max(120, maxX - minX + pad * 2);
      var spanY = Math.max(120, maxY - minY + pad * 2);
      cam.x = (minX + maxX) / 2;
      cam.y = (minY + maxY) / 2;
      cam.k = Math.max(0.45, Math.min(1.4, Math.min(width / spanX, height / spanY)));
      draw();
    }

    // Pointer interactions
    function getPos(ev) {
      var rect = canvas.getBoundingClientRect();
      return { x: ev.clientX - rect.left, y: ev.clientY - rect.top };
    }

    canvas.addEventListener('pointerdown', function (e) {
      var pos = getPos(e);
      var hit = findNodeAt(pos.x, pos.y);
      dragMoved = false;
      if (hit) {
        dragNode = hit;
        canvas.setPointerCapture(e.pointerId);
        kickSim(0.35);
      } else {
        isPanning = true;
        panStart = { x: pos.x, y: pos.y, cx: cam.x, cy: cam.y };
        canvas.setPointerCapture(e.pointerId);
      }
    });

    canvas.addEventListener('pointermove', function (e) {
      var pos = getPos(e);
      if (dragNode) {
        var wp = screenToWorld(pos.x, pos.y);
        if (Math.hypot(wp.x - dragNode.x, wp.y - dragNode.y) > 2) dragMoved = true;
        dragNode.x = wp.x;
        dragNode.y = wp.y;
        kickSim(0.3);
        draw();
        return;
      }
      if (isPanning) {
        var dx = pos.x - panStart.x;
        var dy = pos.y - panStart.y;
        if (Math.hypot(dx, dy) > 3) dragMoved = true;
        cam.x = panStart.cx - dx / cam.k;
        cam.y = panStart.cy - dy / cam.k;
        draw();
        return;
      }
      var hit = findNodeAt(pos.x, pos.y);
      if (hit !== hoverNode) {
        hoverNode = hit;
        canvas.style.cursor = hit ? 'pointer' : 'grab';
        if (!pinnedNode) renderInspector(hoverNode);
        draw();
      }
    });

    canvas.addEventListener('pointerup', function (e) {
      if (dragNode) {
        if (!dragMoved) {
          pinnedNode = (pinnedNode === dragNode) ? null : dragNode;
          renderInspector(pinnedNode || hoverNode);
          draw();
        }
        dragNode = null;
      } else if (isPanning) {
        if (!dragMoved && pinnedNode) {
          pinnedNode = null;
          renderInspector(hoverNode);
          draw();
        }
        isPanning = false;
      }
      try { canvas.releasePointerCapture(e.pointerId); } catch (err) {}
    });

    canvas.addEventListener('dblclick', function (e) {
      var pos = getPos(e);
      var hit = findNodeAt(pos.x, pos.y);
      if (hit && hit.post && hit.post.url) {
        window.location.href = hit.post.url;
      }
    });

    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      var pos = getPos(e);
      var before = screenToWorld(pos.x, pos.y);
      var factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
      cam.k = Math.max(0.35, Math.min(3.0, cam.k * factor));
      var after = screenToWorld(pos.x, pos.y);
      cam.x += before.x - after.x;
      cam.y += before.y - after.y;
      draw();
    }, { passive: false });

    // Toolbar toggles & actions
    stage.querySelector('#ex-gt-links').addEventListener('change', function (e) {
      state.graphLinks = e.target.checked;
      recomputeTopology();
      kickSim(0.6);
      draw();
    });
    stage.querySelector('#ex-gt-series').addEventListener('change', function (e) {
      state.graphSeries = e.target.checked;
      recomputeTopology();
      kickSim(0.6);
      draw();
    });
    stage.querySelector('#ex-gt-conn').addEventListener('change', function (e) {
      state.graphConnectedOnly = e.target.checked;
      recomputeTopology();
      kickSim(0.65);
      fitView();
    });

    stage.querySelectorAll('button[data-gact]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var act = btn.dataset.gact;
        if (act === 'zoom-in') { cam.k = Math.min(3.0, cam.k * 1.25); draw(); }
        else if (act === 'zoom-out') { cam.k = Math.max(0.35, cam.k / 1.25); draw(); }
        else if (act === 'reset-view') { fitView(); }
        else if (act === 'relayout') {
          nodes.forEach(function (n) {
            var anc = catAnchors[n.post.cat] || { x: 0, y: 0 };
            n.x = anc.x + (Math.random() - 0.5) * 180;
            n.y = anc.y + (Math.random() - 0.5) * 150;
            n.vx = 0; n.vy = 0;
          });
          kickSim(1.0);
        } else if (act === 'fullscreen') {
          stage.classList.toggle('is-fullscreen');
          var ico = btn.querySelector('i');
          if (ico) ico.className = stage.classList.contains('is-fullscreen') ? 'fas fa-compress' : 'fas fa-expand';
          setTimeout(function () { resizeCanvas(); fitView(); }, 50);
        }
      });
    });

    legendEl.addEventListener('click', function (e) {
      var cb = e.target.closest('button[data-gcat]');
      if (!cb) return;
      state.cat = state.cat === cb.dataset.gcat ? 'all' : cb.dataset.gcat;
      renderAll();
    });

    var onResize = function () { resizeCanvas(); };
    window.addEventListener('resize', onResize);

    var themeObs = new MutationObserver(function () { draw(); });
    themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    // Initial topology, warm-up ticks so frame 1 is already well-organized
    recomputeTopology();
    renderLegend();
    for (var w = 0; w < 90; w++) stepPhysics();
    resizeCanvas();
    fitView();
    kickSim(0.45);

    graphCtrl = {
      root: stage,
      updateFilter: function (mSlugs, active) {
        filterMatch = mSlugs;
        filterActive = active;
        renderLegend();
        draw();
      },
      destroy: function () {
        destroyed = true;
        if (rafId) cancelAnimationFrame(rafId);
        window.removeEventListener('resize', onResize);
        themeObs.disconnect();
      }
    };
  }

  function renderResults() {
    var filtered = POSTS.filter(function (p) { return matchesBase(p, null); });
    filtered.sort(function (a, b) {
      if (state.sort === 'date') return b.date.localeCompare(a.date);
      return (b.updated || b.date).localeCompare(a.updated || a.date) || b.date.localeCompare(a.date);
    });

    countEl.innerHTML = '共显示 <strong>' + filtered.length + '</strong> / ' + POSTS.length + ' 篇博文';

    var hasFilter = !!(state.q || state.cat !== 'all' || state.year !== 'all' || state.tags.length);
    resetBtn.style.display = hasFilter ? 'inline-flex' : 'none';

    var pills = [];
    if (state.cat !== 'all') pills.push('<span class="ex-active-pill">分类: ' + esc(state.cat) + '</span>');
    if (state.year !== 'all') pills.push('<span class="ex-active-pill">年份: ' + esc(state.year) + '</span>');
    state.tags.forEach(function (t) { pills.push('<span class="ex-active-pill">#' + esc(t) + '</span>'); });
    if (state.q) pills.push('<span class="ex-active-pill">关键词: ' + esc(state.q) + '</span>');
    activeEl.innerHTML = pills.join('');

    if (state.view === 'graph') {
      renderGraphView(filtered);
      return;
    }

    destroyGraph();

    if (!filtered.length) {
      resultsEl.innerHTML =
        '<div class="ex-empty">' +
          '<i class="fas fa-compass"></i>' +
          '<p>没有匹配当前条件的博文，试试放宽筛选或重置条件吧。</p>' +
        '</div>';
      return;
    }

    if (state.view === 'list') {
      var groups = {};
      var groupOrder = [];
      filtered.forEach(function (p) {
        var yr = (state.sort === 'updated' ? (p.updated || p.date) : p.date).slice(0, 4);
        if (!groups[yr]) {
          groups[yr] = [];
          groupOrder.push(yr);
        }
        groups[yr].push(p);
      });

      resultsEl.innerHTML = '<div class="ex-timeline">' + groupOrder.map(function (yr) {
        var rows = groups[yr].map(function (p) {
          var color = CAT_COLORS[p.cat] || '#64748b';
          var dShow = (state.sort === 'updated' ? (p.updated || p.date) : p.date).slice(5);
          var tHtml = p.tags.slice(0, 4).map(function (t) {
            return '<button type="button" class="ex-inline-tag" data-inline-tag="' + esc(t) + '">#' + esc(t) + '</button>';
          }).join('');
          return (
            '<div class="ex-tl-row">' +
              '<span class="ex-tl-date">' + esc(dShow) + '</span>' +
              '<button type="button" class="ex-tl-cat" data-inline-cat="' + esc(p.cat) + '" style="--cat-c:' + color + '">' + esc(p.cat) + '</button>' +
              '<a class="ex-tl-title" href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
              '<div class="ex-tl-tags">' + tHtml + '</div>' +
            '</div>'
          );
        }).join('');
        return '<section class="ex-tl-group"><h3 class="ex-tl-year">' + yr + ' <span>' + groups[yr].length + ' 篇</span></h3>' + rows + '</section>';
      }).join('') + '</div>';
      return;
    }

    // Cards view — build DOM nodes cleanly so Hexo lazyload never intercepts dynamic imgs
    var grid = document.createElement('div');
    grid.className = 'ex-card-grid';
    var frag = document.createDocumentFragment();
    filtered.forEach(function (p) {
      var color = CAT_COLORS[p.cat] || '#64748b';
      var card = document.createElement('article');
      card.className = 'ex-card';

      if (p.cover) {
        var thumbLink = document.createElement('a');
        thumbLink.className = 'ex-card-thumb';
        thumbLink.href = p.url;
        var img = document.createElement('img');
        img.className = 'no-lightbox';
        img.src = p.cover;
        img.alt = p.title;
        img.loading = 'lazy';
        thumbLink.appendChild(img);
        card.appendChild(thumbLink);
      }

      var body = document.createElement('div');
      body.className = 'ex-card-body';
      var tHtml = p.tags.slice(0, 4).map(function (t) {
        return '<button type="button" class="ex-inline-tag' + (state.tags.indexOf(t) !== -1 ? ' is-selected' : '') + '" data-inline-tag="' + esc(t) + '">#' + esc(t) + '</button>';
      }).join('');

      body.innerHTML =
        '<div class="ex-card-head">' +
          '<button type="button" class="ex-tl-cat" data-inline-cat="' + esc(p.cat) + '" style="--cat-c:' + color + '">' + esc(p.cat) + '</button>' +
          '<a class="ex-card-title" href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
        '</div>' +
        '<div class="ex-card-date-row">' +
          '<span class="ex-card-date"><i class="far fa-calendar-alt"></i>Created ' + esc(p.date) + '</span>' +
        '</div>' +
        (tHtml ? '<div class="ex-card-tags">' + tHtml + '</div>' : '') +
        (p.desc ? '<p class="ex-card-desc">' + esc(p.desc) + '</p>' : '');
      card.appendChild(body);
      frag.appendChild(card);
    });
    grid.appendChild(frag);
    resultsEl.innerHTML = '';
    resultsEl.appendChild(grid);
  }

  function renderAll() {
    renderChips();
    renderResults();
  }

  if (searchInput) {
    searchInput.addEventListener('input', function () {
      state.q = searchInput.value.trim();
      if (searchClear) searchClear.style.display = state.q ? 'inline-flex' : 'none';
      renderAll();
    });
  }
  if (searchClear) {
    searchClear.addEventListener('click', function () {
      state.q = '';
      if (searchInput) searchInput.value = '';
      searchClear.style.display = 'none';
      renderAll();
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === '/' && document.activeElement !== searchInput && !/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName || '')) {
      e.preventDefault();
      if (searchInput) searchInput.focus();
    }
  });

  catEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    state.cat = btn.dataset.cat;
    renderAll();
  });

  yearEl.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-year]');
    if (!btn) return;
    state.year = btn.dataset.year;
    renderAll();
  });

  tagEl.addEventListener('click', function (e) {
    var more = e.target.closest('button[data-toggle-tags]');
    if (more) {
      state.showAllTags = !state.showAllTags;
      renderChips();
      return;
    }
    var btn = e.target.closest('button[data-tag]');
    if (!btn) return;
    var t = btn.dataset.tag;
    var idx = state.tags.indexOf(t);
    if (idx === -1) state.tags.push(t);
    else state.tags.splice(idx, 1);
    renderAll();
  });

  resultsEl.addEventListener('click', function (e) {
    var catBtn = e.target.closest('button[data-inline-cat]');
    if (catBtn) {
      state.cat = state.cat === catBtn.dataset.inlineCat ? 'all' : catBtn.dataset.inlineCat;
      renderAll();
      return;
    }
    var tagBtn = e.target.closest('button[data-inline-tag]');
    if (tagBtn) {
      var t = tagBtn.dataset.inlineTag;
      var idx = state.tags.indexOf(t);
      if (idx === -1) state.tags.push(t);
      else state.tags.splice(idx, 1);
      renderAll();
    }
  });

  sortSeg.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-sort]');
    if (!btn) return;
    state.sort = btn.dataset.sort;
    sortSeg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    renderAll();
  });

  viewSeg.addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-view]');
    if (!btn) return;
    state.view = btn.dataset.view;
    viewSeg.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    renderResults();
  });

  resetBtn.addEventListener('click', function () {
    state.q = '';
    state.cat = 'all';
    state.year = 'all';
    state.tags = [];
    if (searchInput) searchInput.value = '';
    if (searchClear) searchClear.style.display = 'none';
    renderAll();
  });

  renderAll();
})();
</script>`
})

/**
 * 3. Unified Footprint Map + Multi-Photo City Story Album: {% footprint_app %}
 *    Reads source/_data/footprint.yml + source/_data/gallery.yml
 *    Single geographic filter controls Map + City Carousels + Region Fullscreen Slideshow.
 */
hexo.extend.tag.register('footprint_app', function () {
  const siteData = hexo.locals.get('data') || {}
  const fpCfg = siteData.footprint || {}
  const gyCfg = siteData.gallery || {}
  const rawPlaces = Array.isArray(fpCfg.places) ? fpCfg.places : []
  const rawPhotos = Array.isArray(gyCfg.photos) ? gyCfg.photos : []

  // Helper: map each gallery photo cleanly to its parent city in footprint.yml
  const ICELAND_MAP = {
    '冰岛 · 冰河湖': '冰岛 · 维克镇 · 南岸',
    '冰岛 · 南岸冰川': '冰岛 · 维克镇 · 南岸',
    '冰岛 · 南岸': '冰岛 · 维克镇 · 南岸',
    '冰岛 · 黄金圈': '冰岛 · 雷克雅未克',
    '冰岛 · 雷克雅内斯': '冰岛 · 雷克雅未克'
  }

  const labelOf = (p) => (p.province || p.country) + ' · ' + p.city
  const photosByLabel = new Map()
  rawPlaces.forEach((p) => photosByLabel.set(labelOf(p), []))

  rawPhotos.forEach((ph) => {
    const loc = ph.loc || ''
    const slug = ph.slug || ''
    let target = null
    if (photosByLabel.has(loc)) {
      target = loc
    } else if (ICELAND_MAP[loc] && photosByLabel.has(ICELAND_MAP[loc])) {
      target = ICELAND_MAP[loc]
    } else {
      for (const p of rawPlaces) {
        const pSlug = String(p.url || '').replace(/^\/+/, '').split('/')[0]
        if (pSlug === slug) {
          const cityKw = String(p.city || '').split(' · ')[0]
          const locCity = loc.split(' · ').pop()
          if ((cityKw && loc.includes(cityKw)) || (locCity && String(p.city || '').includes(locCity))) {
            target = labelOf(p)
            break
          }
        }
      }
      if (!target) {
        const sameSlug = rawPlaces.filter((p) => String(p.url || '').replace(/^\/+/, '').split('/')[0] === slug)
        if (sameSlug.length === 1) target = labelOf(sameSlug[0])
      }
    }
    if (target && photosByLabel.has(target)) {
      const fullSrc = ph.full || ('/' + slug + '/' + encodeURIComponent(ph.file || ''))
      photosByLabel.get(target).push({
        thumb: ph.thumb || fullSrc,
        full: fullSrc,
        title: ph.title || '',
        loc: loc
      })
    }
  })

  const countries = new Set()
  const regionCounts = { all: rawPlaces.length, china: 0, europe: 0, asia: 0 }
  const regionPhotos = { all: 0, china: 0, europe: 0, asia: 0 }

  const places = rawPlaces.map((p) => {
    const lbl = labelOf(p)
    if (p.country) countries.add(p.country)
    if (regionCounts[p.region] !== undefined) regionCounts[p.region]++
    let album = photosByLabel.get(lbl) || []
    if (!album.length && p.thumb && p.photos !== 0) {
      album = [{ thumb: p.thumb, full: p.thumb, title: lbl, loc: lbl }]
    }
    regionPhotos.all += album.length
    if (regionPhotos[p.region] !== undefined) regionPhotos[p.region] += album.length
    return {
      country: p.country || '',
      province: p.province || '',
      city: p.city || '',
      label: lbl,
      region: p.region || 'china',
      date: p.date || '',
      photos: p.photos ?? album.length,
      lat: p.lat,
      lng: p.lng,
      url: p.url || '/',
      thumb: p.thumb || (album[0] && album[0].thumb) || '',
      desc: p.desc || '',
      album
    }
  })

  const postsCol = hexo.locals.get('posts')
  let travelNoteCount = 23
  if (postsCol) {
    let cnt = 0
    postsCol.forEach((p) => {
      const slug = String(p.slug || '').replace(/^.*\//, '')
      if (slug.startsWith('Travel-Notes-of-') && slug !== 'Travel-Notes-of-All') cnt++
    })
    if (cnt > 0) travelNoteCount = cnt
  }

  return `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.css">

<div class="showcase-hero">
  <div class="showcase-stats">
    <div class="showcase-stat"><strong>${places.length}</strong><span>已点亮城市</span></div>
    <div class="showcase-stat"><strong>${countries.size}</strong><span>足迹国家</span></div>
    <div class="showcase-stat"><strong>${travelNoteCount}</strong><span>深度游记</span></div>
    <div class="showcase-stat"><strong>${regionPhotos.all}</strong><span>精选光影</span></div>
  </div>
  <button class="showcase-cta fp-slideshow-btn" id="fp-slideshow-btn" type="button">
    <i class="fas fa-play-circle"></i> <span>沉浸光影展（全部 ${regionPhotos.all} 张）</span>
  </button>
</div>

<div class="fp-controls" id="fp-controls">
  <button class="fp-btn is-active" data-region="all" type="button"><i class="fas fa-globe"></i> 全球总览 (${regionCounts.all})</button>
  <button class="fp-btn" data-region="china" type="button"><i class="fas fa-mountain"></i> 中国 (${regionCounts.china})</button>
  <button class="fp-btn" data-region="europe" type="button"><i class="fas fa-landmark"></i> 欧洲 (${regionCounts.europe})</button>
  <button class="fp-btn" data-region="asia" type="button"><i class="fas fa-globe-asia"></i> 亚洲（海外） (${regionCounts.asia})</button>
</div>

<div class="fp-map-wrap">
  <div id="footprint-map"></div>
</div>

<div class="fp-story-grid" id="fp-grid"></div>

<script src="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.js"></script>
<script>
(function () {
  var PLACES = ${safeJson(places)};
  var REGION_NAMES = { all: '全部', china: '中国', europe: '欧洲', asia: '亚洲（海外）' };
  var VIEWS = {
    all: { center: [36, 56], zoom: 2.5 },
    europe: { center: [50, 8], zoom: 4 },
    china: { center: [29.5, 112], zoom: 4.5 },
    asia: { center: [21, 108], zoom: 3.3 }
  };

  var mapEl = document.getElementById('footprint-map');
  var gridEl = document.getElementById('fp-grid');
  var controlsEl = document.getElementById('fp-controls');
  var slideBtn = document.getElementById('fp-slideshow-btn');
  if (!mapEl || !gridEl || typeof L === 'undefined') return;

  var activeRegion = 'all';

  function openLightbox(items, startIndex) {
    if (!items || !items.length) return;
    if (window.Fancybox && typeof window.Fancybox.show === 'function') {
      var slides = items.map(function (it) {
        return {
          src: it.full || it.thumb,
          thumb: it.thumb || it.full,
          caption: it.title + (it.loc && it.loc !== it.title ? ' · ' + it.loc : '')
        };
      });
      window.Fancybox.show(slides, {
        startIndex: startIndex || 0,
        Hash: false,
        Thumbs: { showOnStart: slides.length > 1 }
      });
    } else {
      window.open(items[startIndex || 0].full, '_blank');
    }
  }

  // --- Map Setup ---
  var map = L.map('footprint-map', {
    center: VIEWS.all.center,
    zoom: VIEWS.all.zoom,
    minZoom: 2,
    maxZoom: 13,
    zoomSnap: 0.5,
    scrollWheelZoom: false
  });

  var tileGroup = null;
  function updateTileTheme() {
    var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    var baseUrl = isDark
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}';
    var refUrl = isDark
      ? 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}'
      : 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}';
    if (tileGroup) map.removeLayer(tileGroup);
    tileGroup = L.layerGroup([
      L.tileLayer(baseUrl, { attribution: 'Tiles &copy; Esri', maxZoom: 16 }),
      L.tileLayer(refUrl, { maxZoom: 16, pane: 'overlayPane' })
    ]).addTo(map);
  }
  updateTileTheme();

  new MutationObserver(updateTileTheme).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme']
  });

  function buildPopupEl(p) {
    var wrap = document.createElement('div');
    var img = document.createElement('img');
    img.className = 'fp-popup-img no-lightbox';
    img.src = (p.album[0] && p.album[0].thumb) || p.thumb;
    img.alt = p.label;
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function () { openLightbox(p.album, 0); });
    wrap.appendChild(img);

    var body = document.createElement('div');
    body.className = 'fp-popup-body';
    body.innerHTML =
      '<div class="fp-popup-top">' +
        '<span class="fp-popup-title">' + p.label + '</span>' +
        '<span class="fp-popup-date">' + p.date + '</span>' +
      '</div>' +
      '<p class="fp-popup-desc">' + p.desc + '</p>' +
      '<div class="fp-popup-btns">' +
        '<button type="button" class="fp-popup-album-btn"><i class="fas fa-images"></i> 看图 (' + p.album.length + ')</button>' +
        '<a class="fp-popup-link" href="' + p.url + '">读游记 →</a>' +
      '</div>';
    body.querySelector('.fp-popup-album-btn').addEventListener('click', function () {
      openLightbox(p.album, 0);
    });
    wrap.appendChild(body);
    return wrap;
  }

  var markers = [];
  PLACES.forEach(function (p, idx) {
    var cls = p.region === 'europe' ? 'fp-pin is-europe' : (p.region === 'asia' ? 'fp-pin is-island' : 'fp-pin');
    var icon = L.divIcon({
      className: '',
      html: '<div class="' + cls + '"></div>',
      iconSize: [14, 14],
      iconAnchor: [7, 7],
      popupAnchor: [0, -10]
    });
    var marker = L.marker([p.lat, p.lng], { icon: icon })
      .addTo(map)
      .bindTooltip(p.label + '（' + p.album.length + ' 图）', { direction: 'top', offset: [0, -8] })
      .bindPopup(function () { return buildPopupEl(p); }, {
        maxWidth: 274,
        autoPanPaddingTopLeft: [24, 36],
        autoPanPaddingBottomRight: [24, 24]
      });
    markers[idx] = marker;
  });

  // --- Multi-Photo Story Album Cards ---
  var frag = document.createDocumentFragment();
  PLACES.forEach(function (p, idx) {
    var album = p.album || [];
    var hasMulti = album.length > 1;
    var slideIdx = 0;

    var card = document.createElement('article');
    card.className = 'fp-story-card';
    card.dataset.region = p.region;
    card.dataset.idx = String(idx);

    var stage = document.createElement('div');
    stage.className = 'fp-carousel';

    var img = document.createElement('img');
    img.className = 'fp-car-img no-lightbox';
    img.src = (album[0] && album[0].thumb) || p.thumb;
    img.alt = (album[0] && album[0].title) || p.label;
    img.loading = 'lazy';
    stage.appendChild(img);

    var topRow = document.createElement('div');
    topRow.className = 'fp-car-top';
    topRow.innerHTML =
      '<span class="fp-card-region">' + (p.province || p.country) + '</span>' +
      '<span class="fp-car-counter">' + (hasMulti ? ('1 / ' + album.length) : ('<i class="fas fa-camera"></i> ' + p.photos)) + '</span>';
    stage.appendChild(topRow);

    var capBar = document.createElement('div');
    capBar.className = 'fp-car-bottom';
    var capTitle = document.createElement('span');
    capTitle.className = 'fp-car-caption';
    capTitle.textContent = (album[0] && album[0].title) || p.label;
    capBar.appendChild(capTitle);

    var dotsWrap = null;
    if (hasMulti) {
      var prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'fp-car-nav is-prev';
      prevBtn.setAttribute('aria-label', '上一张');
      prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';

      var nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'fp-car-nav is-next';
      nextBtn.setAttribute('aria-label', '下一张');
      nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';

      stage.appendChild(prevBtn);
      stage.appendChild(nextBtn);

      dotsWrap = document.createElement('div');
      dotsWrap.className = 'fp-car-dots';
      var dotCount = Math.min(album.length, 7);
      for (var d = 0; d < dotCount; d++) {
        var dot = document.createElement('span');
        dot.className = 'fp-car-dot' + (d === 0 ? ' is-active' : '');
        dotsWrap.appendChild(dot);
      }
      capBar.appendChild(dotsWrap);

      function goSlide(delta) {
        slideIdx = (slideIdx + delta + album.length) % album.length;
        var cur = album[slideIdx];
        img.src = cur.thumb;
        img.alt = cur.title;
        capTitle.textContent = cur.title;
        topRow.querySelector('.fp-car-counter').textContent = (slideIdx + 1) + ' / ' + album.length;
        if (dotsWrap) {
          var activeDot = Math.floor((slideIdx / album.length) * dotCount);
          dotsWrap.querySelectorAll('.fp-car-dot').forEach(function (el, di) {
            el.classList.toggle('is-active', di === activeDot);
          });
        }
      }

      prevBtn.addEventListener('click', function (e) { e.stopPropagation(); goSlide(-1); });
      nextBtn.addEventListener('click', function (e) { e.stopPropagation(); goSlide(1); });
    }

    stage.appendChild(capBar);
    stage.addEventListener('click', function () { openLightbox(album, slideIdx); });
    card.appendChild(stage);

    var body = document.createElement('div');
    body.className = 'fp-story-body';
    body.innerHTML =
      '<div class="fp-card-head">' +
        '<h3>' + p.label + '</h3>' +
        '<span>' + p.date + '</span>' +
      '</div>' +
      '<p class="fp-card-desc">' + p.desc + '</p>' +
      '<div class="fp-story-actions">' +
        '<button type="button" class="fp-action-ghost" data-act="locate"><i class="fas fa-crosshairs"></i> 地图定位</button>' +
        '<button type="button" class="fp-action-ghost" data-act="album"><i class="fas fa-expand"></i> 全屏画册 (' + album.length + ')</button>' +
        '<a class="fp-read-link" href="' + p.url + '">阅读游记 →</a>' +
      '</div>';

    body.querySelector('[data-act="locate"]').addEventListener('click', function () {
      mapEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      map.once('moveend', function () { markers[idx].openPopup(); });
      map.flyTo([p.lat, p.lng], 7.5, { duration: 0.85 });
    });
    body.querySelector('[data-act="album"]').addEventListener('click', function () {
      openLightbox(album, slideIdx);
    });

    card.appendChild(body);
    frag.appendChild(card);
  });
  gridEl.innerHTML = '';
  gridEl.appendChild(frag);

  function updateSlideshowButton() {
    if (!slideBtn) return;
    var regionList = activeRegion === 'all' ? PLACES : PLACES.filter(function (p) { return p.region === activeRegion; });
    var count = regionList.reduce(function (acc, p) { return acc + p.album.length; }, 0);
    slideBtn.querySelector('span').textContent = '沉浸光影展（' + (REGION_NAMES[activeRegion] || '全部') + ' ' + count + ' 张）';
  }

  if (slideBtn) {
    slideBtn.addEventListener('click', function () {
      var regionList = activeRegion === 'all' ? PLACES : PLACES.filter(function (p) { return p.region === activeRegion; });
      var allSlides = [];
      regionList.forEach(function (p) {
        p.album.forEach(function (ph) { allSlides.push(ph); });
      });
      openLightbox(allSlides, 0);
    });
  }

  controlsEl.addEventListener('click', function (e) {
    var btn = e.target.closest('.fp-btn');
    if (!btn) return;
    activeRegion = btn.dataset.region;
    controlsEl.querySelectorAll('.fp-btn').forEach(function (b) {
      b.classList.toggle('is-active', b === btn);
    });
    var view = VIEWS[activeRegion] || VIEWS.all;
    map.flyTo(view.center, view.zoom, { duration: 0.85 });
    gridEl.querySelectorAll('.fp-story-card').forEach(function (card) {
      var show = activeRegion === 'all' || card.dataset.region === activeRegion;
      card.classList.toggle('is-hidden', !show);
    });
    PLACES.forEach(function (p, idx) {
      var mk = markers[idx];
      if (!mk) return;
      var active = activeRegion === 'all' || p.region === activeRegion;
      var el = mk.getElement();
      if (el) {
        var pin = el.querySelector('.fp-pin');
        if (pin) pin.classList.toggle('is-muted', !active);
      }
      mk.setZIndexOffset(active ? 300 : -300);
      if (!active && mk.isPopupOpen()) mk.closePopup();
    });
    updateSlideshowButton();
  });

  updateSlideshowButton();
})();
</script>`
})

/**
 * 4. Standalone Gallery Tag (kept for backward compatibility on /gallery/)
 */
hexo.extend.tag.register('gallery_app', function () {
  const siteData = hexo.locals.get('data') || {}
  const cfg = siteData.gallery || {}
  const categories = Array.isArray(cfg.categories) ? cfg.categories : []
  const photos = Array.isArray(cfg.photos) ? cfg.photos : []

  const counts = { all: photos.length }
  const slugs = new Set()
  photos.forEach((p) => {
    counts[p.cat] = (counts[p.cat] || 0) + 1
    if (p.slug) slugs.add(p.slug)
  })

  const tabsHtml = categories
    .map((c, idx) => {
      const n = counts[c.id] || 0
      return `<button class="gallery-tab${idx === 0 ? ' is-active' : ''}" data-cat="${escAttr(c.id)}">${escHtml(c.label)} (${n})</button>`
    })
    .join('\n  ')

  return `<div class="showcase-hero">
  <div class="showcase-stats">
    <div class="showcase-stat"><strong>${photos.length}</strong><span>精选光影</span></div>
    <div class="showcase-stat"><strong>${slugs.size}</strong><span>收录游记</span></div>
    <div class="showcase-stat"><strong>946+</strong><span>原图影像库</span></div>
  </div>
  <a class="showcase-cta" href="/footprint/"><i class="fas fa-globe-asia"></i> 查看足迹地图与游记 →</a>
</div>

<div class="gallery-tabs" id="gallery-tabs">
  ${tabsHtml}
</div>

<div class="gallery-masonry" id="gallery-masonry"></div>

<div class="gallery-load-more-wrap" id="gallery-load-more-wrap" style="display:none;">
  <button class="gallery-load-more-btn" id="gallery-load-more-btn" type="button">加载更多照片</button>
</div>

<script>
(function () {
  var PHOTOS = ${safeJson(photos)};
  var PAGE_SIZE = 24;
  var currentCat = 'all';
  var visibleLimit = PAGE_SIZE;

  var grid = document.getElementById('gallery-masonry');
  var tabs = document.getElementById('gallery-tabs');
  var moreWrap = document.getElementById('gallery-load-more-wrap');
  var moreBtn = document.getElementById('gallery-load-more-btn');
  if (!grid || !tabs) return;

  function createCard(p) {
    var fullSrc = p.full || ('/' + p.slug + '/' + encodeURIComponent(p.file));
    var thumbSrc = p.thumb || fullSrc;
    var caption = p.title + ' · ' + p.loc;

    var fig = document.createElement('figure');
    fig.className = 'gm-item';

    var link = document.createElement('a');
    link.className = 'gm-photo-link';
    link.href = fullSrc;
    link.setAttribute('data-fancybox', 'travel-gallery');
    link.setAttribute('data-thumb', thumbSrc);
    link.setAttribute('data-caption', caption);

    var img = document.createElement('img');
    img.className = 'no-lightbox';
    img.src = thumbSrc;
    img.alt = caption;
    img.loading = 'lazy';
    link.appendChild(img);
    fig.appendChild(link);

    var cap = document.createElement('figcaption');
    cap.className = 'gm-overlay';
    cap.innerHTML =
      '<div>' +
        '<div class="gm-meta-title">' + p.title + '</div>' +
        '<div class="gm-meta-loc"><i class="fas fa-map-marker-alt"></i> ' + p.loc + '</div>' +
      '</div>' +
      '<a class="gm-post-pill" href="/' + p.slug + '/">游记 ↗</a>';
    fig.appendChild(cap);
    return fig;
  }

  function render() {
    var list = currentCat === 'all' ? PHOTOS : PHOTOS.filter(function (p) { return p.cat === currentCat; });
    var limit = currentCat === 'all' ? visibleLimit : list.length;
    var slice = list.slice(0, limit);
    var frag = document.createDocumentFragment();
    slice.forEach(function (p) { frag.appendChild(createCard(p)); });
    grid.innerHTML = '';
    grid.appendChild(frag);

    if (moreWrap && moreBtn) {
      var remaining = list.length - slice.length;
      if (remaining > 0) {
        moreWrap.style.display = 'flex';
        moreBtn.textContent = '加载更多照片（剩余 ' + remaining + ' 张）';
      } else {
        moreWrap.style.display = 'none';
      }
    }
  }

  tabs.addEventListener('click', function (e) {
    var btn = e.target.closest('.gallery-tab');
    if (!btn) return;
    currentCat = btn.dataset.cat;
    visibleLimit = PAGE_SIZE;
    tabs.querySelectorAll('.gallery-tab').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    render();
  });

  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      visibleLimit += PAGE_SIZE;
      render();
    });
  }

  render();
})();
</script>`
})
