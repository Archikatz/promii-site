/* Promii progressive loader · v1.5 — engine glass9 / lupa v4.5 */
(function () {
  var script = document.currentScript;
  var mode = (script && script.getAttribute('data-mode')) || 'ambient';
  var stageControls = Boolean(script && script.hasAttribute('data-stage-controls'));
  var followPageTheme = Boolean(script && script.hasAttribute('data-follow-page-theme'));
  var act = (script && script.getAttribute('data-act')) || '';
  var accent = (script && script.getAttribute('data-accent')) || '#0F9D84';
  var opacity = (script && script.getAttribute('data-opacity')) || '';
  var canvasId = (script && script.getAttribute('data-canvas')) || 'promii-webgl-canvas';
  var eager = !!(script && script.getAttribute('data-eager'));
  var delayMs = parseInt((script && script.getAttribute('data-delay')) || '0', 10) || 0;
  var ENGINE_CDN = 'https://cdn.jsdelivr.net/gh/Archikatz/promii-site@803d4a9f9bf8159bbc36c7aad8a5fd40b4e6cbc1/assets/promii-hyperfluid-engine.js';
  var ENGINE_LOCAL = '/assets/promii-hyperfluid-engine.js?v=glass9';
  var ENGINE_STAGE_LOCAL = '/assets/promii-hyperfluid-engine.js?v=stage1';
  var ENGINE_THEME_LOCAL = '/assets/promii-hyperfluid-engine.js?v=glass9-theme1';
  var THREE = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  var GSAP = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
  var ST = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';
  var CONFIG = '/assets/promii-hyperfluid-config.js';
  var HOME_FIX = '/assets/home-ui-fix.js?v=drop1';
  var started = false;
  function shouldLoadWebGL() {
    try { if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false; } catch (e) {}
    try {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (c) {
        if (c.saveData) return false;
        if (c.effectiveType === 'slow-2g' || c.effectiveType === '2g') return false;
        if (!eager && mode === 'full' && c.effectiveType === '3g') return false;
      }
    } catch (e) {}
    try {
      var canvas = document.createElement('canvas');
      return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch (e) { return false; }
  }
  function hideCanvas() {
    var el = document.getElementById(canvasId);
    if (el) { el.style.display = 'none'; el.setAttribute('aria-hidden', 'true'); }
  }
  function softHideCanvas() {
    var el = document.getElementById(canvasId);
    if (el && !el.style.opacity) { el.style.opacity = '0'; el.style.transition = 'opacity .6s ease'; }
  }
  function revealCanvas() {
    var el = document.getElementById(canvasId);
    if (!el) return;
    el.style.display = '';
    requestAnimationFrame(function () {
      el.style.opacity = opacity !== '' ? opacity : (el.style.opacity === '0' ? '1' : el.style.opacity || '1');
    });
  }
  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (!src) return resolve();
      var leaf = src.split('?')[0].split('/').pop();
      var found = Array.prototype.some.call(document.scripts, function (s) {
        return s.src && (s.src.indexOf(leaf) !== -1);
      });
      if (found && leaf.indexOf('hyperfluid-engine') === -1) return resolve();
      var s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('fail ' + src)); };
      document.head.appendChild(s);
    });
  }
  function loadEngine() {
    var url = stageControls ? ENGINE_STAGE_LOCAL : followPageTheme ? ENGINE_THEME_LOCAL : ENGINE_LOCAL;
    return loadScript(url).catch(function () { return loadScript(ENGINE_CDN); });
  }
  function chain(urls) {
    return urls.reduce(function (p, url) { return p.then(function () { return loadScript(url); }); }, Promise.resolve());
  }
  function bootHyperfluid() {
    if (!window.PromiiHyperfluid) return;
    var opts = { canvasId: canvasId, ambient: mode !== 'full', act: act || undefined, accent: accent || undefined };
    if (followPageTheme) opts.followPageTheme = true;
    if (opacity !== '') opts.canvasOpacity = opacity;
    try {
      window.PromiiHyperfluid.init(opts);
      revealCanvas();
      if (stageControls) window.dispatchEvent(new Event('promii:hyperfluid-ready'));
    }
    catch (e) { console.warn('[promii-load]', e); hideCanvas(); }
  }
  function run() {
    if (started) return; started = true;
    if (mode === 'none') { hideCanvas(); return; }
    if (!shouldLoadWebGL()) { hideCanvas(); return; }
    softHideCanvas();
    var urls = mode === 'full' ? [THREE, GSAP, ST, CONFIG] : [THREE, CONFIG];
    chain(urls).then(loadEngine).then(function () { if (mode === 'full') return loadScript(HOME_FIX); }).then(bootHyperfluid)
      .catch(function (err) { console.warn('[promii-load]', err); hideCanvas(); });
  }
  function whenIdle(fn, timeout) {
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(fn, { timeout: timeout || 2000 });
    else setTimeout(fn, Math.min(timeout || 2000, 200));
  }
  function afterFirstPaint(fn) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (delayMs > 0) setTimeout(function () { whenIdle(fn, 600); }, delayMs);
        else whenIdle(fn, 600);
      });
    });
  }
  function schedule() {
    if (eager) { run(); return; }
    if (document.visibilityState === 'hidden') {
      document.addEventListener('visibilitychange', function onVis() {
        if (document.visibilityState === 'visible') {
          document.removeEventListener('visibilitychange', onVis);
          afterFirstPaint(run);
        }
      });
      return;
    }
    afterFirstPaint(run);
  }
  if (eager) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule);
    else schedule();
  } else if (document.readyState === 'complete') schedule();
  else window.addEventListener('load', schedule);
})();
