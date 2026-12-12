// Menu on phones, and Copy buttons on code blocks.
(function () {
  var bar = document.querySelector('.sitebar');
  var btn = document.querySelector('.menu-btn');
  if (bar && btn) {
    btn.addEventListener('click', function () {
      var open = bar.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && bar.classList.contains('open')) {
        bar.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
        btn.focus();
      }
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
