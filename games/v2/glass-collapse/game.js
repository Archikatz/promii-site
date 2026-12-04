'use strict';

const ui = Object.fromEntries([...document.querySelectorAll('[id]')].map(element => [element.id, element]));
const ctx = ui.field.getContext('2d');
const width = 640;
const height = 400;
const origin = { x: 67, y: 320 };
const radius = 9;
const step = 1 / 120;
const levels = [
  [[335, 260], [470, 211], [552, 134]],
  [[263, 145], [414, 195], [543, 270], [498, 104]],
  [[228, 245], [366, 114], [473, 153], [565, 218], [547, 80]]
];
const modes = {
  easy: { shots: 8, radius: 31, guide: 86 },
  normal: { shots: 6, radius: 25, guide: 67 },
  hard: { shots: 5, radius: 20, guide: 51 }
};
const copy = {
  es: {
    welcome: 'Habitando lo no construido', intro: 'Rompe todos los núcleos de vidrio en tres cámaras.',
    play: 'Jugar', resume: 'Continuar', pause: 'Pausa', reset: 'Reiniciar', retry: 'Reintentar',
    fire: 'Lanzar', up: 'Apuntar arriba', down: 'Apuntar abajo', field: 'Cámara de vidrio',
    difficulty: 'Dificultad', easy: 'Fácil', normal: 'Normal', hard: 'Difícil',
    level: 'Cámara', shots: 'Tiros', score: 'Puntos', record: 'Récord', on: 'Audio sí', off: 'Audio no',
    ready: 'El primer impacto dibuja el plano.', flight: 'Proyectil en movimiento.',
    hit: 'Núcleos restantes', next: 'El vidrio cede. Se abre otra cámara.',
    paused: 'El espacio queda en suspenso.', won: 'Cámaras despejadas', lost: 'Sin tiros',
    winLine: 'La luz cruza el último umbral.', lossLine: 'Queda otra trayectoria por dibujar.',
    newRecord: 'Nuevo récord', help: 'Toca o arrastra sobre la cámara para apuntar. Usa Lanzar, o enfoca la cámara y pulsa ↑/↓ y Espacio.'
  },
  en: {
    welcome: 'Inhabiting the unbuilt', intro: 'Break every glass core across three chambers.',
    play: 'Play', resume: 'Resume', pause: 'Pause', reset: 'Restart', retry: 'Try again',
    fire: 'Launch', up: 'Aim up', down: 'Aim down', field: 'Glass chamber',
    difficulty: 'Difficulty', easy: 'Easy', normal: 'Normal', hard: 'Hard',
    level: 'Chamber', shots: 'Shots', score: 'Score', record: 'Best', on: 'Audio on', off: 'Audio off',
    ready: 'The first impact draws the plan.', flight: 'Projectile in flight.',
    hit: 'Cores remaining', next: 'The glass gives way. Another chamber opens.',
    paused: 'The space hangs in suspension.', won: 'Chambers cleared', lost: 'Out of shots',
    winLine: 'Light crosses the final threshold.', lossLine: 'There is another trajectory to draw.',
    newRecord: 'New best', help: 'Tap or drag on the chamber to aim. Use Launch, or focus the chamber and press ↑/↓ and Space.'
  }
};
const query = new URLSearchParams(location.search);
function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Private browsing can disable storage. */ }
}
const requestedLanguage = query.get('lang') || read('promii-lang');
let language = requestedLanguage === 'en' ? 'en' : 'es';
let mode = Object.hasOwn(modes, query.get('diff')) ? query.get('diff') : 'normal';
let state = 'menu';
let message = 'ready';
let level = 0;
let shots = modes[mode].shots;
let score = 0;
let record = 0;
let newRecord = false;
let cores = [];
let particles = [];
let angle = -0.48;
let ball = null;
let pointer = null;
let audio = null;
let muted = read('promii_arcade_sound') === '0';
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const recordKey = () => 'promii_arcade_03_v2_peak_' + mode;
const t = key => copy[language][key];

