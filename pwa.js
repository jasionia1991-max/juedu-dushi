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

  // 4) More reliable saves on iOS: the original game auto-saves every 60s only.
  //    Also save when the app goes to background / is closed, and every 20s.
  function safeSave() {
    try {
      if (typeof window.savegame === 'function') { window.savegame(9); }
    } catch (e) {}
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') safeSave();
  });
  window.addEventListener('pagehide', safeSave);
  window.addEventListener('blur', safeSave);
  window.setInterval(safeSave, 20000);
})();
