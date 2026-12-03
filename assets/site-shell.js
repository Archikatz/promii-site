/* Promii chrome · nav, ES/EN, theme, footer — unified across verticals
 * v=chrome6 · 2026-12-03
 */
(function () {
  var SITE = window.PROMII_SITE = {
    nav: [
      { k: 'home', t: { es: 'Inicio', en: 'Home' }, href: '/' },
      { k: 'about', t: { es: 'About', en: 'About' }, href: '/about/' },
      { k: 'servicios', t: { es: 'Servicios', en: 'Services' }, href: '/servicios/' },
      { k: 'cotizador', t: { es: 'Cotizador', en: 'Estimator' }, href: '/cotizador/' },
      { k: 'remodeling', t: { es: 'Remodeling', en: 'Remodeling' }, href: '/remodeling/' },
      { k: 'editorial', t: { es: 'Editorial', en: 'Editorial' }, href: '/editorial/' },
      { k: 'academy', t: { es: 'Academy', en: 'Academy' }, href: '/academy/' },
      { k: 'arcade', t: { es: 'Arcade', en: 'Arcade' }, href: '/games/' },
      { k: 'blog', t: { es: 'Blog', en: 'Blog' }, href: '/blog/' },
      { k: 'bitacora', t: { es: 'Bitácora', en: 'Log' }, href: '/bitacora/' },
      { k: 'contact', t: { es: 'Contacto', en: 'Contact' }, href: '/#contacto' }
    ],
    social: [
      ['LinkedIn', 'https://www.linkedin.com/in/bczuleta/'],
      ['Instagram · Architecture', 'https://www.instagram.com/bz.promii/'],
      ['Instagram · ArchiKatz', 'https://www.instagram.com/archikatz/'],
      ['Behance', 'https://www.behance.net/brianzuleta'],
      ['X', 'https://x.com/Archikatz'],
      ['GitHub', 'https://github.com/Archikatz']
    ],
    ui: {
      menu: { es: 'Menú', en: 'Menu' },
      theme: { es: 'Tema claro/oscuro', en: 'Light/dark theme' },
      explore: { es: 'Explorar', en: 'Explore' },
      learn: { es: 'Aprender', en: 'Learn' },
      social: { es: 'Redes', en: 'Social' },
      map: { es: 'Mapa del sitio', en: 'Site map' },
      tag: { es: 'Arquitectura, BIM e IA · LATAM · Americas · Europa', en: 'Architecture, BIM & AI · LATAM · Americas · Europe' },
      privacy: { es: 'Privacidad y datos', en: 'Privacy & data' },
      cv: { es: 'Solicitar CV', en: 'Request résumé' }
    }
  };

  var mode = (document.currentScript && document.currentScript.getAttribute('data-mode')) || 'full';
  var lang = readLang();
  var nav, foot;

  function readLang() {
    try {
      var q = new URLSearchParams(location.search).get('lang');
      if (q === 'en' || q === 'es') { writeLang(q); return q; }
    } catch (e) {}
    try {
      var a = localStorage.getItem('promii-lang');
      if (a === 'en' || a === 'es') return a;
    } catch (e) {}
    try {
      var b = localStorage.getItem('promii_lang_v3');
      if (b === 'en' || b === 'es') return b;
    } catch (e) {}
    return 'es';
  }
  function writeLang(l) {
    try { localStorage.setItem('promii-lang', l); } catch (e) {}
    try { localStorage.setItem('promii_lang_v3', l); } catch (e) {}
  }
  function theme() {
    try {
      var t = localStorage.getItem('promii-theme');
      if (t === 'light' || t === 'dark') return t;
    } catch (e) {}
    return 'dark';
  }
  function L(o) {
    if (!o) return '';
    if (typeof o === 'string') return o;
    return (lang === 'en' ? (o.en || o.es) : (o.es || o.en)) || '';
  }
  function esc(s) {
    var d = document.createElement('div');
    d.textContent = String(s);
    return d.innerHTML;
  }
  function applyTheme(t) {
    t = t === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    document.documentElement.classList.toggle('theme-light', t === 'light');
    document.documentElement.classList.toggle('theme-dark', t === 'dark');
    if (document.body) {
      document.body.classList.toggle('hf-light', t === 'light');
      document.body.classList.toggle('hf-obsidian', t === 'dark');
      document.body.classList.toggle('theme-light', t === 'light');
      document.body.classList.toggle('theme-dark', t === 'dark');
    }
    try { localStorage.setItem('promii-theme', t); } catch (e) {}
  }
  function applyI18n() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n-es]').forEach(function (el) {
      var txt = lang === 'es' ? el.getAttribute('data-i18n-es') : el.getAttribute('data-i18n-en');
      if (txt !== null) el.textContent = txt;
    });
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      try {
        var map = JSON.parse(el.getAttribute('data-i18n') || '{}');
        if (map[lang]) el.textContent = map[lang];
      } catch (e) {}
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
    });
    document.querySelectorAll('.pm-lang button[data-l]').forEach(function (btn) {
      btn.classList.toggle('on', btn.getAttribute('data-l') === lang);
    });
  }
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'es';
    writeLang(lang);
    applyI18n();
    if (window.PromiiOS && typeof window.PromiiOS.setLang === 'function') {
      try { window.PromiiOS.setLang(lang); } catch (e) {}
    }
    try { window.dispatchEvent(new CustomEvent('promii:lang', { detail: { lang: lang } })); } catch (e) {}
    drawChrome();
  }
  function toggleTheme() {
    applyTheme(theme() === 'light' ? 'dark' : 'light');
    drawChrome();
  }

  var DROP = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11z"/></svg>';
  var LOCK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  var LOGO = '<img class="pm-logo" src="/assets/logo/bz-mark-glass.svg" width="28" height="28" alt="Brian Zuleta" decoding="async">';

  function ensureCss() {
    if (document.getElementById('pm-css')) return;
    var st = document.createElement('style');
    st.id = 'pm-css';
    st.textContent =
      '.pm-bar{position:sticky;top:0;z-index:50;display:flex;align-items:center;gap:8px;padding:8px 12px;padding-top:calc(8px + env(safe-area-inset-top,0px));backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);background:rgba(8,8,12,.82);border-bottom:1px solid rgba(244,244,248,.1);color:#F4F4F8}' +
      'html[data-theme=light] .pm-bar{background:rgba(255,255,255,.9);border-bottom-color:rgba(0,0,0,.08);color:#121218}' +
      '.pm-brand{display:flex;align-items:center;gap:8px;color:inherit;text-decoration:none;font-weight:600;letter-spacing:.2px;font-size:14px;flex-shrink:0;max-width:46vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
      '.pm-logo{width:28px;height:28px;border-radius:8px;object-fit:cover;flex-shrink:0;display:block}' +
      '.pm-nav{display:none}.pm-nav a{color:inherit;opacity:.85;text-decoration:none;font-size:13px;padding:8px 2px}' +
      '.pm-tools{display:flex;align-items:center;gap:6px;margin-left:auto;flex-shrink:0}' +
      '.pm-tools button,.pm-tools a.pm-lock,.pm-tools a.pm-drop,.pm-lang button{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.22);color:inherit;border-radius:999px;width:34px;height:34px;display:grid;place-items:center;cursor:pointer;text-decoration:none;padding:0;backdrop-filter:blur(10px)}' +
      '.pm-tools a.pm-drop{background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.35),rgba(255,255,255,.06));border-color:rgba(255,255,255,.35)}' +
      'html[data-theme=light] .pm-tools button,html[data-theme=light] .pm-tools a.pm-lock,html[data-theme=light] .pm-lang button{background:rgba(0,0,0,.04);border-color:rgba(0,0,0,.1)}' +
      '.pm-lang{display:flex;gap:4px}.pm-lang button.on{border-color:#22E0C8;color:#22E0C8}' +
      '.pm-menu{width:auto!important;padding:0 12px!important;font-size:12px;letter-spacing:.04em}' +
      '.pm-bar.pm-open .pm-nav{display:flex;position:absolute;left:10px;right:10px;top:calc(100% + 6px);flex-direction:column;gap:4px;padding:12px 14px;background:rgba(12,12,18,.96);border:1px solid rgba(255,255,255,.12);border-radius:16px;backdrop-filter:blur(18px);box-shadow:0 20px 40px -16px rgba(0,0,0,.55);z-index:60}' +
      'html[data-theme=light] .pm-bar.pm-open .pm-nav{background:rgba(255,255,255,.97);border-color:rgba(0,0,0,.08)}' +
      '@media(min-width:980px){.pm-nav{display:flex;position:static;margin-left:auto;flex-direction:row;gap:10px;background:none;border:0;padding:0;box-shadow:none}.pm-nav a{font-size:12.5px;padding:0;opacity:.78}.pm-tools{margin-left:10px}.pm-menu{display:none!important}.pm-bar.pm-open .pm-nav{position:static;margin:0;flex-direction:row;background:none;border:0;box-shadow:none;padding:0}}' +
      '.pm-foot{position:relative;z-index:5;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:22px;padding:36px 18px calc(48px + env(safe-area-inset-bottom,0px));max-width:1100px;margin:0 auto;border-top:1px solid rgba(244,244,248,.12);color:inherit;background:transparent}' +
      'html[data-theme=light] .pm-foot{border-top-color:rgba(0,0,0,.08)}' +
      '.pm-foot h4{margin:0 0 8px;font-size:11px;letter-spacing:1.4px;opacity:.55}' +
      '.pm-foot a{display:block;color:inherit;opacity:.8;text-decoration:none;font-size:13px;margin:4px 0}' +
      '.pm-foot a:hover{opacity:1}.pm-foot p,.pm-foot small{opacity:.7;font-size:13px;line-height:1.45}' +
      '.prm-topbar .pm-tools-inline,.os-topbar .pm-tools-inline{display:flex;align-items:center;gap:6px;margin-left:8px;flex-wrap:wrap}' +
      '.prm-topbar .pm-tools-inline button,.prm-topbar .pm-tools-inline a,.os-topbar .pm-tools-inline button,.os-topbar .pm-tools-inline a{background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2);color:inherit;border-radius:999px;width:32px;height:32px;display:grid;place-items:center;cursor:pointer;text-decoration:none;padding:0;font-size:11px}' +
      'html[data-theme=light] .prm-topbar .pm-tools-inline button,html[data-theme=light] .prm-topbar .pm-tools-inline a,html[data-theme=light] .os-topbar .pm-tools-inline button,html[data-theme=light] .os-topbar .pm-tools-inline a{background:rgba(0,0,0,.04);border-color:rgba(0,0,0,.1)}';
    document.head.appendChild(st);
  }

  function footerHtml() {
    return (
      '<div><a class="pm-brand" href="/">' + LOGO + 'Brian Zuleta</a><p>' + esc(L(SITE.ui.tag)) + '</p>' +
      '<small>© ' + new Date().getFullYear() + ' Brian Zuleta · promii.co</small>' +
      '<p style="margin-top:10px"><a href="/privacy/">' + esc(L(SITE.ui.privacy)) + '</a> · <a href="/#contacto">' + esc(L(SITE.ui.cv)) + '</a></p></div>' +
      '<div><h4>' + esc(L(SITE.ui.explore)) + '</h4>' +
      SITE.nav.map(function (n) { return '<a href="' + n.href + '">' + esc(L(n.t)) + '</a>'; }).join('') + '</div>' +
      '<div><h4>' + esc(L(SITE.ui.learn)) + '</h4>' +
      '<a href="/about/">About</a><a href="/blog/">Blog</a><a href="/bitacora/">Bitácora</a><a href="/editorial/">Editorial</a>' +
      '<a href="/academy/">Academy</a><a href="/lab/">Lab</a><a href="/games/">Arcade</a><a href="/servicios/">Servicios</a><a href="/cotizador/">Cotizador</a></div>' +
      '<div><h4>' + esc(L(SITE.ui.social)) + '</h4>' +
      SITE.social.map(function (s) {
        return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + s[0] + '</a>';
      }).join('') + '</div>'
    );
  }

  function ensureFooter() {
    var slot = document.querySelector('[data-promii-footer]');
    if (slot) {
      if (!slot.querySelector('.pm-foot-inner') && !slot.classList.contains('pm-foot')) {
        slot.classList.add('pm-foot');
        slot.style.position = 'relative';
        slot.style.zIndex = '5';
        slot.innerHTML = footerHtml();
      } else if (slot.classList.contains('pm-foot')) {
        slot.innerHTML = footerHtml();
      }
      foot = slot;
      return;
    }
    if (!foot) {
      foot = document.createElement('footer');
      foot.className = 'pm-foot';
      document.body.appendChild(foot);
    }
    foot.innerHTML = footerHtml();
  }

  function toolsInlineHtml() {
    return (
      '<a href="/" title="Home">' + DROP + '</a>' +
      '<button type="button" class="pm-theme" title="' + esc(L(SITE.ui.theme)) + '">' + (theme() === 'light' ? '☾' : '☀') + '</button>' +
      '<div class="pm-lang" role="group" style="display:flex;gap:4px">' +
      '<button type="button" data-l="es" class="' + (lang === 'es' ? 'on' : '') + '" style="width:32px;height:32px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;cursor:pointer">ES</button>' +
      '<button type="button" data-l="en" class="' + (lang === 'en' ? 'on' : '') + '" style="width:32px;height:32px;border-radius:999px;border:1px solid rgba(255,255,255,.2);background:transparent;color:inherit;cursor:pointer">EN</button></div>'
    );
  }

  function wireLangButtons(root) {
    if (!root) return;
    root.querySelectorAll('[data-lang-btn]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === lang);
      if (!btn.getAttribute('data-pm-bound')) {
        btn.setAttribute('data-pm-bound', '1');
        btn.addEventListener('click', function () {
          setLang(btn.getAttribute('data-lang-btn'));
        });
      }
    });
  }

  function enrichExistingTopbar(top) {
    var inner = top.querySelector('.prm-topbar-inner, .os-topbar-inner') || top;
    var navEl = inner.querySelector('.prm-nav-links, .os-nav');
    if (navEl && navEl.children.length < 6) {
      var extra = [
        ['/', 'Inicio'],
        ['/editorial/', 'Editorial'],
        ['/games/', 'Arcade'],
        ['/academy/', 'Academy'],
        ['/#contacto', 'Contacto']
      ];
      extra.forEach(function (pair) {
        var exists = false;
        navEl.querySelectorAll('a').forEach(function (a) {
          if (a.getAttribute('href') === pair[0]) exists = true;
        });
        if (!exists) {
          var a = document.createElement('a');
          a.href = pair[0];
          a.textContent = pair[1];
          navEl.appendChild(a);
        }
      });
    }
    var tools = inner.querySelector('.prm-toggles, .os-tools') || inner;
    if (!inner.querySelector('.pm-tools-inline')) {
      var box = document.createElement('div');
      box.className = 'pm-tools-inline';
      box.innerHTML = toolsInlineHtml();
      tools.appendChild(box);
    }
    wireLangButtons(inner);
  }

  function ensureHeader() {
    if (document.body && document.body.getAttribute('data-no-shell') === '1') return;
    if (document.querySelector('.hf-header')) return;
    var path = (location.pathname || '/');
    if (path.indexOf('/games') === 0) return;

    // Native vertical bars — enrich only, never inject second header
    var native = document.querySelector('.prm-topbar, .os-topbar');
    if (native) {
      enrichExistingTopbar(native);
      return;
    }

    if (!nav) {
      nav = document.createElement('header');
      nav.className = 'pm-bar';
      document.body.insertBefore(nav, document.body.firstChild);
    }
    var links = SITE.nav.map(function (n) {
      return '<a href="' + n.href + '">' + esc(L(n.t)) + '</a>';
    }).join('');
    nav.innerHTML =
      '<a class="pm-brand" href="/">' + LOGO + 'Brian Zuleta</a><nav class="pm-nav">' + links + '</nav>' +
      '<div class="pm-tools">' +
      '<a class="pm-drop" href="/home/" title="Home · Promii" aria-label="Home">' + DROP + '</a>' +
      '<a class="pm-lock" href="/privacy/" title="Privacy" aria-label="Privacy">' + LOCK + '</a>' +
      '<div class="pm-lang" role="group">' +
      '<button type="button" data-l="es" class="' + (lang === 'es' ? 'on' : '') + '">ES</button>' +
      '<button type="button" data-l="en" class="' + (lang === 'en' ? 'on' : '') + '">EN</button></div>' +
      '<button type="button" class="pm-theme" title="' + esc(L(SITE.ui.theme)) + '">' + (theme() === 'light' ? '☾' : '☀') + '</button>' +
      '<button type="button" class="pm-menu">' + esc(L(SITE.ui.menu)) + '</button></div>';
  }

  function drawChrome() {
    if (mode === 'data') return;
    if (!document.body) return;
    ensureCss();
    ensureHeader();
    if (mode !== 'nav') ensureFooter();
    applyI18n();
  }

  function boot() {
    applyTheme(theme());
    applyI18n();
    drawChrome();
  }

  if (document.body) boot();
  else document.addEventListener('DOMContentLoaded', boot);

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var langBtn = t.closest('[data-lang-btn]');
    if (langBtn && langBtn.getAttribute('data-lang-btn')) {
      setLang(langBtn.getAttribute('data-lang-btn'));
      return;
    }
    var lb = t.closest('.pm-lang button, button[data-l]');
    if (lb && lb.getAttribute('data-l')) {
      setLang(lb.getAttribute('data-l'));
      return;
    }
    if (t.closest('.pm-theme')) {
      toggleTheme();
      return;
    }
    if (nav && t.closest('.pm-menu')) {
      e.stopPropagation();
      nav.classList.toggle('pm-open');
      return;
    }
    if (nav && !nav.contains(t)) nav.classList.remove('pm-open');
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav) nav.classList.remove('pm-open');
  });

  window.PROMII_SET_LANG = setLang;
  window.PROMII_SET_THEME = applyTheme;
  window.PROMII_DRAW_CHROME = drawChrome;

  (function loadExtras() {
    function add(src, id) {
      if (document.getElementById(id)) return;
      var s = document.createElement('script');
      s.id = id;
      s.src = src;
      s.defer = true;
      document.head.appendChild(s);
    }
    if (!document.getElementById('home-ui-fix-css')) {
      var l = document.createElement('link');
      l.id = 'home-ui-fix-css';
      l.rel = 'stylesheet';
      l.href = '/assets/home-ui-fix.css?v=chrome4';
      document.head.appendChild(l);
    }
    add('/assets/engagement.js?v=1', 'pm-engagement');
  })();
})();
