/* StoryGlow website: optional scroll reveal.
   Content is fully visible without this script. It only runs when the
   visitor has not asked for reduced motion. */
(function () {
  'use strict';

  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -40px 0px', threshold: 0.1 });

  // Only hide items that start below the fold, so nothing on screen flickers.
  var fold = window.innerHeight;
  items.forEach(function (el) {
    if (el.getBoundingClientRect().top < fold) {
      el.classList.add('is-visible');
    }
    observer.observe(el);
  });
  document.documentElement.classList.add('js');
})();
