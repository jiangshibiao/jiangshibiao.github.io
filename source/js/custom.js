/* Lightweight progressive interactions for jiangshibiao.github.io */
(function () {
  'use strict';

  function bindLivePhotos() {
    var frames = document.querySelectorAll('[data-livephoto]');
    frames.forEach(function (frame) {
      if (frame.dataset.lpBound) return;
      frame.dataset.lpBound = '1';
      frame.addEventListener('click', function () {
        var video = frame.querySelector('video');
        var card = frame.closest('.livephoto-card');
        if (!video) return;
        if (video.paused) {
          video.play();
          if (card) card.classList.remove('is-paused');
        } else {
          video.pause();
          if (card) card.classList.add('is-paused');
        }
      });
    });
  }

  function enhancePostToc() {
    var card = document.getElementById('card-toc');
    if (!card || card.dataset.tocEnhanced) return;
    var tocRoot = card.querySelector('.toc-content > .toc');
    if (!tocRoot) return;

    var deepParents = [];
    var secondLevelItems = tocRoot.querySelectorAll(':scope > .toc-item > .toc-child > .toc-item');

    function setOpen(li, open) {
      li.classList.toggle('toc-open', open);
      var b = li.querySelector(':scope > .toc-deep-toggle');
      if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
    }

    function closeOthers(keep) {
      deepParents.forEach(function (item) {
        if (item !== keep) setOpen(item, false);
      });
    }

    secondLevelItems.forEach(function (li) {
      var childList = li.querySelector(':scope > .toc-child');
      if (!childList || !childList.children.length) return;
      deepParents.push(li);
      li.classList.add('toc-has-deep');

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toc-deep-toggle';
      btn.setAttribute('aria-label', '展开或收起子目录');
      btn.setAttribute('aria-expanded', 'false');
      btn.textContent = '▸';
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        if (card.classList.contains('toc-expand-all')) {
          card.classList.remove('toc-expand-all');
          deepParents.forEach(function (item) { setOpen(item, item !== li); });
          syncGlobalBtn();
          return;
        }
        var willOpen = !li.classList.contains('toc-open');
        if (willOpen) closeOthers(li);
        setOpen(li, willOpen);
      });
      li.insertBefore(btn, childList);
    });

    if (!deepParents.length) return;
    card.dataset.tocEnhanced = '1';

    // Accordion on level-1 / level-2 TOC links unless "expand all" is active
    tocRoot.addEventListener('click', function (e) {
      if (card.classList.contains('toc-expand-all')) return;
      var link = e.target.closest('a.toc-link');
      if (!link || !tocRoot.contains(link)) return;
      var li = link.parentElement;
      if (!li || !li.classList.contains('toc-item')) return;
      // Clicking a level-3+ (####) item inside an open branch: keep branch open
      var parentList = li.parentElement;
      var isTopLevel = parentList === tocRoot;
      var isSecondLevel = parentList && parentList.parentElement && parentList.parentElement.parentElement === tocRoot;
      if (!isTopLevel && !isSecondLevel) return;

      if (li.classList.contains('toc-has-deep')) {
        closeOthers(li);
        setOpen(li, true);
      } else {
        closeOthers(null);
      }
    });

    var headline = card.querySelector('.item-headline');
    var pct = headline && headline.querySelector('.toc-percentage');
    var globalBtn = null;

    function syncGlobalBtn() {
      if (!globalBtn) return;
      var expanded = card.classList.contains('toc-expand-all');
      globalBtn.textContent = expanded ? '收起子项' : '展开子项';
      globalBtn.setAttribute('aria-pressed', expanded ? 'true' : 'false');
    }

    if (headline) {
      globalBtn = document.createElement('button');
      globalBtn.type = 'button';
      globalBtn.className = 'toc-expand-all-btn';
      globalBtn.textContent = '展开子项';
      globalBtn.setAttribute('aria-pressed', 'false');
      globalBtn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var expandNext = !card.classList.contains('toc-expand-all');
        card.classList.toggle('toc-expand-all', expandNext);
        deepParents.forEach(function (item) { setOpen(item, expandNext); });
        syncGlobalBtn();
      });
      if (pct) {
        headline.insertBefore(globalBtn, pct);
      } else {
        headline.appendChild(globalBtn);
      }
    }
  }

  function enhanceTravelNoteFolds() {
    var container = document.getElementById('article-container');
    if (!container) return;
    var folds = Array.prototype.slice.call(container.querySelectorAll('details.travel-note-fold'));
    if (!folds.length) return;
    var covers = container.querySelectorAll('.travel-note-cover img');
    var bulkToggling = false;

    function syncCoverPriority() {
      var priority = folds.some(function (f) { return f.open; }) ? 'low' : 'high';
      covers.forEach(function (img) {
        if (img.hasAttribute('data-lazy-src') || !img.complete) {
          img.setAttribute('fetchpriority', priority);
        }
      });
    }

    var globalBtn = null;
    function syncGlobalBtn() {
      if (!globalBtn) return;
      var allOpen = folds.every(function (f) { return f.open; });
      globalBtn.textContent = allOpen ? '全部收起' : '全部展开';
      globalBtn.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
    }

    folds.forEach(function (fold) {
      if (fold.dataset.tnfBound) return;
      fold.dataset.tnfBound = '1';

      fold.addEventListener('toggle', function () {
        if (fold.open && !bulkToggling) {
          fold.querySelectorAll('img[data-lazy-src]').forEach(function (img) {
            img.setAttribute('fetchpriority', 'high');
            img.src = img.getAttribute('data-lazy-src');
            img.removeAttribute('data-lazy-src');
            img.classList.add('entered', 'loaded');
          });
        }
        syncCoverPriority();
        syncGlobalBtn();
      });

      var closeBtn = fold.querySelector('.tnf-collapse-btn');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          fold.open = false;
          var anchor = fold.previousElementSibling;
          while (anchor && !/^H[23]$/.test(anchor.tagName)) anchor = anchor.previousElementSibling;
          var target = anchor || fold;
          if (target.getBoundingClientRect().top < 72) {
            window.scrollTo({
              top: Math.max(0, window.scrollY + target.getBoundingClientRect().top - 84),
              behavior: 'smooth'
            });
          }
        });
      }
    });

    if (folds.length >= 2 && !container.querySelector('.travel-fold-toolbar')) {
      var toolbar = document.createElement('div');
      toolbar.className = 'travel-fold-toolbar';
      toolbar.innerHTML =
        '<span class="travel-fold-toolbar-info"><i class="fas fa-layer-group" aria-hidden="true"></i>' +
        '本页收录 ' + folds.length + ' 篇折叠完整游记，默认收起便于速览</span>';

      globalBtn = document.createElement('button');
      globalBtn.type = 'button';
      globalBtn.className = 'travel-fold-all-btn';
      globalBtn.textContent = '全部展开';
      globalBtn.setAttribute('aria-pressed', 'false');
      globalBtn.addEventListener('click', function () {
        var openNext = !folds.every(function (f) { return f.open; });
        bulkToggling = true;
        folds.forEach(function (f) { f.open = openNext; });
        if (openNext && window.lazyLoadInstance) window.lazyLoadInstance.update();
        syncCoverPriority();
        syncGlobalBtn();
        setTimeout(function () { bulkToggling = false; }, 50);
      });

      toolbar.appendChild(globalBtn);
      var firstH2 = container.querySelector('h2');
      container.insertBefore(toolbar, firstH2 || container.firstChild);
    }

    syncCoverPriority();
  }

  function initCustom() {
    bindLivePhotos();
    enhancePostToc();
    enhanceTravelNoteFolds();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustom);
  } else {
    initCustom();
  }
  document.addEventListener('pjax:complete', initCustom);
})();
