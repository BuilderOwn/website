// Menu on phones, and Copy buttons on code blocks.
(function () {
  var bar = document.querySelector('.sitebar');
  var btn = document.querySelector('.menu-btn');
  if (bar && btn) {
    var nav = document.getElementById(btn.getAttribute('aria-controls'));
    var links = function () { return nav ? Array.prototype.slice.call(nav.querySelectorAll('a')) : []; };
    var close = function (focusBtn) {
      bar.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      if (focusBtn) btn.focus();
    };
    btn.addEventListener('click', function () {
      var open = bar.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      // The links come before the button in the page, so move focus into the open menu.
      if (open && links()[0]) links()[0].focus();
    });
    document.addEventListener('keydown', function (e) {
      if (!bar.classList.contains('open')) return;
      if (e.key === 'Escape') { close(true); return; }
      if (e.key !== 'Tab') return;
      var l = links();
      if (!l.length) return;
      // Keep Tab inside the open menu: last link goes back to the button, the button goes to the first link.
      if (!e.shiftKey && document.activeElement === l[l.length - 1]) { e.preventDefault(); btn.focus(); }
      else if (!e.shiftKey && document.activeElement === btn) { e.preventDefault(); l[0].focus(); }
      else if (e.shiftKey && document.activeElement === l[0]) { e.preventDefault(); btn.focus(); }
      else if (e.shiftKey && document.activeElement === btn) { e.preventDefault(); l[l.length - 1].focus(); }
    });
    document.addEventListener('click', function (e) {
      if (bar.classList.contains('open') && !bar.contains(e.target)) close(false);
    });
  }
  document.querySelectorAll('.code').forEach(function (box) {
    var pre = box.querySelector('pre');
    if (!pre) return;
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = 'Copy';
    b.setAttribute('aria-label', 'Copy this command');
    b.addEventListener('click', function () {
      var text = Array.prototype.map
        .call(pre.childNodes, function (n) {
          return n.nodeType === 1 && n.classList.contains('c') ? '' : n.textContent;
        })
        .join('')
        .replace(/\n{2,}/g, '\n')
        .trim();
      var done = function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { b.textContent = 'Select and copy'; });
      } else {
        b.textContent = 'Select and copy';
      }
    });
    box.appendChild(b);
  });
})();
// Contact form: ?want=setup ticks "Set it up for me".
(function () {
  try {
    if (new URLSearchParams(location.search).get('want') !== 'setup') return;
    var box = document.querySelector('input[name="interest"][value="Set it up for me"]');
    if (box) box.checked = true;
  } catch (e) {}
})();
// Where a visitor came from, for the lead source on every form. No cookies: the first page of a visit saves its
// campaign tags (utm_*), the page it landed on and an outside referring site (host only) in sessionStorage. Each form
// with matching hidden fields (utm_source, utm_medium, utm_campaign, utm_term, utm_content, landing, referrer) gets them.
(function () {
  'use strict';
  var KEY = 'bo_first_touch';
  var UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'];
  var clip = function (v, n) { return String(v || '').slice(0, n); };
  var here = {};
  try {
    var q = new URLSearchParams(window.location.search);
    UTM.forEach(function (k) { if (q.get(k)) here[k] = clip(q.get(k), 100); });
  } catch (e) {}
  var outside = '';
  try {
    if (document.referrer) {
      var host = new URL(document.referrer).hostname;
      if (host && host !== window.location.hostname && !/(^|\.)builderown\.com$/i.test(host)) outside = clip(host, 120);
    }
  } catch (e) {}
  var first = null;
  try { first = JSON.parse(window.sessionStorage.getItem(KEY) || 'null'); } catch (e) {}
  if (!first) {
    first = { landing: clip(window.location.pathname, 200), referrer: outside };
    UTM.forEach(function (k) { if (here[k]) first[k] = here[k]; });
    try { window.sessionStorage.setItem(KEY, JSON.stringify(first)); } catch (e) {}
  }
  window.builderOwnFirstTouch = function () {
    var out = {};
    UTM.concat(['landing', 'referrer']).forEach(function (k) { out[k] = first[k] || here[k] || ''; });
    if (!out.referrer) out.referrer = outside;
    return out;
  };
  var src = window.builderOwnFirstTouch();
  Array.prototype.forEach.call(document.forms, function (form) {
    Object.keys(src).forEach(function (k) {
      var el = form.elements[k];
      if (el && el.type === 'hidden' && !el.value && src[k]) el.value = src[k];
    });
  });
})();
