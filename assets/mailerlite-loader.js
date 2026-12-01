/* Promii · MailerLite loader
 * Paste universal snippet account id + form embeds when ready.
 * No API tokens in public JS.
 * Config: window.PROMII_MAILERLITE = { account: '', forms: { newsletter: '', editorial: '', services: '', footer: '' } }
 */
(function () {
  var cfg = window.PROMII_MAILERLITE || {};
  if (!cfg.account) {
    console.info('[promii] MailerLite: waiting for account/form IDs (see docs/MAILERLITE.md)');
    return;
  }
  // Universal script (MailerLite standard)
  if (!document.getElementById('pm-ml-universal')) {
    var s = document.createElement('script');
    s.id = 'pm-ml-universal';
    s.async = true;
    s.src = 'https://assets.mailerlite.com/js/universal.js';
    s.onload = function () {
      try {
        if (window.ml) window.ml('account', String(cfg.account));
      } catch (e) {}
    };
    document.head.appendChild(s);
  }
  // Mount any [data-ml-form="newsletter|editorial|services|footer"] slots
  function mount() {
    document.querySelectorAll('[data-ml-form]').forEach(function (el) {
      if (el.getAttribute('data-ml-ready')) return;
      var key = el.getAttribute('data-ml-form');
      var formId = (cfg.forms && cfg.forms[key]) || '';
      if (!formId) return;
      el.setAttribute('data-ml-ready', '1');
      el.classList.add('ml-embedded');
      el.setAttribute('data-form', formId);
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
