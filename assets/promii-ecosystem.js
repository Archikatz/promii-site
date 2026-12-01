/* PROMII ECOSYSTEM CORE ENGINE v3.6 — chrome + i18n sync */
(() => {
  const STORAGE_LANG = 'promii_lang_v3';
  const STORAGE_CURR = 'promii_curr_v3';
  const GLOBAL_NODES = [
    { id: 'bogota', nameES: 'Bogotá · Studio HQ', nameEN: 'Bogotá · Studio HQ', tz: 'GMT-5', roleES: 'Dirección creativa, BIM/IA', roleEN: 'Creative direction, BIM/AI', x: 282, y: 248, hub: true, color: '#0F9D84' },
    { id: 'denver', nameES: 'Denver / Americas', nameEN: 'Denver / Americas', tz: 'GMT-7', roleES: 'Ejecución residencial', roleEN: 'On-site residential', x: 195, y: 148, hub: true, color: '#E0533C' },
    { id: 'newyork', nameES: 'New York · NYC DOB', nameEN: 'New York · NYC DOB', tz: 'GMT-5', roleES: 'Documentación AEC', roleEN: 'AEC documentation', x: 274, y: 140, hub: false, color: '#0F9D84' },
    { id: 'florida', nameES: 'Miami & Florida', nameEN: 'Miami & Florida', tz: 'GMT-5', roleES: 'FBC / B2B', roleEN: 'FBC / B2B', x: 262, y: 178, hub: false, color: '#2563EB' },
    { id: 'mexico', nameES: 'Ciudad de México', nameEN: 'Mexico City', tz: 'GMT-6', roleES: 'Growth LATAM', roleEN: 'LATAM Growth', x: 214, y: 196, hub: false, color: '#C88A1E' },
    { id: 'madrid', nameES: 'Madrid', nameEN: 'Madrid', tz: 'GMT+1', roleES: 'Europa', roleEN: 'Europe', x: 472, y: 146, hub: false, color: '#0F9D84' },
    { id: 'london', nameES: 'Londres', nameEN: 'London', tz: 'GMT+0', roleES: 'Sistemas IA', roleEN: 'AI systems', x: 468, y: 118, hub: false, color: '#2563EB' }
  ];
  const state = {
    lang: (function () {
      try {
        return localStorage.getItem(STORAGE_LANG) || localStorage.getItem('promii-lang') || 'es';
      } catch (e) { return 'es'; }
    })(),
    curr: localStorage.getItem(STORAGE_CURR) || 'USD',
    fxCopPerUsd: 4200
  };
  const listeners = new Set();
  function notify() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll('[data-i18n-es]').forEach(el => {
      const txt = state.lang === 'es' ? el.getAttribute('data-i18n-es') : el.getAttribute('data-i18n-en');
      if (txt !== null) el.textContent = txt;
    });
    document.querySelectorAll('[data-usd]').forEach(el => {
      const usdVal = Number(el.getAttribute('data-usd') || 0);
      const copVal = el.getAttribute('data-cop') ? Number(el.getAttribute('data-cop')) : Math.round((usdVal * state.fxCopPerUsd) / 10000) * 10000;
      el.textContent = formatMoney(usdVal, copVal);
    });
    document.querySelectorAll('[data-lang-btn]').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-lang-btn') === state.lang));
    document.querySelectorAll('[data-curr-btn]').forEach(btn => btn.classList.toggle('active', btn.getAttribute('data-curr-btn') === state.curr));
    listeners.forEach(fn => fn({ ...state }));
  }
  function formatMoney(usdAmount, explicitCopAmount) {
    if (state.curr === 'USD') return 'US$' + Number(usdAmount).toLocaleString('en-US', { maximumFractionDigits: 0 });
    const cop = explicitCopAmount !== undefined ? explicitCopAmount : Math.round((Number(usdAmount) * state.fxCopPerUsd) / 10000) * 10000;
    return '$' + Number(cop).toLocaleString('es-CO', { maximumFractionDigits: 0 }) + ' COP';
  }
  function setLang(lang) {
    state.lang = lang === 'en' ? 'en' : 'es';
    try {
      localStorage.setItem(STORAGE_LANG, state.lang);
      localStorage.setItem('promii-lang', state.lang);
    } catch (e) {}
    notify();
    if (window.PROMII_SET_LANG && window.PROMII_SET_LANG !== setLang) {
      try { /* avoid recursion if shell already called us */ } catch (e) {}
    }
  }
  function setCurr(curr) { state.curr = curr === 'COP' ? 'COP' : 'USD'; localStorage.setItem(STORAGE_CURR, state.curr); notify(); }
  function makeTicket(prefix = 'PRM') {
    const now = new Date(); return prefix + '-' + now.getFullYear() + '-' + String(Math.floor(100 + Math.random() * 900));
  }
  function openWhatsApp(messageText, phone = '573160570258') {
    window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(messageText), '_blank', 'noopener');
  }
  function openMail(subject, bodyText, email = 'hi@promii.co') {
    window.location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(bodyText);
  }
  function ensureAsset(tag, attrs, id) {
    if (id && document.getElementById(id)) return;
    const el = document.createElement(tag);
    if (id) el.id = id;
    Object.keys(attrs || {}).forEach((k) => el.setAttribute(k, attrs[k]));
    document.head.appendChild(el);
  }
  function killDualDock() {
    const dock = document.getElementById('prmDropletsDock');
    if (dock && dock.parentNode) dock.parentNode.removeChild(dock);
    document.querySelectorAll('.prm-droplets-dock').forEach((n) => n.remove());
  }
  function mountFooter(container) {
    /* site-shell fills [data-promii-footer]; do not wipe */
    if (window.PROMII_DRAW_CHROME) {
      try { window.PROMII_DRAW_CHROME(); } catch (e) {}
    }
  }
  function mountDroplets() {
    killDualDock();
  }
  function ensureSiteChrome() {
    ensureAsset('link', { rel: 'stylesheet', href: '/assets/promii-palette-lock.css?v=neon3' }, 'promii-palette-lock');
    if (!document.getElementById('promii-site-shell')) {
      const s = document.createElement('script');
      s.id = 'promii-site-shell';
      s.src = '/assets/site-shell.js?v=chrome5';
      s.setAttribute('data-mode', 'full');
      document.head.appendChild(s);
    }
    if (!document.getElementById('home-ui-fix-css')) {
      const l = document.createElement('link');
      l.id = 'home-ui-fix-css';
      l.rel = 'stylesheet';
      l.href = '/assets/home-ui-fix.css?v=chrome4';
      document.head.appendChild(l);
    }
  }
  function initShell(options) {
    ensureSiteChrome();
    killDualDock();
    document.querySelectorAll('[data-lang-btn]').forEach(btn => {
      if (btn.getAttribute('data-eco-bound')) return;
      btn.setAttribute('data-eco-bound', '1');
      btn.addEventListener('click', () => {
        setLang(btn.getAttribute('data-lang-btn'));
        if (typeof window.PROMII_SET_LANG === 'function') {
          try { window.PROMII_SET_LANG(state.lang); } catch (e) {}
        }
      });
    });
    document.querySelectorAll('[data-curr-btn]').forEach(btn => {
      if (btn.getAttribute('data-eco-bound')) return;
      btn.setAttribute('data-eco-bound', '1');
      btn.addEventListener('click', () => setCurr(btn.getAttribute('data-curr-btn')));
    });
    mountFooter(document.querySelector('[data-promii-footer]'));
    mountDroplets();
    notify();
    setTimeout(function () {
      if (window.PROMII_DRAW_CHROME) try { window.PROMII_DRAW_CHROME(); } catch (e) {}
      killDualDock();
    }, 120);
    setTimeout(killDualDock, 800);
  }
  window.PromiiOS = {
    getState: () => ({ ...state }),
    setLang,
    setCurr,
    formatMoney,
    makeTicket,
    openWhatsApp,
    openMail,
    onChange: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
    initShell,
    GLOBAL_NODES
  };
})();
