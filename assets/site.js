// Language (en/it), colours (navy/coral/standard) and theme (auto/light/dark) switches, remembered on this device.
(function () {
  var root = document.documentElement;
  // Storage can be refused (private windows, embedded previews): then choices last for this page only.
  var store = { get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
  var lang = store.get('em.lang') ||
    ((navigator.language || 'en').toLowerCase().indexOf('it') === 0 ? 'it' : 'en');
  var theme = store.get('em.theme') || 'auto';
  var PALETTES = ['navy', 'coral', 'standard'];
  var palette = store.get('em.palette');
  if (PALETTES.indexOf(palette) < 0) palette = 'navy';
  var NAMES = { en: { navy: 'navy', coral: 'coral', standard: 'standard' }, it: { navy: 'blu', coral: 'corallo', standard: 'standard' } };
  var BAR = { navy: '#123E61', coral: '#E5583A', standard: '#2F4858' };

  function apply() {
    root.setAttribute('data-ui', lang);
    root.setAttribute('lang', lang);
    if (theme === 'auto') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', theme);
    if (palette === 'navy') root.removeAttribute('data-palette'); else root.setAttribute('data-palette', palette);
    document.querySelectorAll('img[src^="assets/icon"]').forEach(function (i) { if (/\.svg$/.test(i.getAttribute('src'))) i.setAttribute('src', 'assets/icon-' + palette + '.svg'); });
    var fav = document.querySelector('link[rel="icon"]'); if (fav) fav.setAttribute('href', 'assets/icon-' + palette + '.svg');
    var tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.setAttribute('content', BAR[palette]);
    document.querySelectorAll('[data-set-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === lang));
    });
    var p = document.querySelector('[data-cycle-palette]');
    if (p) p.textContent = (lang === 'it' ? 'Colori: ' : 'Colours: ') + NAMES[lang][palette];
    var t = document.querySelector('[data-cycle-theme]');
    if (t) t.textContent = { auto: lang === 'it' ? 'Tema: auto' : 'Theme: auto',
      light: lang === 'it' ? 'Tema: chiaro' : 'Theme: light', dark: lang === 'it' ? 'Tema: scuro' : 'Theme: dark' }[theme];
  }
  document.addEventListener('click', function (e) {
    var l = e.target.closest('[data-set-lang]');
    if (l) { lang = l.getAttribute('data-set-lang'); store.set('em.lang', lang); apply(); }
    if (e.target.closest('[data-cycle-palette]')) {
      palette = PALETTES[(PALETTES.indexOf(palette) + 1) % PALETTES.length];
      store.set('em.palette', palette); apply();
    }
    if (e.target.closest('[data-cycle-theme]')) {
      theme = { auto: 'light', light: 'dark', dark: 'auto' }[theme];
      store.set('em.theme', theme); apply();
    }
  });
  apply();
})();
