'use strict';

const $ = id => document.getElementById(id);
const canvas = $('game'), ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;
const ground = 570;
const distanceGates = [545, 1500, 2455];
const saveKey = 'roda.cairo.after-hours.v1';
const stageMusic = new Audio('/roda-amina/stage-music.mp3');
stageMusic.loop = true;
stageMusic.volume = .34;
const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
const direction = value => value < 0 ? -1 : 1;
const money = amount => 'E£ ' + amount.toLocaleString('en-EG');
const loadImage = url => {
  const image = new Image();
  image.src = url;
  return image;
};
const backgrounds = cairoStages.map((_, i) => loadImage('cairo-' + (i + 1) + '.webp'));
const rivals = loadImage('rivals.webp');
const moves = [
  [['straight', 12]], [['low', 13]], [['high', 15]], [['vertical', 16]],
  [['lb-straight', 10], ['lb-high', 15]], [['rb-straight', 11], ['rb-high', 16]]
];
const actions = ['KeyZ','KeyX','KeyC','KeyV','KeyF','KeyG'];
const clips = Object.fromEntries(
  [...new Set(['idle','roll','hit','fall', ...moves.flat().map(([clip]) => clip)])]
    .map(key => [key, loadImage('/roda-amina/' + aminaFrames[key].file)])
);
const walk = loadImage('walk.webp');
const walkRects = Array.from({length:8}, (_, i) => [i%4*360,Math.floor(i/4)*360,360,360,180,350]);
const archetypes = {
  J: { row:0, health:25, speed:2.4, damage:8, wind:27, range:94, cash:12, name:'Lookout' },
  R: { row:1, health:32, speed:3.4, damage:9, wind:21, range:103, cash:18, name:'Runner' },
  H: { row:2, health:50, speed:1.9, damage:14, wind:37, range:115, cash:26, name:'Bruiser' },
  K: { row:3, health:95, speed:2.55, damage:15, wind:29, range:133, cash:48, name:'Enforcer' }
};

function freshSave() { return { stage:0, run:0, bank:0, claims:[], started:false, clear:false }; }
function readSave() {
  try {
    const raw = JSON.parse(localStorage.getItem(saveKey));
    if (!raw || !Number.isInteger(raw.stage) || !Array.isArray(raw.claims)) return freshSave();
    return {
      stage:clamp(raw.stage,0,cairoStages.length-1),
      run: Math.max(0,Number(raw.run)||0),
      bank: Math.max(0,Number(raw.bank)||0),
      claims:raw.claims.filter(x=>typeof x==='string'),
      started:raw.started===true,
      clear:raw.clear===true
    };
  } catch { return freshSave(); }
}

let save = readSave();
function persist() {
  try { localStorage.setItem(saveKey,JSON.stringify(save)); } catch {}
}

const keys = new Set();
const tapped = new Set();
const padHeld = new Set();
const touchHeld = new Map();
let firstAction = null;
let secondAction = null;
let sound = true;
let padWasConnected = false;
let soundContext;
let status = 'loading';
let stageIndex = save.stage, segment = 0, stageTicks = 0, camera = 0;
let wave = [], drops = [], sparks = [], player, activeGate = null;
let lastHUD = '';
const opening = $('story-copy').textContent;

function effect(frequency, duration = .09) {
  if (!sound || !soundContext || soundContext.state !== 'running') return;
  const oscillator = soundContext.createOscillator(), gain = soundContext.createGain();
  const now = soundContext.currentTime;
  oscillator.type = 'triangle';
  oscillator.frequency.setValueAtTime(frequency, now);
  oscillator.frequency.exponentialRampToValueAtTime(Math.max(28, frequency * .57), now + duration);
  gain.gain.setValueAtTime(.075, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + duration);
  oscillator.connect(gain).connect(soundContext.destination);
  oscillator.start(now);
  oscillator.stop(now + duration);
}

