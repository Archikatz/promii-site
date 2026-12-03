/* Promii progressive loader · v1.2
 * WebGL only after first paint + idle. Skips reduced-motion / Save-Data / no GL / hidden tab.
 * data-mode=full|ambient|none  data-eager=1  data-delay=ms  data-act  data-accent  data-opacity  data-canvas
 */
(function () {
  var script = document.currentScript;
  var mode = (script && script.getAttribute('data-mode')) || 'ambient';
  var act = (script && script.getAttribute('data-act')) || '';
  var accent = (script && script.getAttribute('data-accent')) || '#0F9D84';
  var opacity = (script && script.getAttribute('data-opacity')) || '';
  var canvasId = (script && script.getAttribute('data-canvas')) || 'promii-webgl-canvas';
  var eager = !!(script && script.getAttribute('data-eager'));
  var delayMs = parseInt((script && script.getAttribute('data-delay')) || '0', 10) || 0;

  var ENGINE_CDN = 'https://cdn.jsdelivr.net/gh/Archikatz/promii-site@9611b70975cd0492ae3764738f619f905b33d0da/assets/promii-hyperfluid-engine.js';
  var ENGINE_LOCAL = '/assets/promii-hyperfluid-engine.js?v=perf2';
  var THREE = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
  var GSAP = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
  var ST = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';
  var LENIS = 'https://unpkg.com/lenis@1.1.13/dist/lenis.min.js';
  var CONFIG = '/assets/promii-hyperfluid-config.js';
  var HOME_FIX = '/assets/home-ui-fix.js?v=drop1';

  var started = false;

  function shouldLoadWebGL() {
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    } catch (e) {}
    try {
      var c = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (c) {
        if (c.saveData) return false;
        if (c.effectiveType === 'slow-2g' || c.effectiveType === '2g') return false;
        /* full mode is heavy — skip on 3g unless eager */
        if (!eager && mode === 'full' && c.effectiveType === '3g') return false;
      }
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

  function softHideCanvas() {
    var el = document.getElementById(canvasId);
    if (el && !el.style.opacity) {
      el.style.opacity = '0';
      el.style.transition = 'opacity .6s ease';
    }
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
      if (window.PromiiHyperfluid && typeof window.PromiiHyperfluid.setAct === 'function') {
        try {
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
      revealCanvas();
    } catch (e) {
      console.warn('[promii-load] hyperfluid init', e);
      hideCanvas();
    }
  }

  function run() {
    if (started) return;
    started = true;

    if (mode === 'none') {
      hideCanvas();
      return;
    }
    if (!shouldLoadWebGL()) {
      hideCanvas();
      return;
    }

    softHideCanvas();

    var urls;
    if (mode === 'full') {
      urls = [THREE, GSAP, ST, LENIS, CONFIG];
    } else {
      urls = [THREE, CONFIG];
    }

    chain(urls)
      .then(loadEngine)
      .then(function () {
        if (mode === 'full') return loadScript(HOME_FIX);
      })
      .then(bootHyperfluid)
      .catch(function (err) {
        console.warn('[promii-load]', err);
        hideCanvas();
      });
  }

  function whenIdle(fn, timeout) {
    if (typeof window.requestIdleCallback === 'function') {
      window.requestIdleCallback(fn, { timeout: timeout || 2000 });
    } else {
      setTimeout(fn, Math.min(timeout || 2000, 200));
    }
  }

  function afterFirstPaint(fn) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (delayMs > 0) {
          setTimeout(function () { whenIdle(fn, 1800); }, delayMs);
        } else {
          whenIdle(fn, 1800);
        }
      });
    });
  }

  function schedule() {
    if (eager) {
      run();
      return;
    }
    /* Wait until the tab is visible so we don't burn data in background */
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

  /* Prefer window load so CSS/fonts/images get a head start on LCP */
  if (eager) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', schedule);
    } else {
      schedule();
    }
  } else if (document.readyState === 'complete') {
    schedule();
  } else {
    window.addEventListener('load', schedule);
  }
})();
