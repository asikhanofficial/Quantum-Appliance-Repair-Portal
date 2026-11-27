/* Quantum Appliance Repair — Client-Side Form Validation & Summary */
(function () {
  'use strict';

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
  }

  function isValidPhone(phone) {
    var digits = phone.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 15;
  }

  function setFieldError(field, message) {
    var wrapper = field.closest('.form-field');
    var errorEl = wrapper ? wrapper.querySelector('.field-error') : null;
    if (message) {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
    } else {
      field.classList.remove('is-invalid');
      field.setAttribute('aria-invalid', 'false');
      if (errorEl) errorEl.textContent = '';
    }
  }

  function validateForm(form) {
    var fields = form.querySelectorAll('[data-validate]');
    var firstInvalid = null;

    for (var i = 0; i < fields.length; i++) {
      var field = fields[i];
      var rule = field.getAttribute('data-validate');
      var val = field.value.trim();
      var error = '';

      if (field.hasAttribute('required') && !val) {
        error = field.getAttribute('data-error-required') || 'This field is required.';
      } else if (val && rule === 'email' && !isValidEmail(val)) {
        error = 'Please enter a valid email address.';
      } else if (val && rule === 'phone' && !isValidPhone(val)) {
        error = 'Please enter a valid 10-digit phone number.';
      } else if (val && rule === 'zip' && !/^\d{5}(-\d{4})?$/.test(val)) {
        error = 'Please enter a valid 5-digit Los Angeles ZIP code.';
      } else if (val && rule === 'minlen' && val.length < 10) {
        error = 'Please provide at least 10 characters describing the issue.';
      }

      setFieldError(field, error);
      if (error && !firstInvalid) {
        firstInvalid = field;
      }
    }

    return firstInvalid;
  }

  function attachLiveClearing(form) {
    var fields = form.querySelectorAll('[data-validate]');
    for (var i = 0; i < fields.length; i++) {
      fields[i].addEventListener('input', function () {
        if (this.classList.contains('is-invalid')) {
          setFieldError(this, '');
        }
      });
      fields[i].addEventListener('change', function () {
        if (this.classList.contains('is-invalid')) {
          setFieldError(this, '');
        }
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  document.addEventListener('DOMContentLoaded', function () {
    var forms = document.querySelectorAll('[data-validated-form]');
    for (var i = 0; i < forms.length; i++) {
      (function (form) {
        attachLiveClearing(form);
        var noticeEl = document.getElementById(form.getAttribute('data-notice-id'));

        form.addEventListener('submit', function (e) {
          e.preventDefault();
          var firstInvalid = validateForm(form);

          if (firstInvalid) {
            if (noticeEl) {
              noticeEl.className = 'form-notice form-notice--error';
              noticeEl.hidden = false;
              noticeEl.innerHTML = '<h4>Please check the highlighted fields</h4><p>Correct the validation errors above before continuing.</p>';
            }
            firstInvalid.focus();
            return;
          }

          var nameVal = (form.querySelector('[name="full_name"]') || {}).value || 'Customer';
          var phoneVal = (form.querySelector('[name="phone"]') || {}).value || '';
          var applianceVal = (form.querySelector('[name="appliance"]') || {}).value || 'General Inquiry';
          var areaVal = (form.querySelector('[name="neighborhood"]') || {}).value || 'Los Angeles';
          var refCode = 'QAR-' + String(Math.floor(100000 + Math.random() * 900000));

          if (noticeEl) {
            noticeEl.className = 'form-notice form-notice--success';
            noticeEl.hidden = false;
            noticeEl.innerHTML =
              '<h4>Request Validated — Reference ' + escapeHtml(refCode) + '</h4>' +
              '<p>Thank you, <strong>' + escapeHtml(nameVal) + '</strong>. Your request summary for <strong>' +
              escapeHtml(applianceVal) + '</strong> (' + escapeHtml(areaVal) + ', callback ' + escapeHtml(phoneVal) + ') has been validated locally.</p>' +
              '<p><strong>Static Site Notice:</strong> This standalone HTML website does not send form data to a live mail server automatically. To book your technician dispatch immediately, please call <a href="tel:+18336541906" style="text-decoration:underline;font-weight:700;">(833) 654-1906</a> and mention reference <strong>' + escapeHtml(refCode) + '</strong>.</p>';
          }
        });
      })(forms[i]);
    }
  });
})();