function music() {
  if (!sound || status !== 'fight') { stageMusic.pause(); return; }
  stageMusic.play().catch(() => {});
}

function unlockAudio() {
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (sound && AudioContextType) {
    soundContext ??= new AudioContextType();
    soundContext.resume().catch(() => {});
  }
}

function overlay(next, label, title, copy, primaryText, primary, secondaryText, secondary) {
  status = next;
  document.body.classList.remove('playing');
  $('overlay').classList.toggle('home',next === 'title');
  $('overlay').hidden = false;
  $('hud').hidden = true;
  $('pause').disabled = next !== 'pause';
  $('pause').textContent = next === 'pause' ? 'Resume' : 'Pause';
  $('story-label').textContent = label;
  $('story-title').textContent = title;
  $('story-copy').textContent = copy;
  $('lifetime').hidden = next !== 'title' || !save.bank;
  $('lifetime').textContent = money(save.bank) + ' banked';
  $('primary').textContent = primaryText;
  $('primary').disabled = false;
  $('secondary').hidden = !secondary;
  if (secondary) $('secondary').textContent = secondaryText;
  firstAction = primary;
  secondAction = secondary;
  music();
}

function showTitle() {
  $('chapter-label').textContent = 'CAIRO AFTER HOURS';
  const canResume = save.started && !save.clear;
  overlay('title','AMINA DJINN RETURNS','The Seventh Bell',opening,
    canResume ? 'Continue · Stage ' + (save.stage+1) : 'Start campaign',
    canResume ? () => briefing(save.stage) : newRun,
    canResume ? 'New campaign' : '', canResume ? confirmNewRun : null);
}

function confirmNewRun() {
  overlay('confirm','NEW CAMPAIGN','Start over?',
    'Start again at Khan el-Khalili. Your total Egyptian-pound earnings stay saved.',
    'Start new campaign',newRun,'Back',showTitle);
}

function newRun() {
  save = { ...freshSave(), started:true, bank:save.bank };
  persist();
  briefing(0);
}

function briefing(index) {
  stageIndex = index;
  stageTicks = 0;
  camera = 0;
  player = null;
  wave = [];drops = [];sparks = [];
  const stage = cairoStages[index];
  $('chapter-label').textContent = 'STAGE ' + (index + 1) + ' / ' + cairoStages.length + ' · ' + stage.district.toUpperCase();
  overlay('briefing',stage.district,'Stage ' + (index+1) + ' · ' + stage.name,stage.note,
    'Enter stage',() => startStage(index),'Main menu',showTitle);
}

function startStage(index) {
  stageIndex = index;
  segment = 0;
  stageTicks = 0;
  camera = 0;
  wave = [];drops = [];sparks = [];
  activeGate = null;
  save.stage = index; save.started = true; persist();
  player = { x:190,y:ground,facing:1,hp:100,roll:0,rollX:1,stun:0,shield:0,attack:null,attackAge:0,hit:false,phase:-1,buffer:null };
  beginFight();
}

function beginFight() {
  status = 'fight';
  document.body.classList.add('playing');
  $('overlay').hidden = true;
  $('hud').hidden = false;
  $('pause').disabled = false;
  $('pause').textContent = 'Pause';
  lastHUD = '';
  music();
}

function togglePause() {
  if (status === 'fight') {
    overlay('pause','STAGE ' + (stageIndex+1),'Paused','This stage resumes from the current fight.',
      'Resume',beginFight,'Main menu',showTitle);
  } else if (status === 'pause') beginFight();
}

function finishStage() {
  const last = stageIndex + 1 === cairoStages.length;
  save.clear = last;
  if (!last) {
    save.stage = stageIndex + 1;
    save.claims = [];
  }
  persist();
  if (last) {
    overlay('complete','CAMPAIGN COMPLETE','The city hears',
      'Amina rings the seventh bell. Instead of the broker’s speech, Cairo hears the vendors read their names from Lamia’s register. By sunrise, the auction is stopped. The first stall to reopen keeps a lamp lit for the last worker going home. You collected ' + money(save.run) + '.',
      'Return to title',showTitle);
    effect(560,.27);
  } else {
    overlay('clear','STAGE CLEAR',cairoStages[stageIndex].name,
      money(save.run) + ' collected this campaign. Walk over cash drops before leaving each stage.',
      'Next stage',() => briefing(save.stage),'Main menu',showTitle);
    effect(390,.19);
  }
}

