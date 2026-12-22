/**
 * Data-driven Showcase & Explorer Builders for jiangshibiao.github.io
 *
 *   - source/_data/featured.yml  -> Build-time Homepage 2x2 Featured Showcase
 *   - {% explore_app %}          -> Unified Categories + Tags + Years + Live Search explorer (auto-built from all posts)
 *   - {% footprint_app %}        -> Unified Interactive Footprint Map + City Multi-Photo Carousels + Region Slideshow
 *   - {% gallery_app %}          -> Standalone Gallery fallback (kept for backward compatibility on /gallery/)
 */

'use strict'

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

function formatMoment(val) {
  if (!val) return ''
  if (typeof val.format === 'function') return val.format('YYYY-MM-DD')
  const d = new Date(val)
  if (Number.isNaN(d.getTime())) return String(val).slice(0, 10)
  return d.toISOString().slice(0, 10)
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
 * 2. Unified Full-Site Article Explorer: {% explore_app %}
 *    Combines Categories + Tags + Year Timeline + Live Search + Card/List Views
 */
hexo.extend.tag.register('explore_app', function () {
  const postsCol = hexo.locals.get('posts')
  const items = []
  const catCounts = {}
  const tagCounts = {}
  const yearCounts = {}

  if (postsCol) {
    postsCol.forEach((p) => {
      const cats = p.categories && p.categories.data ? p.categories.data.map((c) => c.name) : []
      const tags = p.tags && p.tags.data ? p.tags.data.map((t) => t.name) : []
      const dateStr = formatMoment(p.date)
      const updatedStr = formatMoment(p.updated) || dateStr
      const year = dateStr.slice(0, 4) || '2020'
      const cover = p.cover || ''
      cats.forEach((c) => { catCounts[c] = (catCounts[c] || 0) + 1 })
      tags.forEach((t) => { tagCounts[t] = (tagCounts[t] || 0) + 1 })
      yearCounts[year] = (yearCounts[year] || 0) + 1

      items.push({
        title: p.title || '',
        desc: p.description || '',
        url: '/' + String(p.path || '').replace(/^\/+/, ''),
        date: dateStr,
        updated: updatedStr,
        year,
        cat: cats[0] || 'Other',
        tags,
        cover
      })
    })
  }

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
  var CATS = ${safeJson(sortedCats)};
  var YEARS = ${safeJson(sortedYears)};
  var TAGS = ${safeJson(sortedTags)};
  var CAT_COLORS = {
    Life: '#10b981',
    Study: '#3b82f6',
    CS: '#6366f1',
    Math: '#8b5cf6',
    Lang: '#ec4899',
    Algo: '#f59e0b',
    Dev: '#06b6d4',
    Fun: '#ef4444'
  };

  var state = {
    q: '',
    cat: 'all',
    year: 'all',
    tags: [],
    sort: 'updated',
    view: 'cards',
    showAllTags: false
  };

  // Support URL query params (?cat=...&tag=...&year=...&q=...)
  try {
    var sp = new URLSearchParams(window.location.search);
    if (sp.get('cat')) state.cat = sp.get('cat');
    if (sp.get('year')) state.year = sp.get('year');
    if (sp.get('tag')) state.tags = [sp.get('tag')];
    if (sp.get('q')) state.q = sp.get('q');
    if (sp.get('view') === 'list') state.view = 'list';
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
      var dateLabel = state.sort === 'updated' && p.updated && p.updated !== p.date
        ? ('更新于 ' + p.updated)
        : p.date;

      body.innerHTML =
        '<div class="ex-card-meta">' +
          '<button type="button" class="ex-tl-cat" data-inline-cat="' + esc(p.cat) + '" style="--cat-c:' + color + '">' + esc(p.cat) + '</button>' +
          '<span class="ex-card-date">' + esc(dateLabel) + '</span>' +
        '</div>' +
        '<a class="ex-card-title" href="' + esc(p.url) + '">' + esc(p.title) + '</a>' +
        (p.desc ? '<p class="ex-card-desc">' + esc(p.desc) + '</p>' : '') +
        '<div class="ex-card-tags">' + tHtml + '</div>';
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

  return `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.min.css">

<div class="showcase-hero">
  <div class="showcase-stats">
    <div class="showcase-stat"><strong>${places.length}</strong><span>已点亮城市</span></div>
    <div class="showcase-stat"><strong>${countries.size}</strong><span>足迹国家</span></div>
    <div class="showcase-stat"><strong>23</strong><span>深度游记</span></div>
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
