/* Quantum Appliance Repair — Core Page Behaviors */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Back to top button
    var backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      var toggleBackToTop = function () {
        if (window.scrollY > 360) {
          backToTopBtn.classList.add('is-visible');
        } else {
          backToTopBtn.classList.remove('is-visible');
        }
      };

      window.addEventListener('scroll', toggleBackToTop, { passive: true });
      toggleBackToTop();

      backToTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Dynamic footer year
    var yearEls = document.querySelectorAll('[data-current-year]');
    var currentYear = String(new Date().getFullYear());
    for (var i = 0; i < yearEls.length; i++) {
      yearEls[i].textContent = currentYear;
    }

    // Graceful image fallback (prevents broken image icon)
    var images = document.querySelectorAll('img');
    for (var j = 0; j < images.length; j++) {
      images[j].addEventListener('error', function () {
        this.style.display = 'none';
      });
    }
  });
})();
