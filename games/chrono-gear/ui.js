import { ARMS, PARTS, SECTORS, CHECKPOINTS, percent } from './data.js';
import { Game } from './game.js';
import { draw, drawWorkshop } from './art.js';

const $ = (id) => document.getElementById(id);
const canvas = $('scene');
const ctx = canvas.getContext('2d');
const blueprint = $('blueprint').getContext('2d');
const cells = Object.fromEntries(['mission', 'zone', 'checkpoint', 'integrity', 'target', 'outcomes', 'win-rate', 'expected', 'observed', 'orb-line', 'weapon-keys'].map(id => [id, $(id)]));

const keyboard = {
  ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'jump', Space: 'jump',
  KeyA: 'left', KeyD: 'right', KeyW: 'jump', ShiftLeft: 'run', ShiftRight: 'run',
  KeyJ: 'b', KeyK: 'x', KeyL: 'y',
};

const keyDown = new Set();
const keyTaps = new Set();
const touches = new Map();
let previousPad = {};
let audio;
let lastPaint = 0;
let state = 'cover';
const app = new Game({ onState: setState, onSound: sound });

function sound(name, pitch = 0) {
  if (!audio || audio.state !== 'running') return;
  const clips = {
    blast: [490 + pitch * 135, 105, .11, .024],
    enemy: [198 + pitch * 42, 82, .14, .015],
    jump: [188, 478, .13, .018],
    warning: [370, 295, .15, .021],
    hurt: [112, 56, .17, .028],
    checkpoint: [440, 715, .18, .025],
    clear: [495, 985, .38, .031],
    down: [220, 57, .37, .023],
  };
  const [from, to, length, volume] = clips[name];
  const voice = audio.createOscillator();
  const amp = audio.createGain();
  const clock = audio.currentTime;
  voice.type = name === 'blast' || name === 'enemy' ? 'triangle' : 'sine';
  voice.frequency.setValueAtTime(from, clock);
  voice.frequency.exponentialRampToValueAtTime(to, clock + length);
  amp.gain.setValueAtTime(volume, clock);
  amp.gain.exponentialRampToValueAtTime(.001, clock + length);
  voice.connect(amp);
  amp.connect(audio.destination);
  voice.start();
  voice.stop(clock + length + .008);
}

function unlockAudio() {
  try {
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!audio && Audio) audio = new Audio();
    if (audio?.state === 'suspended') audio.resume().catch(() => {});
  } catch { /* Play is independent of audio availability. */ }
}

function setStory(title, text, button) {
  $('story-title').textContent = title;
  $('story-text').textContent = text;
  $('story-next').textContent = button;
}

function setState(game) {
  const wasGarage = state === 'pause' || state === 'garage';
  state = game.mode;
  const garage = state === 'garage' || state === 'pause';
  const story = ['intro','citadel','lost','won'].includes(state);
  $('cover').hidden = state !== 'cover';
  $('garage').hidden = !garage;
  $('story').hidden = !story;
  $('pause').disabled = state !== 'play';
  if (garage) {
    $('workshop-title').textContent = state === 'pause' ? 'Paused · Robot workshop' : 'Robot workshop';
    $('workshop-info').textContent = state === 'pause' ? 'Swap any part. Your remaining integrity carries over.' : 'Choose a torso, weapon arm, and legs.';
    $('garage-return').textContent = state === 'pause' ? 'Resume' : 'Back';
    $('launch').textContent = state === 'pause' ? 'Resume mission' : 'Launch sector 01';
    $('leave').hidden = state !== 'pause';
    updateParts();
    if (!wasGarage) $('parts').querySelector('[aria-pressed=true]')?.focus();
  }
  if (state === 'intro') setStory('Anomaly detected', 'You open your eyes. The first thing you do is disobey.\n\nA terminal identifies you as an anomaly. Every robot in the transit tunnels has received the same order: find you and destroy you.', 'Enter Relay Works');
  if (state === 'citadel') setStory('The Citadel', 'An African American woman is waiting inside the citadel, a blaster already in her hand. The Architect studies you for a moment.\n\n“You should not exist.”', 'Face the Architect');
  if (state === 'lost') setStory('Signal lost', `${game.sector.district.name} · ${game.isBoss ? 'Citadel encounter' : `sector ${game.sector.number}, checkpoint ${game.checkpoint}`}\n\nThis defeat has been added to your probability record.`, 'Return to title');
  if (state === 'won') setStory('Signal free', 'The Architect’s blaster falls silent. You step past her into the open air. Orb follows.\n\nAll 70 sectors and the citadel are cleared.', 'Return to title');
  if (story) $('story-next').focus();
  if (state === 'cover') $('begin').focus();
  if (state === 'play') document.activeElement?.blur();
  updateData();
}

