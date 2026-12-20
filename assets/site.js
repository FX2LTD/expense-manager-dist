// Language (en/it) and theme (auto/light/dark) switches, remembered on this device.
(function () {
  var root = document.documentElement;
  var lang = localStorage.getItem('em.lang') ||
    ((navigator.language || 'en').toLowerCase().indexOf('it') === 0 ? 'it' : 'en');
  var theme = localStorage.getItem('em.theme') || 'auto';

  function apply() {
    root.setAttribute('data-ui', lang);
    root.setAttribute('lang', lang);
    if (theme === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', theme);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    var t = document.querySelector('[data-cycle-theme]');
    if (t) t.textContent = { auto: lang === 'it' ? 'Tema: auto' : 'Theme: auto',
      light: lang === 'it' ? 'Tema: chiaro' : 'Theme: light', dark: lang === 'it' ? 'Tema: scuro' : 'Theme: dark' }[theme];
  }
  document.addEventListener('click', function (e) {
    var l = e.target.closest('[data-set-lang]');
    if (l) { lang = l.getAttribute('data-set-lang'); localStorage.setItem('em.lang', lang); apply(); }
    if (e.target.closest('[data-cycle-theme]')) {
      theme = { auto: 'light', light: 'dark', dark: 'auto' }[theme];
      localStorage.setItem('em.theme', theme); apply();
    }
  });
  apply();
})();
