/* Quantum Appliance Repair — FAQ Accordion & Category Filter */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var faqItems = document.querySelectorAll('.faq-item');
    var filterButtons = document.querySelectorAll('.faq-filter-btn');

    for (var i = 0; i < faqItems.length; i++) {
      (function (item) {
        var btn = item.querySelector('.faq-question');
        if (!btn) return;

        btn.addEventListener('click', function () {
          var isOpen = item.classList.contains('is-open');
          item.classList.toggle('is-open', !isOpen);
          btn.setAttribute('aria-expanded', !isOpen ? 'true' : 'false');
        });
      })(faqItems[i]);
    }

    for (var j = 0; j < filterButtons.length; j++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var category = btn.getAttribute('data-faq-filter');

          for (var k = 0; k < filterButtons.length; k++) {
            filterButtons[k].classList.remove('is-active');
            filterButtons[k].setAttribute('aria-pressed', 'false');
          }
          btn.classList.add('is-active');
          btn.setAttribute('aria-pressed', 'true');

          for (var m = 0; m < faqItems.length; m++) {
            var itemCat = faqItems[m].getAttribute('data-category');
            if (category === 'all' || itemCat === category) {
              faqItems[m].style.display = '';
            } else {
              faqItems[m].style.display = 'none';
            }
          }
        });
      })(filterButtons[j]);
    }
  });
})();
