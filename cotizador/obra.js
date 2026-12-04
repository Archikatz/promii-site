const form = document.querySelector('#estimate');
const rows = document.querySelector('#rows');
const template = document.querySelector('#row-template');
const totals = document.querySelector('#totals');
const print = document.querySelector('#print');
const storageKey = 'promii.construction-estimate.v1';
const field = name => form.elements.namedItem(name);
const projectFields = [...form.querySelectorAll('[name]')];
const approve = document.querySelector('#approve');
const followupFields = new Set(['followup', 'sentAt', 'receipt']);
let approvedFingerprint = '';
const trim = value => String(value ?? '').trim();
const number = value => trim(value) === '' ? NaN : Number(value);
const positive = value => Number.isFinite(value) && value > 0;
const quantityFormat = new Intl.NumberFormat('es-CO', { maximumFractionDigits: 12 });

function element(tag, content, parent) {
  const node = document.createElement(tag);
  node.textContent = content;
  parent.append(node);
  return node;
}

function addRow(data = {}) {
  const fragment = template.content.cloneNode(true);
  const line = fragment.querySelector('fieldset');
  for (const input of line.querySelectorAll('[data-field]')) {
    if (input.type === 'checkbox') input.checked = data[input.dataset.field] === true;
    else if (data[input.dataset.field] !== undefined) input.value = data[input.dataset.field];
  }
  rows.append(fragment);
  return line;
}

function readRows() {
  return [...rows.children].map(line => {
    const data = Object.fromEntries([...line.querySelectorAll('[data-field]')].map(input => [
      input.dataset.field, input.type === 'checkbox' ? input.checked : trim(input.value)
    ]));
    return { line, data };
  });
}

function calculateMeasurement(data) {
  const gross = number(data.gross);
  const deductions = number(data.deductions || '0');
  const waste = number(data.waste || '0');
  const net = gross - deductions;
  const purchase = net * (1 + waste / 100);
  if (!positive(net) || !positive(purchase) || deductions < 0 || waste < 0) return null;
  return { net, purchase, quantity: data.quantityBasis === 'purchase' ? purchase : net };
}

function estimateFingerprint() {
  const { project, lines } = snapshot();
  for (const key of followupFields) delete project[key];
  return JSON.stringify({ project, lines });
}

function snapshot() {
  return {
    approvedFingerprint,
    project: Object.fromEntries(projectFields.map(input => [input.name, input.value])),
    lines: readRows().map(({ data }) => data)
  };
}

