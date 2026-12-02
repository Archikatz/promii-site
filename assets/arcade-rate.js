/* Arcade rate-on-close — uses the Rate the session modal only (no native prompts).
 * Hub closeTheater already opens #rateHub; this file only keeps sound bridge. */
(function(){
  // Intentionally do NOT wrap closeTheater with prompt() — that caused a double dialog.
  // Rating UI lives in games/index.html #rateHub (1–5 buttons + optional note).
  window.PromiiArcadeSound = (function(){
    try { return localStorage.getItem('promii_arcade_sound') !== '0'; }
    catch (e) { return true; }
  })();
})();