function defeated() {
  overlay('loss','STAGE ' + (stageIndex+1),'Back on your feet',
    'Try the stage again. Your Egyptian pounds are banked.',
    'Retry stage',() => startStage(stageIndex),'Main menu',showTitle);
}

$('primary').onclick = () => { unlockAudio(); firstAction?.(); };
$('secondary').onclick = () => { unlockAudio(); secondAction?.(); };
$('pause').onclick = togglePause;
$('music').onclick = () => {
  sound = !sound;
  $('music').setAttribute('aria-pressed',String(sound));
  $('music').textContent = sound ? 'Music on' : 'Music off';
  unlockAudio(); music();
};
$('fullscreen').hidden = !document.fullscreenEnabled;
$('fullscreen').onclick = () => $('screen').requestFullscreen?.().catch(() => {});

const relevantKeys = new Set([...actions,'ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Space','Escape','Enter','KeyP']);
window.addEventListener('keydown', event => {
  if (!relevantKeys.has(event.code) || (event.code === 'Enter' && event.target.closest?.('button,a'))) return;
  event.preventDefault();
  if (!keys.has(event.code)) tapped.add(event.code);
  keys.add(event.code);
});
window.addEventListener('keyup', event => keys.delete(event.code));
window.addEventListener('blur', () => {
  keys.clear(); tapped.clear(); touchHeld.clear();
  if (status === 'fight') togglePause();
});
document.querySelectorAll('[data-input]').forEach(button => {
  const code = button.dataset.input;
  button.onpointerdown = event => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    touchHeld.set(event.pointerId,code);
    tapped.add(code);unlockAudio();
  };
  button.onlostpointercapture = event => touchHeld.delete(event.pointerId);
});

function gamepad() {
  const pad = [...(navigator.getGamepads?.() || [])].find(p => p?.connected);
  const current = new Set();
  if (pad) {
    const buttons = [0,1,2,3,4,5,7,9,14,15];
    const mapped = [...actions,'Space','Enter','ArrowLeft','ArrowRight'];
    buttons.forEach((index,i) => { if (pad.buttons[index]?.pressed) current.add(mapped[i]); });
    const [x] = pad.axes;
    if (x > .35) current.add('ArrowRight');
    if (x < -.35) current.add('ArrowLeft');
  }
  for (const key of current) if (!padHeld.has(key)) tapped.add(key);
  if (!pad && padWasConnected && status === 'fight' && !keys.size && !touchHeld.size) togglePause();
  padWasConnected = Boolean(pad);
  padHeld.clear();
  for (const key of current) padHeld.add(key);
}

function beginWave(index) {
  const types = cairoStages[stageIndex].waves[index];
  activeGate = { left:player.x - 150, right:distanceGates[index] + 570 };
  wave = [...types].map((type,i) => {
    const stats = archetypes[type];
    const boss = type === 'K' && index === 2 && i === types.length-1 && cairoStages[stageIndex].boss;
    const health = stats.health + stageIndex * 2 + (boss ? 25 + stageIndex*3 : 0);
    return {
      type, ...stats, name: boss || (type === 'K' ? 'Floor captain' : stats.name), boss,
      originalHealth:health, hp:health, x:player.x + 283 + i * 83,
      y:ground, facing:-1, stun:0, attack:0, cooldown:33+i*12,
      moment:0, down:0, key:segment + '-' + i
    };
  });
}

