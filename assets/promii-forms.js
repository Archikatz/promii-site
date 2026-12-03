/* Promii public form config — NO secrets / NO API keys.
 *
 * Owner setup (from MailerLite UI, not from chat):
 * 1. Publish an Embedded form (newsletter / bitácora).
 * 2. Copy Account ID + Form ID from the embed / JSONP URL:
 *    https://assets.mailerlite.com/jsonp/{ACCOUNT}/forms/{FORM}/subscribe
 * 3. Paste them below and push to main.
 * 4. Full checklist: docs/MAILERLITE_PLAN.md
 *
 * Bitácora reads PROMII_FORMS.mailerlite.{account,form}.
 * Optional multi-form map: PROMII_MAILERLITE.forms.*
 */
window.PROMII_FORMS = window.PROMII_FORMS || {
  mailerlite: {
    account: '', // e.g. '123456'
    form: ''    // newsletter / bitácora form id
  }
};

window.PROMII_MAILERLITE = window.PROMII_MAILERLITE || {
  account: (window.PROMII_FORMS.mailerlite && window.PROMII_FORMS.mailerlite.account) || '',
  forms: {
    newsletter: (window.PROMII_FORMS.mailerlite && window.PROMII_FORMS.mailerlite.form) || '',
    editorial: '',
    services: '',
    footer: '',
    academy: '',
    cotizador: '',
    contacto: ''
  }
};

/** True when bitácora / JSONP subscribe can run. */
window.PROMII_MAILERLITE_READY = function () {
  var a = (window.PROMII_FORMS && window.PROMII_FORMS.mailerlite) || {};
  return !!(a.account && a.form);
};
