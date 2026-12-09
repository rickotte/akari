// Shared by every page: the day/night toggle (remembered in this browser only) and copy buttons.
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');
  var btn = document.getElementById('theme');
  function isDark() { var t = root.getAttribute('data-theme'); return t ? t === 'dark' : mq.matches; }
  function label() { if (btn) btn.setAttribute('aria-label', isDark() ? 'Switch to the day page' : 'Switch to the night page'); }
  label();
  if (mq.addEventListener) mq.addEventListener('change', label);
  if (btn) btn.addEventListener('click', function () {
    var next = isDark() ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('akari-site-theme', next); } catch (e) {}
    label();
  });

  document.querySelectorAll('.copy').forEach(function (b) {
    b.addEventListener('click', function () {
      var code = b.previousElementSibling.textContent;
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(code).then(function () {
        b.textContent = 'Copied';
        setTimeout(function () { b.textContent = 'Copy'; }, 1500);
      }, function () {});
    });
  });

  document.querySelectorAll('[data-open-help]').forEach(function (a) {
    a.addEventListener('click', function () {
      var box = document.querySelector(a.getAttribute('href'));
      if (box) box.open = true;
    });
  });

  // Point "Download" buttons marked data-os at the visitor's system.
  var ua = navigator.userAgent;
  var os = /Android/.test(ua) ? 'android' : /Windows/.test(ua) ? 'windows' : /Linux|X11/.test(ua) ? 'linux' : '';
  document.querySelectorAll('[data-os-label]').forEach(function (el) {
    if (os === 'windows') el.textContent = 'Download for Windows';
    if (os === 'linux') el.textContent = 'Download for Linux';
    if (os === 'android') el.textContent = 'Download for Android';
    // The home page's button turns to the last pages, where Windows comes first; phones go to the Android page.
    var link = el.closest('a');
    if (os === 'android' && link && link.getAttribute('href') === '#get') link.setAttribute('href', 'android.html');
  });
})();