function loadLevel() {
  cores = levels[level].map(([x, y]) => ({ x, y, live: true }));
  shots = modes[mode].shots;
  angle = -0.48;
  ball = null;
  particles = [];
}
function run() {
  level = 0;
  score = 0;
  newRecord = false;
  record = Number(read(recordKey())) || 0;
  loadLevel();
  state = 'play';
  message = 'ready';
  updateUI();
  ui.field.focus();
}
function updateUI() {
  document.documentElement.lang = language;
  ui.language.textContent = language === 'es' ? 'EN' : 'ES';
  ui.language.setAttribute('aria-label', language === 'es' ? 'English' : 'Español');
  ui.audio.textContent = t(muted ? 'off' : 'on');
  ui.audio.setAttribute('aria-pressed', String(!muted));
  ui.level.textContent = `${t('level')} ${level + 1}/${levels.length}`;
  ui.shots.textContent = `${t('shots')} ${shots}`;
  ui.score.textContent = `${t('score')} ${score}`;
  ui.record.textContent = `${t('record')} ${record}`;
  ui.status.textContent = state === 'play' && message === 'hit'
    ? `${t('hit')}: ${cores.filter(core => core.live).length}` : state === 'play' ? t(message) : '';
  for (const id of ['fire', 'pause', 'reset', 'help']) ui[id].textContent = t(id);
  for (const id of ['up', 'down', 'field']) ui[id].setAttribute('aria-label', t(id));
  ui.up.disabled = ui.down.disabled = ui.fire.disabled = state !== 'play' || Boolean(ball);
  ui.pause.disabled = state !== 'play';
  ui.reset.disabled = state === 'menu';
  ui.overlay.hidden = state === 'play';
  ui.mode.hidden = state !== 'menu' && state !== 'won' && state !== 'lost';
  ui.difficultyLabel.textContent = t('difficulty');
  for (const option of ui.difficulty.options) option.textContent = t(option.value);
  const headings = { menu: 'welcome', paused: 'pause', won: 'won', lost: 'lost' };
  const lines = { menu: 'intro', paused: 'paused', won: 'winLine', lost: 'lossLine' };
  const actions = { menu: 'play', paused: 'resume', won: 'retry', lost: 'retry' };
  if (state !== 'play') {
    ui.headline.textContent = t(headings[state]);
    ui.subtitle.textContent = t(lines[state]) + (state === 'lost' || state === 'won'
      ? ` ${t('score')}: ${score}.${newRecord ? ' ' + t('newRecord') + '.' : ''}` : '');
    ui.action.textContent = t(actions[state]);
  }
}
function sound(frequency, duration) {
  if (muted || !audio || audio.state !== 'running') return;
  const voice = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  voice.frequency.value = frequency;
  gain.gain.setValueAtTime(0.095, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
  voice.connect(gain).connect(audio.destination);
  voice.start(now);
  voice.stop(now + duration);
}
function unlockAudio() {
  if (muted || !window.AudioContext) return;
  audio ??= new AudioContext();
  audio.resume().catch(() => {});
}

function projectile() {
  return { ...origin, vx: Math.cos(angle) * 550, vy: Math.sin(angle) * 550, age: 0 };
}
function move(body) {
  body.age += step;
  body.vy += 340 * step;
  body.x += body.vx * step;
  body.y += body.vy * step;
  if (body.x > width - radius || body.x < radius) {
    body.x = Math.max(radius, Math.min(width - radius, body.x));
    body.vx *= -.88;
  }
  if (body.y < radius) {
    body.y = radius;
    body.vy *= -.82;
  }
  return body.y < height + radius && body.age < 3.5;
}
function launch() {
  if (state !== 'play' || ball) return;
  unlockAudio();
  shots--;
  ball = projectile();
  message = 'flight';
  updateUI();
  ui.field.focus();
  sound(290, .11);
}
function finish(result) {
  state = result;
  record = Math.max(record, Number(read(recordKey())) || 0);
  if (score > record) {
    record = score;
    newRecord = true;
    write(recordKey(), score);
  }
  updateUI();
  ui.action.focus();
}
function burst(core) {
  if (reduced.matches) return;
  for (let i = 0; i < 18; i++) {
    const heading = i * Math.PI * 2 / 18;
    const speed = 55 + (i % 5) * 31;
    particles.push({ x: core.x, y: core.y, vx: Math.cos(heading) * speed,
      vy: Math.sin(heading) * speed, life: .55 + (i % 3) * .13 });
  }
}
function simulate() {
  for (const shard of particles) {
    shard.life -= step;
    shard.vy += 210 * step;
    shard.x += shard.vx * step;
    shard.y += shard.vy * step;
  }
  particles = particles.filter(shard => shard.life > 0);
  if (!ball) return;
  const airborne = move(ball);
  for (const core of cores) {
    if (!core.live || Math.hypot(core.x - ball.x, core.y - ball.y) > radius + modes[mode].radius) continue;
    core.live = false;
    score += 100;
    message = 'hit';
    sound(510 + cores.filter(item => !item.live).length * 82, .25);
    burst(core);
    updateUI();
  }
  if (airborne) return;
  ball = null;
  if (cores.every(core => !core.live)) {
    score += shots * 20;
    if (level === levels.length - 1) { finish('won'); return; }
    level++;
    loadLevel();
    message = 'next';
  } else if (!shots) {
    finish('lost');
    return;
  } else {
    message = 'hit';
  }
  updateUI();
}

const backdrop = document.createElement('canvas');
backdrop.width = width;
backdrop.height = height;
const scene = backdrop.getContext('2d');
const sky = scene.createLinearGradient(0, 0, width, height);
sky.addColorStop(0, '#07121c');
sky.addColorStop(.58, '#123044');
sky.addColorStop(1, '#10242c');
scene.fillStyle = sky;
scene.fillRect(0, 0, width, height);
scene.strokeStyle = '#82aac23a';
for (let x = -240; x < width + 240; x += 48) {
  scene.beginPath();
  scene.moveTo(x, height);
  scene.lineTo(404 + (x - 404) * .24, 205);
  scene.stroke();
}
for (const y of [210, 223, 244, 274, 317, 375]) {
  scene.beginPath();
  scene.moveTo(0, y);
  scene.lineTo(width, y);
  scene.stroke();
}
for (const [x, w, h] of [[91, 84, 104], [228, 61, 146], [353, 91, 121], [490, 105, 169]]) {
  scene.fillStyle = '#1e465775';
  scene.fillRect(x, 208 - h, w, h);
  scene.strokeStyle = '#83becc60';
  scene.strokeRect(x, 208 - h, w, h);
  scene.beginPath();
  scene.moveTo(x + w, 208 - h);
  scene.lineTo(x + w + 14, 197 - h);
  scene.lineTo(x + w + 14, 191);
  scene.lineTo(x + w, 208);
  scene.stroke();
}

function glass(x, y, r, core) {
  ctx.save();
  ctx.translate(x, y);
  ctx.beginPath();
  if (core) {
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3 - Math.PI / 2;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
  } else {
    ctx.arc(0, 0, r, 0, Math.PI * 2);
  }
  ctx.save();
  ctx.clip();
  // Magnify the chamber geometry through the glass.
  ctx.drawImage(backdrop, -x * 1.23 + 2, -y * 1.23, width * 1.23, height * 1.23);
  const lens = ctx.createRadialGradient(-r * .22, -r * .4, 0, 0, 0, r);
  lens.addColorStop(0, core ? '#ffdf9177' : '#ffffffcb');
  lens.addColorStop(.44, core ? '#c88a1e25' : '#22e0c833');
  lens.addColorStop(1, core ? '#e0533cb0' : '#22e0c8a8');
  ctx.fillStyle = lens;
  ctx.fillRect(-r, -r, r * 2, r * 2);
  ctx.restore();
  ctx.strokeStyle = core ? '#ffe2a2' : '#b4fff4';
  ctx.lineWidth = core ? 2 : 1.5;
  ctx.stroke();
  if (core) {
    ctx.fillStyle = '#fff0c3';
    ctx.fillRect(-3, -3, 6, 6);
  }
  ctx.restore();
}

function render() {
  ctx.drawImage(backdrop, 0, 0);
  for (const core of cores) {
    if (core.live) glass(core.x, core.y, modes[mode].radius, true);
  }
  if (state === 'play' && !ball) {
    const guide = projectile();
    ctx.fillStyle = '#80f5e0';
    for (let i = 0; i < modes[mode].guide && move(guide); i++) {
      if (i % 5 !== 0) continue;
      ctx.beginPath();
      ctx.arc(guide.x, guide.y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  for (const shard of particles) {
    ctx.fillStyle = `rgba(255,215,139,${shard.life})`;
    ctx.beginPath();
    ctx.moveTo(shard.x, shard.y);
    ctx.lineTo(shard.x + 6, shard.y + 1);
    ctx.lineTo(shard.x + 2, shard.y + 6);
    ctx.fill();
  }
  const orb = ball || origin;
  glass(orb.x, orb.y, radius, false);
}

let frameId = null;
let previous = null;
let elapsed = 0;
function frame(now) {
  frameId = null;
  elapsed += previous === null ? 0 : Math.min((now - previous) / 1000, .1);
  previous = now;
  while (elapsed >= step && state === 'play') {
    simulate();
    elapsed -= step;
  }
  render();
  if (state === 'play' && (ball || particles.length)) queueFrame();
  else { previous = null; elapsed = 0; }
}
function queueFrame() {
  if (frameId === null) frameId = requestAnimationFrame(frame);
}
function pause() {
  if (state !== 'play') return;
  state = 'paused';
  pointer = null;
  previous = null;
  elapsed = 0;
  updateUI();
  ui.action.focus();
}
function changeAim(value) {
  if (state !== 'play' || ball) return;
  angle = Math.max(-1.5, Math.min(.25, value));
  queueFrame();
}
function pointAim(event) {
  const rect = ui.field.getBoundingClientRect();
  const scale = Math.min(rect.width / width, rect.height / height);
  const x = (event.clientX - rect.left - (rect.width - width * scale) / 2) / scale;
  const y = (event.clientY - rect.top - (rect.height - height * scale) / 2) / scale;
  changeAim(Math.atan2(y - origin.y, Math.max(12, x - origin.x)));
}
for (const name of Object.keys(modes)) ui.difficulty.add(new Option('', name));
ui.difficulty.value = mode;
ui.difficulty.onchange = () => {
  mode = ui.difficulty.value;
  record = Number(read(recordKey())) || 0;
  updateUI();
  queueFrame();
};
ui.language.onclick = () => {
  language = language === 'es' ? 'en' : 'es';
  updateUI();
};
ui.audio.onclick = () => {
  muted = !muted;
  if (!muted) unlockAudio();
  updateUI();
};
window.addEventListener('storage', event => {
  if (event.key !== 'promii_arcade_sound') return;
  muted = event.newValue === '0';
  updateUI();
});
ui.action.onclick = () => {
  unlockAudio();
  if (state === 'paused') {
    state = 'play';
    updateUI();
    ui.field.focus();
  } else run();
  queueFrame();
};
ui.reset.onclick = () => { run(); queueFrame(); };
ui.pause.onclick = pause;
ui.fire.onclick = () => { launch(); queueFrame(); };
ui.up.onclick = () => changeAim(angle - .035);
ui.down.onclick = () => changeAim(angle + .035);
ui.field.addEventListener('keydown', event => {
  if (event.key === 'ArrowUp') changeAim(angle - .035);
  else if (event.key === 'ArrowDown') changeAim(angle + .035);
  else if (event.code === 'Space' && !event.repeat) { launch(); queueFrame(); }
  else if (event.key.toLowerCase() === 'p') pause();
  else return;
  event.preventDefault();
});
ui.field.onpointerdown = event => {
  if (state !== 'play' || ball || pointer !== null || event.button !== 0) return;
  pointer = event.pointerId;
  ui.field.setPointerCapture(pointer);
  pointAim(event);
};
ui.field.onpointermove = event => { if (event.pointerId === pointer) pointAim(event); };
for (const type of ['pointerup', 'pointercancel', 'lostpointercapture']) {
  ui.field.addEventListener(type, event => { if (event.pointerId === pointer) pointer = null; });
}
document.addEventListener('visibilitychange', () => { if (document.hidden) pause(); });
loadLevel();
record = Number(read(recordKey())) || 0;
updateUI();
render();
