(function () {
  'use strict';

  const OBSERVER_OPTIONS = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  };

  function initFadeIns() {
    const targets = document.querySelectorAll('.fade-in');

    if (!targets.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, OBSERVER_OPTIONS);

    targets.forEach((el) => observer.observe(el));
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFadeIns);
  } else {
    initFadeIns();
  }
})();