function burst(x,y,color,n) {
  for (let i=0;i<n;i++) sparks.push({x,y,color,life:13+Math.random()*11,vx:(Math.random()-.5)*7,vy:-2-Math.random()*5});
}

function strike(key, damage) {
  const frame = aminaFrames[key];
  const range = frame.reach * .76;
  for (const enemy of wave) {
    if (enemy.hp <= 0) continue;
    const span = (enemy.x-player.x)*player.facing;
    if (span < -24 || span > range) continue;
    enemy.hp = Math.max(0,enemy.hp-damage);
    enemy.stun = 20;
    enemy.attack = 0;
    enemy.cooldown = 32;
    enemy.x += player.facing * (enemy.hp > 0 ? 16 : 31);
    burst(enemy.x,enemy.y-158,'#ffcb79',8);
    effect(153);
    if (!enemy.hp && !save.claims.includes(enemy.key)) {
      drops.push({ x:enemy.x, y:enemy.y, value:enemy.cash + (enemy.boss ? 55 : 0), key:enemy.key });
    }
  }
}

function beginAttack(slot) {
  player.attack = moves[slot];
  player.attackAge = 0;
  player.phase = -1;
  player.hit = false;
}

function movePlayer(dx) {
  const action = actions.findIndex(key=>tapped.has(key));
  player.shield = Math.max(0,player.shield-1);
  player.walking = false;
  if (player.stun) { player.stun--; return; }
  if (player.roll) {
    player.roll--;
    const distance = Math.sin(Math.PI * (1-player.roll/24)) * 10;
    player.x += player.rollX * distance;
    return;
  }
  if (player.attack) {
    player.attackAge++;
    if (action >= 0 && player.attackAge > 9) player.buffer = action;
    const phase = Math.floor(player.attackAge/18);
    if (phase >= player.attack.length) {
      player.attack = null;
      if (player.buffer !== null) {
        const next = player.buffer;
        player.buffer = null;
        beginAttack(next);
      }
      return;
    }
    if (phase !== player.phase) { player.hit=false; player.phase=phase; }
    if (!player.hit && player.attackAge % 18 >= 9) {
      const [key, damage] = player.attack[phase];
      strike(key,damage);
      player.hit=true;
    }
    return;
  }
  if (dx) player.facing = direction(dx);
  if (action >= 0) { beginAttack(action); return; }
  if (tapped.has('Space')) {
    player.roll = 24; player.rollX = dx || player.facing;
    player.shield = 22; return;
  }
  player.x += dx * 5.1;
  if (dx) {
    player.walking = true;
    player.steps = (player.steps || 0) + Math.abs(dx * 5.1);
  }
}

function fightEnemies() {
  for (const enemy of wave) {
    if (!enemy.hp) { enemy.down++;continue; }
    if (enemy.stun) { enemy.stun--;continue; }
    const x = player.x - enemy.x;
    enemy.facing = direction(x);
    const urgent = enemy.boss && enemy.hp < enemy.originalHealth*.48;
    const wind = urgent ? enemy.wind-9 : enemy.wind;
    if (enemy.attack) {
      enemy.attack--;
      if (enemy.attack === 5 && Math.abs(x)<enemy.range && !player.shield) {
        player.hp = Math.max(0,player.hp-enemy.damage);
        player.stun = 19;
        player.attack = null;
        player.buffer = null;
        player.x+=enemy.facing*28;
        player.shield=37;
        burst(player.x,player.y-148,'#ff7165',12);
        effect(92,.16);
      }
      if (!enemy.attack) enemy.cooldown=urgent?21:37;
      continue;
    }
    if (enemy.cooldown) enemy.cooldown--;
    const insideX = Math.abs(x) < enemy.range*.82;
    if (insideX && !enemy.cooldown) { enemy.attack=wind; continue; }
    const speed = enemy.speed * (urgent?1.25:1);
    if (!insideX) { enemy.x += enemy.facing * speed; enemy.moment++; }
  }
  for (let i=0;i<wave.length;i++) {
    const a=wave[i];
    if (!a.hp) continue;
    for (let j=i+1;j<wave.length;j++) {
      const b=wave[j];
      if (b.hp && Math.abs(a.x-b.x)<44) {
        const push=direction(b.x-a.x)*2.2;
        b.x+=push;a.x-=push;
      }
    }
  }
}

