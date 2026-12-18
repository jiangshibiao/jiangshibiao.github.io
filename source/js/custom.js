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

    // Collect 2nd-level (and deeper) items that have nested sub-items
    var deepParents = [];
    var secondLevelItems = tocRoot.querySelectorAll(':scope > .toc-item > .toc-child > .toc-item');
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
          deepParents.forEach(function (item) {
            if (item !== li) {
              item.classList.add('toc-open');
              var b = item.querySelector(':scope > .toc-deep-toggle');
              if (b) b.setAttribute('aria-expanded', 'true');
            }
          });
          li.classList.remove('toc-open');
          btn.setAttribute('aria-expanded', 'false');
          syncGlobalBtn();
          return;
        }
        var opened = li.classList.toggle('toc-open');
        btn.setAttribute('aria-expanded', opened ? 'true' : 'false');
        syncGlobalBtn();
      });
      li.insertBefore(btn, childList);
    });

    if (!deepParents.length) return;
    card.dataset.tocEnhanced = '1';

    var headline = card.querySelector('.item-headline');
    var pct = headline && headline.querySelector('.toc-percentage');
    var globalBtn = null;

    function syncGlobalBtn() {
      if (!globalBtn) return;
      var allOpen = card.classList.contains('toc-expand-all') ||
        deepParents.every(function (item) { return item.classList.contains('toc-open'); });
      globalBtn.textContent = allOpen ? '收起子项' : '展开子项';
      globalBtn.setAttribute('aria-pressed', allOpen ? 'true' : 'false');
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
        var allOpen = card.classList.contains('toc-expand-all') ||
          deepParents.every(function (item) { return item.classList.contains('toc-open'); });
        if (allOpen) {
          card.classList.remove('toc-expand-all');
          deepParents.forEach(function (item) {
            item.classList.remove('toc-open');
            var b = item.querySelector(':scope > .toc-deep-toggle');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
        } else {
          card.classList.add('toc-expand-all');
          deepParents.forEach(function (item) {
            item.classList.add('toc-open');
            var b = item.querySelector(':scope > .toc-deep-toggle');
            if (b) b.setAttribute('aria-expanded', 'true');
          });
        }
        syncGlobalBtn();
      });
      if (pct) {
        headline.insertBefore(globalBtn, pct);
      } else {
        headline.appendChild(globalBtn);
      }
    }
  }

  function initCustom() {
    bindLivePhotos();
    enhancePostToc();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCustom);
  } else {
    initCustom();
  }
  document.addEventListener('pjax:complete', initCustom);
})();
