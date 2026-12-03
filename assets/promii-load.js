/* Promii progressive loader · v1
 * - Defers heavy CDN libs (three ~590KB, gsap, lenis) until after HTML parse
 * - Skips WebGL stack when reduced-motion, Save-Data, or no WebGL
 * - data-mode="full" → three + gsap + ScrollTrigger + lenis + hyperfluid + home-ui-fix
 * - data-mode="ambient" → three + hyperfluid only (verticals)
 * - data-mode="none" → no WebGL (forms/chrome only)
 *
 * Usage:
 *   <script src="/assets/promii-load.js?v=1" defer data-mode="ambient" data-act="droplet" data-accent="#0F9D84" data-opacity="0.18"></script>
 */
(function () {
  var script = document.currentScript;
  var mode = (script && script.getAttribute('data-mode')) || 'ambient';
  var act = (script && script.getAttribute('data-act')) || '';
  var accent = (script && script.getAttribute('data-accent')) || '#0F9D84';
  var opacity = (script && script.getAttribute('data-opacity')) || '';
  var canvasId = (script && script.getAttribute('data-canvas')) || 'promii-webgl-canvas';

  function qs(sel) { return document.querySelector(sel); }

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
      var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      return !!gl;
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
      // already present?
      var found = Array.prototype.some.call(document.scripts, function (s) {
        return s.src && s.src.indexOf(src.split('?')[0]) !== -1;
      });
      if (found) return resolve();
      var s = document.createElement('script');
      s.src = src;
      s.async = false; // preserve order within chain
      s.onload = function () { resolve(); };
      s.onerror = function () { reject(new Error('fail ' + src)); };
      document.head.appendChild(s);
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
        '/assets/promii-hyperfluid-config.js',
        '/assets/promii-hyperfluid-engine.js',
        '/assets/home-ui-fix.js?v=drop1'
      ];
    } else {
      // ambient verticals
      urls = [
        'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js',
        '/assets/promii-hyperfluid-config.js',
        '/assets/promii-hyperfluid-engine.js'
      ];
    }
    chain(urls)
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
