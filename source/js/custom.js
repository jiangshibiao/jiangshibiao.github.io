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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindLivePhotos);
  } else {
    bindLivePhotos();
  }
  document.addEventListener('pjax:complete', bindLivePhotos);
})();
