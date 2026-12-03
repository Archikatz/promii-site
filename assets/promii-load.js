/* Promii progressive loader · v1.1
 * Defers three/gsap/lenis; skips WebGL on reduced-motion / Save-Data / no GL.
 * data-mode=full|ambient|none
 */
(function () {
  var script = document.currentScript;
  var mode = (script && script.getAttribute('data-mode')) || 'ambient';
  var act = (script && script.getAttribute('data-act')) || '';
  var accent = (script && script.getAttribute('data-accent')) || '#0F9D84';
  var opacity = (script && script.getAttribute('data-opacity')) || '';
  var canvasId = (script && script.getAttribute('data-canvas')) || 'promii-webgl-canvas';

  // Pinned full engine while /assets copy is restored (includes scene code)
  var ENGINE_CDN = 'https://cdn.jsdelivr.net/gh/Archikatz/promii-site@9611b70975cd0492ae3764738f619f905b33d0da/assets/promii-hyperfluid-engine.js';
  var ENGINE_LOCAL = '/assets/promii-hyperfluid-engine.js?v=perf2';

  function shouldLoadWebGL() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    } catch (e) {}
    try {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (c && c.saveData) return false;
      if (c && (c.effectiveType === 'slow-2g' || c.effectiveType === '2g')) return false;
    } catch (e) {}
    try {
      var canvas = document.createElement('canvas');
      return !!(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'));
    } catch (e) {
      return false;
    }
  }

  function hideCanvas() {
    var el = document.getElementById(canvasId);
    if (el) {
      el.style.display = 'none';
      el.setAttribute('aria-hidden', 'true');
    }
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (!src) return resolve();
      var found = Array.prototype.some.call(document.scripts, function (s) {
        return s.src && (s.src === src || s.src.indexOf(src.split('?')[0].replace(/^https?:/, '')) !== -1 || s.src.indexOf(src.split('/').pop()) !== -1);
      });
      if (found && src.indexOf('hyperfluid-engine') === -1) return resolve();
      var s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('fail ' + src)); };
      document.head.appendChild(s);
    });
  }

  function loadEngine() {
    return loadScript(ENGINE_LOCAL).catch(function () {
      return loadScript(ENGINE_CDN);
    }).then(function () {
      // If local was a stub (no setAct real), fall back to CDN
      if (window.PromiiHyperfluid && typeof window.PromiiHyperfluid.setAct === 'function') {
        try {
          var cfg = window.PromiiHyperfluid.getConfig && window.PromiiHyperfluid.getConfig();
          // stub has empty setAct that is still a function — detect via toString length
          var body = Function.prototype.toString.call(window.PromiiHyperfluid.setAct);
          if (body.length < 40) return loadScript(ENGINE_CDN);
        } catch (e) {}
      }
    });
  }

  function chain(urls) {
    return urls.reduce(function (p, url) {
      return p.then(function () { return loadScript(url); });
    }, Promise.resolve());
  }

  function bootHyperfluid() {
    if (!window.PromiiHyperfluid) return;
    var opts = {
      canvasId: canvasId,
      ambient: mode !== 'full',
      act: act || undefined,
      accent: accent || undefined
    };
    if (opacity !== '') opts.canvasOpacity = opacity;
    try {
      window.PromiiHyperfluid.init(opts);
    } catch (e) {
      console.warn('[promii-load] hyperfluid init', e);
      hideCanvas();
    }
  }

  function run() {
    if (mode === 'none') {
      hideCanvas();
      return;
    }
    if (!shouldLoadWebGL()) {
      hideCanvas();
      return;
    }
    var urls = [];
    if (mode === 'full') {
      urls = [
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js',
        'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js',
        'https://unpkg.com/lenis@1.1.13/dist/lenis.min.js',
        '/assets/promii-hyperfluid-config.js'
      ];
    } else {
      urls = [
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        '/assets/promii-hyperfluid-config.js'
      ];
    }
    chain(urls)
      .then(loadEngine)
      .then(function () {
        if (mode === 'full') return loadScript('/assets/home-ui-fix.js?v=drop1');
      })
      .then(bootHyperfluid)
      .catch(function (err) {
        console.warn('[promii-load]', err);
        hideCanvas();
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }
})();
