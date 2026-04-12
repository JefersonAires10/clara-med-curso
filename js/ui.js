(function () {
  'use strict';

  window.copyPix = function () {
    const keyEl    = document.getElementById('pixKey');
    const feedback = document.getElementById('copyFeedback');

    if (!keyEl) return;

    const text = keyEl.textContent.trim();

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showCopyFeedback(feedback));
    } else {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try {
        document.execCommand('copy');
        showCopyFeedback(feedback);
      } catch (_) { /* silent fail */ }
      document.body.removeChild(ta);
    }
  };

  function showCopyFeedback(el) {
    if (!el) return;
    el.style.display = 'block';
    clearTimeout(el._timeout);
    el._timeout = setTimeout(() => (el.style.display = 'none'), 2500);
  }

  function initFloatBar() {
    const footer  = document.querySelector('footer');
    const floatBar = document.getElementById('floatBar');

    if (!footer || !floatBar) return;

    function onScroll() {
      const footerTop = footer.getBoundingClientRect().top;
      const shouldHide = footerTop < window.innerHeight * 0.85;
      floatBar.style.opacity       = shouldHide ? '0' : '1';
      floatBar.style.pointerEvents = shouldHide ? 'none' : 'auto';
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFloatBar);
  } else {
    initFloatBar();
  }
})();