function refresh(save = true) {
  const lines = readRows();
  const currency = field('currency').value || 'USD';
  const formatter = new Intl.NumberFormat('es-CO', { style: 'currency', currency, currencyDisplay: 'code' });
  const money = value => formatter.format(value);
  const cents = 10 ** formatter.resolvedOptions().maximumFractionDigits;
  const round = value => Math.round(value * cents) / cents;
  const percent = number(field('percent').value);
  const margin = field('method').value === 'margin';
  const validPercent = Number.isFinite(percent) && percent >= 0 && (!margin || percent < 100);
  const sell = cost => round(margin ? cost / (1 - percent / 100) : cost * (1 + percent / 100));
  const packages = new Map();
  const duplicates = new Map();
  let incomplete = 0;
  let unresolved = 0;
  let unpriced = 0;
  let unconfirmedRates = 0;
  let inconsistentMeasures = 0;
  for (const { line, data } of lines) {
    const quantity = number(data.quantity);
    const rate = number(data.rate);
    const packageName = data.package || 'Base';
    const packageKey = packageName.toLowerCase();
    const priced = positive(rate) && positive(quantity) && positive(round(rate * quantity));
    const documented = Boolean(data.description && data.unit && data.source && positive(quantity));
    if (!documented) incomplete++;
    if (!priced) unpriced++;
    if (!data.verified || !data.measurement) unresolved++;
    if (!data.rateSource || !data.rateDate || !['approved', 'quote', 'allowance'].includes(data.rateType)) unconfirmedRates++;
    const measurement = calculateMeasurement(data);
    const hasBreakdown = data.gross || data.deductions || data.waste;
    if (hasBreakdown && (!measurement || Math.abs(quantity - measurement.quantity) > 0.000001 || !positive(quantity))) inconsistentMeasures++;
    line.querySelector('.measure-output').textContent = measurement ? 'Neta ' + quantityFormat.format(measurement.net) + ' · Con merma ' + quantityFormat.format(measurement.purchase) : '';
    line.querySelector('.apply-measure').disabled = !measurement;
    const cost = priced ? round(rate * quantity) : 0;
    line.querySelector('.line-footer output').textContent = priced ? money(cost) : 'Costo pendiente';
    const group = packages.get(packageKey) ?? { name: packageKey === 'base' ? 'Base' : packageName, cost: 0, categories: new Map(), lines: [] };
    group.cost = round(group.cost + cost);
    group.categories.set(data.category, round((group.categories.get(data.category) ?? 0) + cost));
    group.lines.push(data);
    packages.set(packageKey, group);
    if (data.description && data.unit) {
      const key = JSON.stringify([packageKey, data.description, data.unit, data.source, data.category].map(value => value.toLowerCase()));
      duplicates.set(key, (duplicates.get(key) ?? 0) + 1);
    }
  }
  totals.replaceChildren();
  for (const group of packages.values()) {
    const section = element('section', '', totals);
    section.className = 'package';
    element('h3', group.name === 'Base' ? 'Base' : 'Alternativo · ' + group.name, section);
    const addTotal = (label, value) => {
      const row = element('div', '', section);
      row.className = 'total-line';
      element('span', label, row);
      element('strong', value, row);
    };
    for (const [category, cost] of group.categories) addTotal(category, money(cost));
    addTotal('Costo registrado', money(group.cost));
    const completePrices = group.lines.every(line => positive(number(line.quantity)) && positive(number(line.rate)) && positive(round(number(line.quantity) * number(line.rate))));
    if (completePrices && validPercent && Number.isFinite(sell(group.cost))) {
      addTotal('Venta antes de impuestos', money(sell(group.cost)));
      addTotal('Ganancia estimada', money(round(sell(group.cost) - group.cost)));
    } else {
      addTotal('Venta antes de impuestos', 'Pendiente');
    }
  }
  const issues = [];
  const intake = [];
  const value = name => trim(field(name).value);
  if (!value('project') || !value('client') || !value('location') || !value('trade')) intake.push('Completa proyecto, cliente, ubicación y paquete de obra.');
  if (!value('owner') || !value('nextAction')) intake.push('Registra el responsable y la próxima acción.');
  if (value('decision') !== 'pursue') intake.push('Registra la decisión de cotizar antes de aprobar.');
  if (!value('deadline') || !value('timezone') || !value('delivery')) intake.push('Confirma el cierre, la zona horaria y el canal de entrega.');
  if (!value('documents') || !value('revision') || value('documentsCheck') !== 'checked') intake.push('Abre los planos y registra la revisión vigente y las adendas.');
  if (value('capacity') !== 'checked') intake.push('Confirma cuadrilla, acceso y movilización.');
  if (!trim(field('scope').value)) issues.push('Define el alcance incluido.');
  if (!lines.length) issues.push('Importa el metrado o agrega una partida.');
  if (incomplete) issues.push(incomplete + ' partidas necesitan descripción, cantidad, unidad o fuente.');
  if (unresolved) issues.push(unresolved + ' partidas necesitan base de medición o verificación del metrado.');
  if (unpriced) issues.push(unpriced + ' partidas necesitan una tarifa válida.');
  if (unconfirmedRates) issues.push(unconfirmedRates + ' partidas necesitan una tarifa validada con fuente y fecha.');
  if (inconsistentMeasures) issues.push(inconsistentMeasures + ' partidas tienen diferencias entre la cantidad capturada y el registro de medición.');
  if (!value('overhead')) issues.push('Documenta cómo se incluyen los indirectos.');
  if ([...duplicates.values()].some(count => count > 1)) issues.push('Revisa las partidas con descripción, unidad, fuente y tipo de costo repetidos.');
  if (!packages.has('base') && lines.length) issues.push('Agrega el alcance base antes de presentar alternativos.');
  if (!validPercent) issues.push('Indica un porcentaje válido. El margen debe ser menor al 100 %.');
  if (validPercent && [...packages.values()].some(group => !Number.isFinite(sell(group.cost)))) issues.push('Revisa los importes fuera de rango.');
  if (trim(field('questions').value)) issues.push('Resuelve las preguntas pendientes o registra las decisiones en Supuestos.');
  const review = document.querySelector('#review');
  const release = [];
  if (!value('proposalRevision') || !value('approver') || !value('recipient')) release.push('Registra revisión, revisor y destinatario.');
  const blockers = [...intake, ...issues, ...release];
  const approved = !blockers.length && approvedFingerprint === estimateFingerprint();
  approve.disabled = Boolean(blockers.length) || approved;
  if (!approved && !blockers.length) blockers.push('Registra la aprobación de esta revisión.');
  const hasDelivery = value('sentAt') && value('receipt');
  const readyStatus = approved ? (hasDelivery ? 'Entrega registrada' : 'Aprobada para entrega') : (value('decision') === 'pass' ? 'Descartada' : value('decision') === 'expired' ? 'Vencida' : intake.length ? 'Revisión de invitación' : issues.length ? 'Metrado y precios en revisión' : 'Pendiente de aprobación');
  document.querySelector('#status').textContent = readyStatus;
  document.querySelector('#release-record').textContent = approved
    ? (hasDelivery ? 'Entrega registrada. ' + (value('followup') ? 'Seguimiento previsto el ' + value('followup') + '.' : 'Indica la fecha de seguimiento.') : 'Revisión aprobada. Registra el envío y el acuse después de entregar.')
    : 'La propuesta requiere una revisión aprobada.';
  review.replaceChildren();
  for (const issue of blockers) element('li', issue, review);
  if (approved) element('li', hasDelivery ? 'Verifica el acuse y programa el seguimiento.' : 'Verifica el documento y entrégalo por el canal registrado.', review);
  document.querySelector('#empty').hidden = Boolean(lines.length);
  print.disabled = !approved;
  if (save) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(snapshot()));
      document.querySelector('#storage').textContent = 'Borrador guardado en este navegador.';
    } catch {
      document.querySelector('#storage').textContent = 'El navegador no pudo guardar el borrador.';
    }
  }
  return { packages, sell, money, approved };
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
  if (saved && Array.isArray(saved.lines)) {
    for (const input of projectFields) input.value = saved.project?.[input.name] ?? input.value;
    for (const line of saved.lines) addRow(line);
    approvedFingerprint = typeof saved.approvedFingerprint === 'string' ? saved.approvedFingerprint : '';
    document.querySelector('#storage').textContent = 'Borrador recuperado de este navegador.';
  }
} catch {
  document.querySelector('#storage').textContent = 'El borrador guardado no pudo recuperarse.';
}

