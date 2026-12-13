// Weekly exercise pages: theme toggle, copy buttons, demo reload.
(function () {
  var root = document.documentElement;
  var toggle = document.getElementById('theme-toggle');
  function label() {
    if (!toggle) return;
    var dark = root.getAttribute('data-theme') !== 'light';
    toggle.textContent = dark ? '☀' : '☾';
    toggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  if (toggle) {
    label();
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      label();
    });
  }

  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var code = btn.parentNode.querySelector('code').innerText;
      var done = function () { btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = 'Copy'; }, 1500); };
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, function () { btn.textContent = 'Press Ctrl+C'; });
    });
  });

  document.querySelectorAll('[data-reload]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var frame = document.getElementById(btn.getAttribute('data-reload'));
      if (frame) frame.src = frame.src;
    });
  });

  if (window.hljs) window.hljs.highlightAll();
})();
