(function () {
  var THEME_KEY = 'pixelarto_site_theme';
  var LANG_KEY = 'pixelarto_site_lang';

  function applyTheme(theme) {
    var isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    var btn = document.getElementById('theme-toggle');
    if (btn) {
      btn.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      var sun = btn.querySelector('.icon-sun');
      var moon = btn.querySelector('.icon-moon');
      if (sun) sun.classList.toggle('hidden', !isDark);
      if (moon) moon.classList.toggle('hidden', isDark);
    }
  }

  function applyLang(lang) {
    var resolved = lang === 'en' ? 'en' : 'tr';
    document.documentElement.lang = resolved;
    var tr = document.getElementById('content-tr');
    var en = document.getElementById('content-en');
    if (tr) tr.classList.toggle('hidden', resolved !== 'tr');
    if (en) en.classList.toggle('hidden', resolved !== 'en');

    var btnTr = document.getElementById('btn-tr');
    var btnEn = document.getElementById('btn-en');
    if (btnTr) btnTr.classList.toggle('active', resolved === 'tr');
    if (btnEn) btnEn.classList.toggle('active', resolved === 'en');

    document.querySelectorAll('[data-tr][data-en]').forEach(function (el) {
      el.textContent = resolved === 'en'
        ? el.getAttribute('data-en')
        : el.getAttribute('data-tr');
    });
  }

  window.toggleTheme = function () {
    var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch (_) {}
    applyTheme(next);
  };

  window.setLang = function (lang) {
    try { localStorage.setItem(LANG_KEY, lang); } catch (_) {}
    applyLang(lang);
  };

  // Gündüz (light) her zaman varsayılan olarak gelir; yalnızca kullanıcı
  // daha önce gece modunu seçtiyse localStorage'dan yüklenir.
  var savedTheme = 'light';
  try {
    var storedTheme = localStorage.getItem(THEME_KEY);
    if (storedTheme === 'dark' || storedTheme === 'light') {
      savedTheme = storedTheme;
    }
  } catch (_) {}
  applyTheme(savedTheme);

  var initialLang = 'tr';
  if (window.location.hash === '#en') {
    initialLang = 'en';
  } else if (window.location.hash === '#tr') {
    initialLang = 'tr';
  } else {
    try {
      var storedLang = localStorage.getItem(LANG_KEY);
      if (storedLang === 'en' || storedLang === 'tr') {
        initialLang = storedLang;
      } else if (!navigator.language.toLowerCase().startsWith('tr')) {
        initialLang = 'en';
      }
    } catch (_) {}
  }
  applyLang(initialLang);
})();