form.addEventListener('submit', event => event.preventDefault());
function invalidateApproval() {
  if (!approvedFingerprint) return;
  approvedFingerprint = '';
  field('sentAt').value = '';
  field('receipt').value = '';
  field('followup').value = '';
}
form.addEventListener('input', event => {
  if (!event.target.name && !event.target.dataset.field) return;
  if (!followupFields.has(event.target.name)) invalidateApproval();
  refresh();
});
approve.addEventListener('click', () => {
  if (approve.disabled) return;
  approvedFingerprint = estimateFingerprint();
  refresh();
});
rows.addEventListener('click', event => {
  if (event.target.matches('.apply-measure')) {
    const line = event.target.closest('fieldset');
    const entry = readRows().find(item => item.line === line);
    const measurement = calculateMeasurement(entry.data);
    if (!measurement) return;
    invalidateApproval();
    line.querySelector('[data-field=quantity]').value = measurement.quantity.toFixed(6);
    line.querySelector('[data-field=verified]').checked = false;
    refresh();
    return;
  }
  if (!event.target.matches('.remove')) return;
  invalidateApproval();
  event.target.closest('fieldset').remove();
  document.querySelector('#add').focus();
  refresh();
});
document.querySelector('#add').addEventListener('click', () => {
  invalidateApproval();
  addRow().querySelector('input').focus();
  refresh();
});
document.querySelector('#import').addEventListener('click', () => {
  const input = document.querySelector('#import-data');
  const status = document.querySelector('#import-status');
  const lines = input.value.split(/\r?\n/).filter(line => trim(line));
  const imported = [];
  for (const [index, line] of lines.entries()) {
    const [description, quantity, unit, source, ...extra] = line.split('\t').map(trim);
    if (!description || !unit || !source || !/^\d+(\.\d+)?$/.test(quantity) || !positive(number(quantity)) || extra.length) {
      status.textContent = 'Revisa la fila ' + (index + 1) + '. El metrado existente sigue disponible.';
      return;
    }
    imported.push({ description, quantity, unit, source });
  }
  if (imported.length) invalidateApproval();
  for (const line of imported) addRow(line);
  input.value = '';
  status.textContent = imported.length ? imported.length + ' partidas agregadas. Verifica su tipo de costo y tarifa.' : 'Pega al menos una fila de metrado.';
  refresh();
});
print.addEventListener('click', () => {
  const { packages, sell, money, approved } = refresh(false);
  if (!approved) return;
  const proposal = document.querySelector('#proposal');
  proposal.replaceChildren();
  element('h1', trim(field('project').value), proposal);
  element('p', 'Propuesta de obra · ' + trim(field('proposalRevision').value) + ' · PROMII' + (trim(field('client').value) ? ' · ' + trim(field('client').value) : ''), proposal);
  for (const [key, title] of [['scope', 'Alcance'], ['exclusions', 'Exclusiones'], ['terms', 'Condiciones']]) {
    if (!trim(field(key).value)) continue;
    element('h2', title, proposal);
    element('p', field(key).value, proposal);
  }
  for (const group of [...packages.values()].sort((a, b) => Number(b.name === 'Base') - Number(a.name === 'Base'))) {
    const label = group.name === 'Base' ? 'Base' : 'Alternativo · ' + group.name;
    element('h2', label + ' · ' + money(sell(group.cost)), proposal);
    const list = element('ul', '', proposal);
    for (const line of group.lines) element('li', line.description + ' · ' + quantityFormat.format(number(line.quantity)) + ' ' + line.unit, list);
  }
  element('p', 'Precios antes de impuestos.', proposal);
  window.print();
});
refresh(false);