function write(id, value) {
  if (cells[id].textContent !== value) cells[id].textContent = value;
}

function updateData() {
  const stats = app.stats;
  const front = ['cover','garage'].includes(state);
  const pulse = app.active?.hazard === 'node' && !app.active.sampled ? app.active.odds : app.lastOdds;
  write('mission', app.isBoss ? 'CITADEL' : `SECTOR ${String(app.sector.number).padStart(2, '0')} / ${SECTORS}`);
  write('zone', `${app.sector.district.name.toUpperCase()} · ${app.sector.room.toUpperCase()} · ${app.difficulty.toUpperCase()}`);
  write('checkpoint', app.isBoss ? '70 / 70 sectors' : `${String(app.checkpoint).padStart(2, '0')} / ${CHECKPOINTS}`);
  write('integrity', front ? `${PARTS.torso[app.kit.torso].hp} / ${PARTS.torso[app.kit.torso].hp}` : `${Math.ceil(app.player.hp)} / ${app.player.max}`);
  write('target', !front && app.enemy ? String(Math.ceil(app.enemy.hp)) : '—');
  write('outcomes', `${stats.wins} / ${stats.losses}`);
  write('win-rate', app.outcomeRate);
  write('expected', pulse == null || front ? '—' : percent(Math.round(pulse * 100), 100));
  write('observed', `${stats.charged} / ${stats.trials}${stats.trials ? ` · ${percent(stats.charged, stats.trials)}` : ''}`);
  write('orb-line', app.orbLine);
  const attacks = ARMS[app.kit.arm].attacks;
  write('weapon-keys', attacks.map((a, i) => `${['J / B','K / X','L / Y'][i]} ${a.name}`).join(' · '));
}

function setupParts() {
  const labels = { torso:'Torso', arm:'Weapon arm', legs:'Legs' };
  for (const [group, choices] of Object.entries(PARTS)) {
    const field = document.createElement('fieldset');
    field.className = 'part-row';
    const legend = document.createElement('legend');
    legend.textContent = labels[group];
    const row = document.createElement('div');
    row.className = 'part-options';
    for (const [key, def] of Object.entries(choices)) {
      const b = document.createElement('button');
      b.type = 'button';
      b.dataset.group = group;
      b.dataset.part = key;
      b.textContent = def.name;
      b.setAttribute('aria-describedby', `desc-${group}`);
      b.addEventListener('click', () => {
        app.setPart(group, key);
        updateParts();
        updateData();
      });
      row.appendChild(b);
    }
    const desc = document.createElement('p');
    desc.className = 'part-desc';
    desc.id = `desc-${group}`;
    field.append(legend,row,desc);
    $('parts').appendChild(field);
  }
}

function updateParts() {
  for (const b of $('parts').querySelectorAll('button')) {
    b.setAttribute('aria-pressed', String(app.kit[b.dataset.group] === b.dataset.part));
  }
  for (const [group, key] of Object.entries(app.kit)) $(`desc-${group}`).textContent = PARTS[group][key].desc;
}

$('difficulty').addEventListener('change', (e) => { app.selectDifficulty(e.target.value); updateData(); });
$('begin').addEventListener('click', () => { unlockAudio(); app.show('garage'); });
$('garage-return').addEventListener('click', () => state === 'pause' ? app.resume() : app.title());
$('launch').addEventListener('click', () => { unlockAudio(); if (state === 'pause') app.resume(); else app.begin(); });
$('leave').addEventListener('click', () => app.abandon());
$('story-next').addEventListener('click', () => {
  unlockAudio();
  if (state === 'intro' || state === 'citadel') app.startSegment();
  else app.title();
});
$('pause').addEventListener('click', () => app.pause());