function collect() {
  drops = drops.filter(drop => {
    if (Math.abs(drop.x-player.x)>53) return true;
    if (!save.claims.includes(drop.key)) {
      save.claims.push(drop.key);
      save.run += drop.value;
      save.bank += drop.value;
      persist();
      burst(drop.x,drop.y-15,'#ffe394',10);
      effect(680,.13);
    }
    return false;
  });
}

function update() {
  gamepad();
  if (status !== 'fight') {
    if (tapped.has('Enter') || tapped.has('KeyZ')) { unlockAudio(); firstAction?.(); }
    if (tapped.has('Escape')) { if (secondAction) secondAction(); else if (status === 'pause') beginFight(); }
    tapped.clear();return;
  }
  if (tapped.has('Escape')||tapped.has('Enter')||tapped.has('KeyP')) {
    togglePause();tapped.clear();return;
  }
  const held = new Set([...keys,...padHeld,...touchHeld.values()]);
  const dx = Number(held.has('ArrowRight'))-Number(held.has('ArrowLeft'));
  stageTicks++;
  movePlayer(dx);
  if (!activeGate && segment < distanceGates.length && player.x >= distanceGates[segment]) beginWave(segment);
  player.x = clamp(player.x,activeGate?.left ?? 94,activeGate?.right ?? 3200);
  fightEnemies();
  collect();
  if (!player.hp) { defeated();tapped.clear();return; }
  if (activeGate && wave.every(enemy=>!enemy.hp&&enemy.down>25)) {
    activeGate=null;segment++;
  }
  if (segment >= distanceGates.length && player.x >= 3140) finishStage();
  camera += (clamp(player.x - W*.36,0,3200-W+105)-camera)*.14;
  for (const spark of sparks) { spark.x+=spark.vx;spark.y+=spark.vy;spark.vy+=.27;spark.life--; }
  sparks=sparks.filter(spark=>spark.life>0);
  const head = player.hp+'|'+save.run+'|'+segment+'|'+!!activeGate;
  if (head !== lastHUD) {
    $('health').value=player.hp;
    $('earned').textContent=money(save.run);
    $('wave').textContent=activeGate?'WAVE '+(segment+1)+' / 3':segment>=3?'EXIT →':'MOVE RIGHT →';
    lastHUD=head;
  }
  tapped.clear();
}

function shadow(x,y,width) {
  ctx.fillStyle='#200c1680';
  ctx.beginPath();ctx.ellipse(x,y,width,11,0,0,Math.PI*2);ctx.fill();
}

function drawPlayer() {
  let key='idle', index=0;
  if (!player.hp) { key='fall';index=3; }
  else if (player.stun) { key='hit';index=clamp(Math.floor((19-player.stun)/5),0,3); }
  else if (player.roll) { key='roll';index=clamp(Math.floor((24-player.roll)*10/24),0,9); }
  else if (player.attack) {
    key=player.attack[Math.floor(player.attackAge/18)][0];
    index=Math.floor((player.attackAge%18)/4.5);
  } else if (player.walking) {
    key='walk';index=Math.floor(player.steps/15)%walkRects.length;
  }
  const [sx,sy,w,h,ax,ay]=(key==='walk'?walkRects:aminaFrames[key].rects)[index];
  const x=player.x-camera, scale=.78;
  shadow(x,player.y,43);
  ctx.save();ctx.translate(x,player.y);ctx.scale(player.facing,1);
  ctx.drawImage(key==='walk'?walk:clips[key],sx,sy,w,h,-ax*scale,-ay*scale,w*scale,h*scale);
  ctx.restore();
}

