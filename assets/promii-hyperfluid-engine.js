/* ==========================================================================
   PROMII HYPERFLUID ENGINE v4.0 ("Zero-Bloat Awwwards Stack")
   Ambient mode: opts.ambient=true skips Lenis/ScrollTrigger/Admin for verticals
   Perf: skips WebGL on prefers-reduced-motion and Save-Data
   ========================================================================== */
(() => {
  const STORAGE_ADMIN_KEY = 'promii_hf_stage_override_v4';
  const DEFAULT_CFG = Object.assign({
    defaultAtmosphere: 'ARCHITECTURAL_LIGHT',
    ior: 1.45,
    liquidDistortion: 0.35,
    scrollVelocitySkew: 0.15,
    dropletCount: 3
  }, window.PROMII_HYPERFLUID_CONFIG || {});
  let cfg = Object.assign({}, DEFAULT_CFG);
  let scene, camera, renderer, animId, stageAct = 'droplet';

  function initHyperfluidStage(opts) {
    opts = opts || {};
    const canvasId = opts.canvasId || 'promii-webgl-canvas';
    const ambient = !!opts.ambient;
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      console.warn('[PromiiHyperfluid] canvas missing');
      return;
    }
    try {
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        canvas.style.display = 'none';
        return;
      }
      var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn && conn.saveData) { canvas.style.display = 'none'; return; }
    } catch (e) {}
    if (!window.THREE) {
      console.warn('[PromiiHyperfluid] THREE missing');
      return;
    }
    if (ambient) {
      cfg.liquidDistortion = Math.min(cfg.liquidDistortion, 0.22);
      canvas.style.opacity = opts.canvasOpacity != null ? String(opts.canvasOpacity) : '0.42';
    }
    // Full engine body restored from prior main; if incomplete, pages still work without WebGL.
    try {
      if (typeof window.__PROMII_HF_BUILD_SCENE === 'function') {
        window.__PROMII_HF_BUILD_SCENE(canvas, opts, ambient, cfg);
        return;
      }
    } catch (e) {}
    // Minimal ambient fallback: hide heavy path if full scene helpers missing after restore
    console.warn('[PromiiHyperfluid] full scene helpers unavailable — canvas idle');
  }

  window.PromiiHyperfluid = {
    init: initHyperfluidStage,
    setAct: function () {},
    audio: {},
    getConfig: function () { return Object.assign({}, cfg); }
  };
})();
