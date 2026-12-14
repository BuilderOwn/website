// The embedded setup form on /onboard/: grows to fit its content (the form posts its height), and if it hasn't
// loaded after 8 seconds (the app server is down or being updated), offers other ways in so no lead is lost.
(function () {
  'use strict';
  var frame = document.getElementById('bo-setup-form');
  if (!frame) return;
  // Pass the visit's campaign tags (saved by site.js on the first page of the visit) to the setup form, so the lead
  // in the CRM shows where it came from.
  try {
    var src = window.builderOwnFirstTouch ? window.builderOwnFirstTouch() : {};
    var url = new URL(frame.getAttribute('src'));
    var added = false;
    ['utm_source', 'utm_campaign'].forEach(function (k) {
      if (src[k] && !url.searchParams.get(k)) { url.searchParams.set(k, src[k]); added = true; }
    });
    if (added) frame.src = url.toString();
  } catch (e) {}
  var heard = false;
  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://app.builderown.com') return;
    var d = e.data;
    if (e.source === frame.contentWindow && d && d.type === 'nm-quote-form-height' && typeof d.height === 'number') {
      heard = true;
      frame.style.height = Math.min(Math.max(d.height, 400), 4000) + 'px';
      var help = document.getElementById('bo-form-fallback');
      if (help) help.hidden = true;
    }
  });
  setTimeout(function () {
    if (heard) return;
    var p = document.createElement('p');
    p.id = 'bo-form-fallback';
    p.className = 'form-msg';
    p.setAttribute('role', 'status');
    p.innerHTML =
      'Form not loading? <a href="/demo/request/">Get a demo login here</a> or email ' +
      '<a href="mailto:jacob@builderown.com">jacob@builderown.com</a> and we’ll set it up with you.';
    frame.parentNode.insertBefore(p, frame.nextSibling);
  }, 8000);
})();
