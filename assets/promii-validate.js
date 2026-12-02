/* Promii · shared form validation (ES/EN, no dependencies)
 * window.PromiiValidate = { isEmail, isName, lang, msg, mark, clear, validateContact, bindLive }
 */
(function () {
  var EMAIL_RE = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  var MSG = {
    es: {
      nameRequired: 'Escribe tu nombre.',
      nameShort: 'El nombre debe tener al menos 2 caracteres.',
      emailRequired: 'Escribe tu correo.',
      emailInvalid: 'Revisa el formato del correo (ej. nombre@empresa.com).',
      messageShort: 'El mensaje es muy corto (mín. 10 caracteres).',
      ok: 'Listo.',
      sending: 'Abriendo tu cliente de correo…',
      requiredPair: 'Nombre y correo son requeridos.'
    },
    en: {
      nameRequired: 'Please enter your name.',
      nameShort: 'Name must be at least 2 characters.',
      emailRequired: 'Please enter your email.',
      emailInvalid: 'Check the email format (e.g. name@company.com).',
      messageShort: 'Message is too short (min. 10 characters).',
      ok: 'Done.',
      sending: 'Opening your mail client…',
      requiredPair: 'Name and email are required.'
    }
  };

  function lang() {
    try {
      if (window.PromiiOS && PromiiOS.getState) return PromiiOS.getState().lang || 'es';
      return localStorage.getItem('promii-lang') || localStorage.getItem('promii_lang_v3') || document.documentElement.lang || 'es';
    } catch (e) {
      return 'es';
    }
  }
  function msg(key) {
    var L = lang() === 'en' ? MSG.en : MSG.es;
    return L[key] || key;
  }
  function isEmail(v) {
    v = String(v || '').trim();
    if (!v || v.length > 254) return false;
    return EMAIL_RE.test(v);
  }
  function isName(v) {
    v = String(v || '').trim();
    return v.length >= 2 && v.length <= 120;
  }
  function ensureErrNode(el) {
    if (!el || !el.parentNode) return null;
    var id = (el.id || el.name || 'field') + '-err';
    var n = document.getElementById(id);
    if (!n) {
      n = document.createElement('span');
      n.id = id;
      n.className = 'pm-field-err';
      n.setAttribute('role', 'alert');
      n.style.cssText = 'display:none;font-size:12px;color:#e0533c;margin-top:4px;line-height:1.3';
      el.parentNode.appendChild(n);
    }
    return n;
  }
  function mark(el, message) {
    if (!el) return;
    el.setAttribute('aria-invalid', 'true');
    el.classList.add('pm-invalid');
    el.style.borderColor = '#e0533c';
    var n = ensureErrNode(el);
    if (n) {
      n.textContent = message || '';
      n.style.display = message ? 'block' : 'none';
    }
  }
  function clear(el) {
    if (!el) return;
    el.removeAttribute('aria-invalid');
    el.classList.remove('pm-invalid');
    el.style.borderColor = '';
    var n = ensureErrNode(el);
    if (n) {
      n.textContent = '';
      n.style.display = 'none';
    }
  }
  function validateContact(opts) {
    opts = opts || {};
    var nameEl = opts.nameEl;
    var emailEl = opts.emailEl;
    var msgEl = opts.msgEl; // optional textarea
    var statusEl = opts.statusEl;
    var requireMessage = !!opts.requireMessage;
    var name = nameEl ? String(nameEl.value || '').trim() : '';
    var email = emailEl ? String(emailEl.value || '').trim() : '';
    var message = msgEl ? String(msgEl.value || '').trim() : '';
    var ok = true;
    if (nameEl) clear(nameEl);
    if (emailEl) clear(emailEl);
    if (msgEl) clear(msgEl);
    if (!name) {
      mark(nameEl, msg('nameRequired'));
      ok = false;
    } else if (!isName(name)) {
      mark(nameEl, msg('nameShort'));
      ok = false;
    }
    if (!email) {
      mark(emailEl, msg('emailRequired'));
      ok = false;
    } else if (!isEmail(email)) {
      mark(emailEl, msg('emailInvalid'));
      ok = false;
    }
    if (requireMessage && message.length < 10) {
      mark(msgEl, msg('messageShort'));
      ok = false;
    }
    if (statusEl && !ok) {
      statusEl.textContent = msg('requiredPair');
      statusEl.style.color = '#e0533c';
    }
    if (!ok) {
      var first = (nameEl && nameEl.getAttribute('aria-invalid')) ? nameEl : emailEl;
      if (first && first.focus) first.focus();
    }
    return ok ? { name: name, email: email, message: message } : null;
  }
  function bindLive(el, kind) {
    if (!el || el.getAttribute('data-pm-val')) return;
    el.setAttribute('data-pm-val', '1');
    function check() {
      var v = String(el.value || '').trim();
      if (!v) {
        clear(el);
        return;
      }
      if (kind === 'email') {
        if (isEmail(v)) clear(el);
        else mark(el, msg('emailInvalid'));
      } else if (kind === 'name') {
        if (isName(v)) clear(el);
        else mark(el, msg('nameShort'));
      }
    }
    el.addEventListener('blur', check);
    el.addEventListener('input', function () {
      if (el.getAttribute('aria-invalid') === 'true') check();
    });
  }

  // Auto-style helper once
  if (!document.getElementById('pm-validate-css')) {
    var st = document.createElement('style');
    st.id = 'pm-validate-css';
    st.textContent =
      '.pm-invalid{outline:none!important}' +
      'input.pm-invalid,textarea.pm-invalid,.term-input.pm-invalid,.hf-input.pm-invalid{border-color:#e0533c!important;box-shadow:0 0 0 1px rgba(224,83,60,.35)}' +
      '.pm-field-err{display:block}';
    document.head.appendChild(st);
  }

  window.PromiiValidate = {
    isEmail: isEmail,
    isName: isName,
    lang: lang,
    msg: msg,
    mark: mark,
    clear: clear,
    validateContact: validateContact,
    bindLive: bindLive
  };
})();