function drawEnemy(enemy) {
  if (!enemy.hp && enemy.down>27) return;
  const x=enemy.x-camera;
  const scale=enemy.boss?.94:.82;
  const frame=enemy.stun||!enemy.hp?3:enemy.attack&&enemy.attack<=11?2:enemy.attack?0:enemy.moment%18<9?1:0;
  shadow(x,enemy.y,36);
  ctx.save();
  if (!enemy.hp) ctx.globalAlpha=1-enemy.down/28;
  ctx.translate(x,enemy.y);
  ctx.scale(enemy.facing,1);
  ctx.drawImage(rivals,frame*300,enemy.row*300,300,300,-150*scale,-286*scale,300*scale,300*scale);
  ctx.restore();
  if (!enemy.hp) return;
  if (enemy.attack>11) {
    ctx.fillStyle='#ffd096';ctx.beginPath();ctx.arc(x,enemy.y+9,6+enemy.attack*.22,0,Math.PI*2);ctx.fill();
  }
  if (enemy.boss || enemy.stun || enemy.attack) {
    const y=enemy.y-284*scale-12;
    ctx.fillStyle='#2b111c';ctx.fillRect(x-34,y,68,5);
    ctx.fillStyle=enemy.boss?'#ff9174':'#f5cd83';ctx.fillRect(x-34,y,68*enemy.hp/enemy.originalHealth,5);
    if (enemy.boss) { ctx.textAlign='center';ctx.font='bold 15px Arial';ctx.fillStyle='#ffdfac';ctx.fillText(enemy.name,x,y-7); }
  }
}

function draw() {
  const image = backgrounds[stageIndex];
  ctx.fillStyle='#24191f';ctx.fillRect(0,0,W,H);
  if (image.naturalWidth) {
    const offset=clamp(camera*.19,0,330);
    ctx.drawImage(image,-offset,0,W+330,H);
  }
  const shade=ctx.createLinearGradient(0,0,0,H);
  shade.addColorStop(0,'#1a0d17ad');shade.addColorStop(.25,'#160c1600');shade.addColorStop(1,'#1e101b74');
  ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
  if (!player) return;
  for (const drop of drops) {
    const x=drop.x-camera,y=drop.y-10+Math.sin(stageTicks*.17)*5;
    ctx.fillStyle='#351927';ctx.fillRect(x-27,y-10,54,20);
    ctx.strokeStyle='#fdcc75';ctx.lineWidth=1.5;ctx.strokeRect(x-27,y-10,54,20);
    ctx.fillStyle='#ffdfa1';ctx.textAlign='center';ctx.font='bold 13px Arial';ctx.fillText(money(drop.value),x,y+4);
  }
  for (const entity of [...wave,player].sort((a,b)=>a.y-b.y)) {
    if (entity===player) drawPlayer();else drawEnemy(entity);
  }
  for (const spark of sparks) {
    ctx.globalAlpha=clamp(spark.life/14,0,1);ctx.fillStyle=spark.color;ctx.fillRect(spark.x-camera,spark.y,5,5);
  }
  ctx.globalAlpha=1;
  if (!activeGate) {
    ctx.textAlign='right';ctx.font='bold 18px Arial';ctx.fillStyle='#ffdb9c';
    ctx.fillText(segment>=3?'STAGE EXIT →':'GO →',W-35,H-27);
  }
}

let last = 0, carry = 0;
function frame(time) {
  carry += Math.min(time-last,68);
  last=time;
  while (carry >= 1000/60) {
    update();
    carry-=1000/60;
  }
  draw();
  requestAnimationFrame(frame);
}

Promise.all([rivals,walk,...backgrounds,...Object.values(clips)].map(image=>image.decode()))
  .then(() => { showTitle();requestAnimationFrame(frame); })
  .catch(error => {
    $('primary').textContent='Reload to retry';
    $('primary').disabled=false;
    firstAction=()=>location.reload();
    console.error('Cairo artwork failed to load',error);
  });
