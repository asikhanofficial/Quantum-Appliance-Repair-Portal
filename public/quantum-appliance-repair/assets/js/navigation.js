/* Quantum Appliance Repair — Navigation, Mega Dropdowns & Mobile Drawer */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    var navItems = document.querySelectorAll('.nav-item[data-dropdown]');
    var mobileToggle = document.getElementById('mobile-menu-toggle');
    var mobileDrawer = document.getElementById('mobile-drawer');
    var mobileAccordions = document.querySelectorAll('[data-mobile-accordion]');

    function closeAllDropdowns(exceptItem) {
      for (var i = 0; i < navItems.length; i++) {
        var item = navItems[i];
        if (item !== exceptItem) {
          item.classList.remove('is-open');
          var trigger = item.querySelector('.nav-dropdown-trigger');
          if (trigger) {
            trigger.setAttribute('aria-expanded', 'false');
          }
        }
      }
    }

    // Desktop dropdown triggers (click + hover)
    for (var i = 0; i < navItems.length; i++) {
      (function (item) {
        var trigger = item.querySelector('.nav-dropdown-trigger');
        if (!trigger) return;

        trigger.addEventListener('click', function (e) {
          e.preventDefault();
          var isOpen = item.classList.contains('is-open');
          closeAllDropdowns(item);
          if (isOpen) {
            item.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
          } else {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });

        item.addEventListener('mouseenter', function () {
          if (window.innerWidth > 920) {
            closeAllDropdowns(item);
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });

        item.addEventListener('mouseleave', function () {
          if (window.innerWidth > 920) {
            item.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
          }
        });
      })(navItems[i]);
    }

    // Close dropdowns on outside click
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.nav-item[data-dropdown]')) {
        closeAllDropdowns(null);
      }
    });

    // Close dropdowns or mobile drawer on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllDropdowns(null);
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
          mobileDrawer.classList.remove('is-open');
          document.body.style.overflow = '';
          if (mobileToggle) {
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.focus();
          }
        }
      }
    });

    // Mobile drawer toggle
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', function () {
        var isOpen = mobileDrawer.classList.toggle('is-open');
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        document.body.style.overflow = isOpen ? 'hidden' : '';
      });
    }

    // Mobile drawer sub-accordions
    for (var j = 0; j < mobileAccordions.length; j++) {
      (function (btn) {
        btn.addEventListener('click', function () {
          var targetId = btn.getAttribute('data-mobile-accordion');
          var submenu = document.getElementById(targetId);
          if (!submenu) return;
          var expanded = submenu.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        });
      })(mobileAccordions[j]);
    }

    // Highlight active navigation link based on current file path
    var path = window.location.pathname.replace(/\\/g, '/').toLowerCase();
    var fileName = path.split('/').pop() || 'index.html';
    var isServicesSub = path.indexOf('/services/') !== -1;
    var isAreasSub = path.indexOf('/service-areas/') !== -1;

    var allNavLinks = document.querySelectorAll('.primary-nav a, .dropdown-panel a, .sidebar-links a');
    for (var k = 0; k < allNavLinks.length; k++) {
      var link = allNavLinks[k];
      var href = (link.getAttribute('href') || '').toLowerCase();
      var hrefFile = href.split('/').pop();
      if (hrefFile && hrefFile === fileName) {
        if ((isServicesSub && href.indexOf('service-areas') === -1) ||
            (isAreasSub && href.indexOf('services/') === -1) ||
            (!isServicesSub && !isAreasSub && href.indexOf('/') === -1)) {
          link.classList.add('is-active');
        }
      }
    }

    if (isServicesSub || fileName === 'services.html') {
      var svcTrigger = document.querySelector('.nav-item[data-dropdown="services"] .nav-dropdown-trigger');
      if (svcTrigger) svcTrigger.classList.add('is-active');
    }

    if (isAreasSub || fileName === 'service-areas.html') {
      var areaTrigger = document.querySelector('.nav-item[data-dropdown="areas"] .nav-dropdown-trigger');
      if (areaTrigger) areaTrigger.classList.add('is-active');
    }
  });
})();
