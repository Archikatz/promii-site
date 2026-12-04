(function () {
  'use strict';

  var STORAGE_KEY = 'promii_hf_stage_preview_v1';
  var controls = [
    { key: 'ior', label: 'Índice de refracción', min: 1.33, max: 1.52, step: 0.01 },
    { key: 'liquidDistortion', label: 'Distorsión', min: 0, max: 0.6, step: 0.01 },
    { key: 'chromaticDispersion', label: 'Dispersión cromática', min: 0, max: 0.6, step: 0.01 },
    { key: 'magnify', label: 'Magnificación', min: 0, max: 1, step: 0.01 }
  ];
  var defaults = window.PROMII_STAGE_CONFIG;
  var launchers = document.querySelectorAll('[data-hf-admin-btn]');
  if (!defaults || !launchers.length) return;

  function cleanDelta(values) {
    var result = {};
    controls.forEach(function (control) {
      var value = values && values[control.key];
      if (typeof value !== 'number' || !Number.isFinite(value)) return;
      value = Math.max(control.min, Math.min(control.max, value));
      if (value !== defaults[control.key]) result[control.key] = value;
    });
    return result;
  }

  var changes = {};
  try { changes = cleanDelta(JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}')); }
  catch (_) {}

  function saveChanges() {
    try {
      if (Object.keys(changes).length) localStorage.setItem(STORAGE_KEY, JSON.stringify(changes));
      else localStorage.removeItem(STORAGE_KEY);
      return true;
    } catch (_) {
      return false;
    }
  }

  var dialog;
  var previewStatus;
  var actionStatus;
  var exportText;
  var inputs = {};
  var outputs = {};
  var returnFocus;

  function syncPreview() {
    var engine = window.PromiiHyperfluid;
    var available = engine && typeof engine.setStagePreview === 'function';
    if (available) engine.setStagePreview(changes);
    if (previewStatus) {
      previewStatus.textContent = available ? 'Vista previa WebGL activa.' :
        'Vista previa WebGL no disponible. Puedes ajustar y exportar los valores.';
    }
  }

  function refreshFields() {
    controls.forEach(function (control) {
      var key = control.key;
      var value = Object.prototype.hasOwnProperty.call(changes, key) ? changes[key] : defaults[key];
      inputs[key].value = String(value);
      outputs[key].textContent = Number(value).toFixed(2);
    });
    exportText.value = JSON.stringify(Object.assign({}, defaults, changes), null, 2);
  }

  function downloadConfig() {
    var url = URL.createObjectURL(new Blob([exportText.value + '\n'], { type: 'application/json' }));
    var link = document.createElement('a');
    link.download = 'promii-stage-config.json';
    link.href = url;
    link.click();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    actionStatus.textContent = 'Descargaste los ajustes de Stage.';
  }

  function buildDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'pm-stage-dialog';
    dialog.id = 'pm-stage-dialog';
    dialog.setAttribute('aria-labelledby', 'pm-stage-heading');
    dialog.innerHTML =
      '<header><h2 id="pm-stage-heading">Stage Admin</h2>' +
      '<button type="button" data-stage-close aria-label="Cerrar Stage">×</button></header>' +
      '<p>Los ajustes se guardan en este navegador. Exporta el JSON para compartirlos.</p>' +
      '<p data-stage-preview-status role="status"></p><div data-stage-fields></div>' +
      '<div class="pm-stage-actions">' +
      '<button type="button" data-stage-reset>Restablecer</button>' +
      '<button type="button" data-stage-export>Descargar JSON</button></div>' +
      '<details><summary>Ver JSON</summary><textarea aria-label="Configuración JSON" readonly rows="7"></textarea></details>' +
      '<p data-stage-action-status role="status"></p>';
    document.body.appendChild(dialog);
    previewStatus = dialog.querySelector('[data-stage-preview-status]');
    actionStatus = dialog.querySelector('[data-stage-action-status]');
    exportText = dialog.querySelector('textarea');
    var fields = dialog.querySelector('[data-stage-fields]');

    controls.forEach(function (control) {
      var label = document.createElement('label');
      var name = document.createElement('span');
      var input = document.createElement('input');
      var output = document.createElement('output');
      name.textContent = control.label;
      input.type = 'range';
      input.min = String(control.min);
      input.max = String(control.max);
      input.step = String(control.step);
      input.id = 'pm-stage-' + control.key;
      label.htmlFor = input.id;
      output.htmlFor = input.id;
      outputs[control.key] = output;
      inputs[control.key] = input;
      label.append(name, output);
      fields.append(label, input);
      input.addEventListener('input', function () {
        changes[control.key] = input.valueAsNumber;
        changes = cleanDelta(changes);
        if (!saveChanges()) actionStatus.textContent = 'Este navegador no pudo guardar el ajuste.';
        refreshFields();
        syncPreview();
      });
    });

    dialog.querySelector('[data-stage-close]').addEventListener('click', function () { dialog.close(); });
    dialog.querySelector('[data-stage-reset]').addEventListener('click', function () {
      changes = {};
      var saved = saveChanges();
      refreshFields();
      syncPreview();
      actionStatus.textContent = saved ? 'Restableciste los valores predeterminados.' :
        'Se restableció la vista, pero el navegador no pudo actualizar el guardado.';
    });
    dialog.querySelector('[data-stage-export]').addEventListener('click', downloadConfig);
    dialog.addEventListener('close', function () {
      if (returnFocus && returnFocus.isConnected) returnFocus.focus();
    });
  }

  function openStage() {
    if (!dialog) buildDialog();
    if (dialog.open) return;
    returnFocus = document.activeElement;
    refreshFields();
    syncPreview();
    actionStatus.textContent = '';
    dialog.showModal();
    dialog.querySelector('[data-stage-close]').focus();
  }

  launchers.forEach(function (button) {
    button.setAttribute('aria-haspopup', 'dialog');
    button.addEventListener('click', openStage);
  });
  document.addEventListener('keydown', function (event) {
    if (!event.shiftKey || event.altKey || event.ctrlKey || event.metaKey || event.repeat ||
        event.key.toLowerCase() !== 'a' ||
        event.target.closest('input, textarea, select, [contenteditable]:not([contenteditable="false"])')) return;
    event.preventDefault();
    if (dialog && dialog.open) dialog.close();
    else openStage();
  });
  window.addEventListener('promii:hyperfluid-ready', syncPreview);
  if (new URLSearchParams(window.location.search).get('admin') === '1') openStage();
}());
