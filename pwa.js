/* 绝命毒师 · Dr. Meth — iOS PWA helpers */
(function () {
  'use strict';

  // 1) Service worker (offline cache)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function (err) {
        console.warn('[PWA] service worker registration failed:', err);
      });
    });
  }

  // 2) One-time "Add to Home Screen" hint for iOS Safari (not standalone)
  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var standalone = window.navigator.standalone === true ||
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches);
  var hint = document.getElementById('iosInstallHint');
  if (hint && isIOS && !standalone) {
    var dismissed = false;
    try { dismissed = window.sessionStorage.getItem('jmds-hint-dismissed') === '1'; } catch (e) {}
    if (!dismissed) {
      hint.classList.add('show');
      var hideTimer = setTimeout(function () { hint.classList.remove('show'); }, 18000);
      var closeBtn = document.getElementById('iosInstallHintClose');
      if (closeBtn) {
        closeBtn.addEventListener('click', function () {
          hint.classList.remove('show');
          clearTimeout(hideTimer);
          try { window.sessionStorage.setItem('jmds-hint-dismissed', '1'); } catch (e) {}
        });
      }
    }
  }

  // 3) Avoid accidental iOS pinch-zoom gestures while tapping the flask quickly
  document.addEventListener('gesturestart', function (e) { e.preventDefault(); }, { passive: false });
})();
