// Request a demo login (builderown.com/demo/request/).
// 1. Every accepted or queued request is also saved in Netlify Forms (form "demo-request"), so none is lost and Jacob gets an email.
// 2. The request goes to the demo server, which checks it, makes the prospect's own 14-day sandbox company and emails
//    the login. If the demo server can't be reached, the visitor is told we'll email the login within a business day.
(function () {
  'use strict';
  // Settings. TURNSTILE_SITE_KEY is the public site key from Cloudflare Turnstile (safe to publish). Empty = no widget.
  var API = 'https://demo.builderown.com/api/public/demo-requests';
  var TURNSTILE_SITE_KEY = '0x4AAAAAAGv_uh0kdcpIMpXT';

  // The thanks page: a request the demo server couldn't take right away says so.
  var head = document.getElementById('t-head');
  if (head && new URLSearchParams(window.location.search).get('s') === 'queued') {
    head.textContent = 'Got it';
    document.getElementById('t-body').textContent =
      "We have your request. Within one business day we'll email you your demo login or a time to walk through BuilderOwn together. Want to pick a time now? Book a walkthrough below.";
  }

  var form = document.getElementById('demo-form');
  if (!form) return;
  var btn = form.querySelector('button[type="submit"]');
  var msg = document.getElementById('demo-msg');
  var tsBox = document.getElementById('demo-turnstile');
  var tsWidget = null;
  var loadedAt = Date.now();

  // Where the visitor came from (utm tags, landing page, outside referrer) is filled in by site.js from the first page
  // of the visit. No cookies.
  var params = new URLSearchParams(window.location.search);
  if (form.elements.trade && params.get('trade')) {
    var want = params.get('trade');
    Array.prototype.forEach.call(form.elements.trade.options, function (o) { if (o.value === want) o.selected = true; });
  }

  if (TURNSTILE_SITE_KEY && tsBox) {
    window.onBuilderOwnTurnstile = function () {
      tsWidget = window.turnstile.render(tsBox, { sitekey: TURNSTILE_SITE_KEY, action: 'demo-request', theme: 'light' });
    };
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onBuilderOwnTurnstile';
    s.async = true;
    s.defer = true;
    document.head.appendChild(s);
  } else if (tsBox) {
    tsBox.hidden = true;
  }

  var show = function (text) {
    msg.textContent = text;
    msg.hidden = !text;
    if (text) msg.focus();
  };
  var busy = function (on) {
    btn.disabled = on;
    btn.textContent = on ? 'Sending...' : 'Send me a demo login';
  };
  var withTimeout = function (p, ms) {
    return Promise.race([p, new Promise(function (resolve) { setTimeout(resolve, ms); })]);
  };

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    show('');
    if (!form.checkValidity()) {
      form.classList.add('tried');
      show('Please fill in the fields marked in red, and tick the box to agree to the demo terms.');
      form.reportValidity();
      return;
    }
    busy(true);

    var fd = new FormData(form);
    // The honeypot: people never see it. A filled one gets a normal-looking finish and nothing else.
    if (fd.get('company_website')) {
      window.location.href = '/demo/request/thanks/';
      return;
    }
    var token = '';
    if (TURNSTILE_SITE_KEY && window.turnstile && tsWidget !== null) {
      token = window.turnstile.getResponse(tsWidget) || '';
      if (!token) {
        busy(false);
        show('Please finish the quick check above the button, then send again.');
        return;
      }
    }

    // Saved in Netlify Forms only once the request is accepted or queued, so a corrected retry isn't saved twice.
    var saveCopy = function () {
      return fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(fd).toString(),
      }).catch(function () {});
    };

    var payload = {};
    fd.forEach(function (v, k) {
      if (k === 'form-name' || k === 'company_website' || k === 'cf-turnstile-response') return;
      payload[k] = typeof v === 'string' ? v.trim() : v;
    });
    payload.terms = !!form.elements.terms.checked;
    payload.textOk = !!(form.elements.text_ok && form.elements.text_ok.checked);
    payload.turnstileToken = token;
    payload.elapsedMs = Date.now() - loadedAt;

    var finish = function (status) {
      withTimeout(saveCopy(), 4000).then(function () {
        window.location.href = '/demo/request/thanks/' + (status === 'queued' ? '?s=queued' : '');
      });
    };

    // If the demo server doesn't answer in 10 seconds, finish as queued so the request is still saved.
    var ctrl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 10000);
    fetch(API, {
      signal: ctrl ? ctrl.signal : undefined,
      method: 'POST',
      mode: 'cors',
      credentials: 'omit',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (r) {
        clearTimeout(timer);
        // 202 = the demo server saved the request but is holding it (capacity or a check): no login is on its way yet.
        if (r.status === 202) return finish('queued');
        if (r.ok) return finish('sent');
        if (r.status === 429) {
          busy(false);
          if (tsWidget !== null && window.turnstile) window.turnstile.reset(tsWidget);
          show('We got a lot of requests from your connection in a short time. Wait a few minutes and try again, or email jacob@builderown.com.');
          return;
        }
        if (r.status === 400 || r.status === 422) {
          return r.json().then(
            function (j) {
              busy(false);
              if (tsWidget !== null && window.turnstile) window.turnstile.reset(tsWidget);
              show((j && j.message) || 'Something in the form needs a second look. Check each field and send again.');
            },
            function () { busy(false); show('Something in the form needs a second look. Check each field and send again.'); }
          );
        }
        finish('queued');
      })
      .catch(function () { clearTimeout(timer); finish('queued'); });
  });
})();
