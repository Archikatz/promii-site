/* Temporary re-export: full engine lives at pinned commit until blob is re-inlined.
 * Keeps existing <script src="/assets/promii-hyperfluid-engine.js"> working.
 */
(function () {
  if (window.PromiiHyperfluid && window.PromiiHyperfluid.init && Function.prototype.toString.call(window.PromiiHyperfluid.init).length > 200) {
    return; // already loaded full build
  }
  var s = document.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/gh/Archikatz/promii-site@9611b70975cd0492ae3764738f619f905b33d0da/assets/promii-hyperfluid-engine.js';
  s.async = false;
  document.head.appendChild(s);
})();
