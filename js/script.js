(function () {
  'use strict';
  // Active navigation (page + hash)
  function markActive() {
    var file = location.pathname.split('/').pop() || 'index.html';
    var hash = location.hash;
    document.querySelectorAll('.nav-link').forEach(function (a) {
      var u = a.getAttribute('href').replace('./', '').split('#');
      var on = u[0] === file && (u[1] ? ('#' + u[1]) === hash : (u[0] === 'index.html' || !hash));
      if (u[0] === 'about-services.html' && !u[1] && hash === '#services') on = false;
      on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', markActive);
  document.addEventListener('DOMContentLoaded', function () {
    markActive();

    // Lightbox
    var dlg = document.getElementById('lightbox');
    if (dlg && dlg.showModal) {
      var im = document.getElementById('lb-img'), cap = document.getElementById('lb-cap');
      document.querySelectorAll('.gal-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          im.src = b.dataset.full; im.alt = b.dataset.alt; cap.textContent = b.dataset.alt; dlg.showModal();
        });
      });
      document.getElementById('lb-close').addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    }

    // Quote form
    var form = document.getElementById('quote-form');
    if (!form) return;
    var status = document.getElementById('form-status'), btn = document.getElementById('submit-btn');
    var rules = {
      name: function (v) { return v.trim().length >= 2 || 'Please enter your full name.'; },
      email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || 'Please enter a valid email address.'; },
      phone: function (v) { return /^[+\d][\d\s()-]{6,}$/.test(v.trim()) || 'Please enter a valid phone number.'; },
      service: function (v) { return v !== '' || 'Please select a service.'; },
      location: function (v) { return v.trim().length >= 2 || 'Please enter the project location.'; },
      message: function (v) { return v.trim().length >= 10 || 'Please describe your project (at least 10 characters).'; }
    };
    function check(f) {
      var r = rules[f.name](f.value), err = document.getElementById(f.id + '-err');
      var ok = r === true;
      err.textContent = ok ? '' : r;
      ok ? f.removeAttribute('aria-invalid') : f.setAttribute('aria-invalid', 'true');
      return ok;
    }
    var fields = Array.prototype.slice.call(form.querySelectorAll('.fld'));
    fields.forEach(function (f) { f.addEventListener('blur', function () { check(f); }); });
    function say(msg, ok) { status.textContent = msg; status.className = 'text-sm font-semibold ' + (ok ? 'form-ok' : 'form-bad'); }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      var bad = fields.filter(function (f) { return !check(f); });
      if (bad.length) { bad[0].focus(); say('Please correct the highlighted fields.', false); return; }
      var url = form.getAttribute('action');
      if (url.indexOf('YOUR_FORM_ID') !== -1) {
        say('The form is not connected yet: the Formspree endpoint is still a placeholder. Your message has not been sent. Please call or email us instead.', false);
        return;
      }
      btn.disabled = true; var label = btn.textContent; btn.textContent = 'Sending…';
      fetch(url, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (res.ok) { form.reset(); say('Thank you. Your quote request has been received. We will contact you soon.', true); }
          else { say('Your request could not be sent. Please try again or contact us by phone or email.', false); }
        })
        .catch(function () { say('Network error: your request was not sent. Please try again or contact us by phone or email.', false); })
        .finally(function () { btn.disabled = false; btn.textContent = label; });
    });
  });
})();