const draftFile = document.querySelector('#draft-file');
const draftStatus = document.querySelector('#draft-status');
document.querySelector('#save-draft').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ version: 1, ...snapshot() }, null, 2)], { type: 'application/json' });
  const anchor = document.createElement('a');
  anchor.href = URL.createObjectURL(blob);
  anchor.download = 'promii-borrador.json';
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
  draftStatus.textContent = 'Borrador descargado. Contiene datos y costos internos.';
});
document.querySelector('#open-draft').addEventListener('click', () => draftFile.click());
draftFile.addEventListener('change', async () => {
  const file = draftFile.files[0];
  draftFile.value = '';
  if (!file) return;
  try {
    const draft = JSON.parse(await file.text());
    const isRecord = value => value && typeof value === 'object' && !Array.isArray(value);
    if (draft.version !== 1 || !isRecord(draft.project) || !Array.isArray(draft.lines) ||
        !draft.lines.every(line => isRecord(line) && Object.values(line).every(value => typeof value === 'string' || typeof value === 'boolean'))) {
      throw new Error('Formato de borrador inválido');
    }
    const current = snapshot();
    const hasChanges = current.lines.length || projectFields.some(input => input.value !== input.defaultValue && input.tagName !== 'SELECT') ||
      current.project.method !== 'markup' || current.project.currency !== 'USD';
    if (hasChanges && !window.confirm('Abrir el archivo reemplaza el borrador de este navegador. ¿Continuar?')) return;
    for (const input of projectFields) {
      const incoming = draft.project[input.name];
      input.value = typeof incoming === 'string' ? incoming : input.defaultValue ?? input.options?.[0]?.value ?? '';
      if (input.tagName === 'SELECT' && !input.value) input.selectedIndex = 0;
    }
    rows.replaceChildren();
    for (const line of draft.lines) addRow(line);
    approvedFingerprint = typeof draft.approvedFingerprint === 'string' ? draft.approvedFingerprint : '';
    refresh();
    draftStatus.textContent = 'Borrador abierto.';
  } catch {
    draftStatus.textContent = 'El archivo no es un borrador válido de PROMII.';
  }
});