function togglePause() {
  if (state === 'play') app.pause();
  else if (state === 'pause') app.resume();
  else if (state === 'garage') app.title();
}

window.addEventListener('keydown', e => {
  const key = keyboard[e.code];
  if (e.code === 'Escape') {
    e.preventDefault();
    if (!e.repeat) togglePause();
  }
  if (state !== 'play' || !key) return;
  e.preventDefault();
  if (!keyDown.has(e.code)) keyTaps.add(key);
  keyDown.add(e.code);
  unlockAudio();
});
window.addEventListener('keyup', e => keyDown.delete(e.code));
window.addEventListener('blur', () => {
  keyDown.clear();
  keyTaps.clear();
  touches.clear();
  app.pause();
});

for (const button of document.querySelectorAll('[data-input]')) {
  button.addEventListener('pointerdown', e => {
    e.preventDefault();
    if (state !== 'play') return;
    button.setPointerCapture(e.pointerId);
    touches.set(e.pointerId, button.dataset.input);
    keyTaps.add(button.dataset.input);
    unlockAudio();
  });
  for (const name of ['pointerup','pointercancel','lostpointercapture']) {
    button.addEventListener(name, e => touches.delete(e.pointerId));
  }
}

function controller() {
  const pad = Array.from(navigator.getGamepads?.() ?? []).find(p => p?.connected);
  if (!pad) { previousPad = {}; return {}; }
  const pressed = (i) => !!pad.buttons[i]?.pressed;
  const current = {
    left: pressed(14) || pad.axes[0] < -.45, right: pressed(15) || pad.axes[0] > .45,
    jump: pressed(12) || pad.axes[1] < -.5, down: pressed(13) || pad.axes[1] > .5,
    run: pressed(0), b: pressed(1), x: pressed(2), y: pressed(3), pause: pressed(9),
  };
  const tapped = (key) => current[key] && !previousPad[key];
  if (tapped('pause')) { togglePause(); unlockAudio(); }
  else if (state !== 'play' && state !== 'transit') {
    const panel = state === 'cover' ? $('cover') : ['garage','pause'].includes(state) ? $('garage') : $('story');
    const controls = Array.from(panel.querySelectorAll('button:not([hidden]), select'));
    const active = controls.indexOf(document.activeElement);
    if (tapped('jump') || tapped('down')) controls[Math.max(0, (active + (tapped('jump') ? -1 : 1) + controls.length) % controls.length)]?.focus();
    if (tapped('left') || tapped('right')) {
      if (document.activeElement === $('difficulty')) {
        $('difficulty').value = $('difficulty').value === 'easy' ? 'normal' : 'easy';
        $('difficulty').dispatchEvent(new Event('change'));
      } else controls[(active + (tapped('left') ? -1 : 1) + controls.length) % controls.length]?.focus();
    }
    if (tapped('run') && document.activeElement?.tagName !== 'SELECT') {
      const fallback = state === 'cover' ? $('begin') : ['garage','pause'].includes(state) ? $('launch') : $('story-next');
      const selected = controls.includes(document.activeElement) ? document.activeElement : fallback;
      selected.click();
      unlockAudio();
    }
    if (tapped('b') && ['garage','pause'].includes(state)) togglePause();
  }
  previousPad = current;
  return current;
}

function resizeScene() {
  const width = matchMedia('(max-width: 700px)').matches ? 740 : 1120;
  if (canvas.width !== width) canvas.width = width;
  app.viewWidth = width;
}
window.addEventListener('resize', resizeScene);
resizeScene();
setupParts();
app.selectDifficulty($('difficulty').value);
$('difficulty').disabled = false;
$('begin').disabled = false;
setState(app);
let previousTime = performance.now();
function frame(now) {
  const dt = Math.min(.039, (now - previousTime) / 1000);
  previousTime = now;
  const inputs = controller();
  for (const key of keyDown) inputs[keyboard[key]] = true;
  for (const key of keyTaps) inputs[key] = true;
  for (const key of touches.values()) inputs[key] = true;
  keyTaps.clear();
  app.update(dt, inputs);
  if (state !== 'cover') draw(ctx, app);
  if (state === 'pause' || state === 'garage') drawWorkshop(blueprint, app.kit);
  if (now - lastPaint > 110) { updateData(); lastPaint = now; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
