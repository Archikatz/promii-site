/* Promii public form config (no secrets).
 * MailerLite: set account + form IDs when ready.
 */
window.PROMII_FORMS = window.PROMII_FORMS || {
  mailerlite: {
    account: '',
    form: ''
  }
};
window.PROMII_MAILERLITE = window.PROMII_MAILERLITE || {
  account: (window.PROMII_FORMS.mailerlite && window.PROMII_FORMS.mailerlite.account) || '',
  forms: {
    newsletter: (window.PROMII_FORMS.mailerlite && window.PROMII_FORMS.mailerlite.form) || '',
    editorial: '',
    services: '',
    footer: ''
  }
};
