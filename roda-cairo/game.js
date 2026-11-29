'use strict';

const $ = id => document.getElementById(id);
const canvas = $('game'), ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height;
const ground = 570;
const sections = [.13,.39,.64];
const population = 12;
const stride = 3.1;
const saveKey = 'roda.cairo.after-hours.v1';
const stageMusic = new Audio();
stageMusic.loop = true;
stageMusic.volume = .57;
stageMusic.preload = 'auto';
const clamp = (value, low, high) => Math.max(low, Math.min(value, high));
const direction = value => value < 0 ? -1 : 1;
const money = amount => 'E£ ' + amount.toLocaleString('en-EG');
const loadImage = url => {
  const image = new Image();
  image.src = url;
  return image;
};
const backgrounds = cairoStages.map((_, i) => loadImage('cairo-' + (i + 1) + '.webp'));
const rivals = loadImage('suits.webp');
const moves = [
  [['straight', 12]], [['low', 13]], [['high', 15]], [['vertical', 16]],
  [['lb-straight', 10], ['lb-high', 15]], [['rb-straight', 11], ['rb-high', 16]]
];
const actions = ['KeyZ','KeyX','KeyC','KeyV','KeyF','KeyG'];
const clips = Object.fromEntries(
  [...new Set(['idle','roll','hit','fall', ...moves.flat().map(([clip]) => clip)])]
    .map(key => [key, loadImage('/roda-amina/' + aminaFrames[key].file)])
);
const walk = loadImage('walk-grounded.webp');
const walkRects = Array.from({length:8}, (_, i) => [i%4*360,Math.floor(i/4)*360,360,360,180,350]);
const archetypes = {
  J: { row:0, health:25, speed:2.4, damage:8, wind:27, range:94, cash:12, name:'Lookout' },
  R: { row:1, health:32, speed:3.4, damage:9, wind:21, range:103, cash:18, name:'Runner' },
  H: { row:2, health:50, speed:1.9, damage:14, wind:37, range:115, cash:26, name:'Bruiser' },
  K: { row:3, health:33, speed:2.38, damage:14, wind:37, range:127, cash:29, name:'Knife enforcer', knife:true }
};

function freshSave() { return { stage:0, run:0, bank:0, claims:[], started:false, clear:false, continues:2, exhausted:false }; }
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
      clear:raw.clear===true,
      continues:Number.isInteger(raw.continues)?clamp(raw.continues,0,2):2,
      exhausted:raw.exhausted===true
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
let soundContext, soundLoading;
let audioCueNeeded = false;
const soundClips = {
  strike:['fx-strike.mp3',.55,.32], fall:['fx-fall.mp3',.43,.5],
  swing:['fx-swing.wav',.34], knife:['fx-knife.wav',.6],
  step:['fx-step.wav',.28], go:['fx-go.wav',.65], coin:['fx-coin.wav',.53]
};
const soundBuffers = new Map();
let status = 'loading';
let stageIndex = save.stage, segment = 0, stageTicks = 0, camera = 0;
let wave = [], drops = [], drinks = [], sparks = [], player, activeGate = null;
let boss = null, goPulse = 0, freeze = 0, shake = 0, lastBackdrop = null;
let bossSpawnAt = Infinity, reserveNumber = 0;
const patterns = {
  J:[['Quick jab',22,88,9,18,0],['Body blow',34,107,16,33,12],['Step-in punch',36,132,15,36,29]],
  R:[['Fast straight',20,98,11,19,11],['Cross punch',28,123,16,37,18],['Counter jab',18,95,9,23,0]],
  H:[['Heavy hook',38,124,19,38,5],['Driving punch',43,153,22,46,27],['Short jab',26,98,11,30,0]],
  K:[['Short slash',25,111,14,30,5],['Long lunge',45,162,22,49,33],['Quick thrust',20,123,13,29,13]]
};
const currentStage = () => cairoStages[stageIndex];
const stageLength = () => currentStage().length;
let lastHUD = '';
const opening = $('story-copy').textContent;

function effect(name) {
  if (!sound || !soundContext || soundContext.state !== 'running') return;
  const buffer = soundBuffers.get(name);
  if (!buffer) return;
  const source = soundContext.createBufferSource();
  const gain = soundContext.createGain();
  const [,volume,limit] = soundClips[name];
  source.buffer = buffer;
  gain.gain.value = volume;
  source.connect(gain).connect(soundContext.destination);
  source.start(0,0,Math.min(buffer.duration,limit ?? buffer.duration));
}

function paintSound() {
  $('music').setAttribute('aria-pressed',String(sound));
  $('music').textContent = audioCueNeeded && sound ? 'Enable sound' : sound ? 'Sound on' : 'Sound off';
}

function music() {
  if (!sound || status !== 'fight') { stageMusic.pause(); return; }
  if (!stageMusic.paused) return;
  stageMusic.play().then(() => { audioCueNeeded=false;paintSound(); }).catch(error => {
    if (error.name === 'NotAllowedError') { audioCueNeeded=true;paintSound(); }
    else if (error.name !== 'AbortError') console.warn('Cairo soundtrack unavailable',error);
  });
}

function unlockAudio() {
  const AudioContextType = window.AudioContext || window.webkitAudioContext;
  if (!sound || !AudioContextType) return;
  soundContext ??= new AudioContextType();
  if (soundContext.state !== 'running') soundContext.resume().catch(() => {});
  soundLoading ??= Promise.allSettled(Object.entries(soundClips).map(async ([name,[url]]) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(url);
    soundBuffers.set(name,await soundContext.decodeAudioData(await response.arrayBuffer()));
  }));
}

function signalGo() {
  goPulse = 120;
  if (soundBuffers.has('go')) effect('go');
  else soundLoading?.then(() => { if (goPulse > 0) effect('go'); });
}

function overlay(next, label, title, copy, primaryText, primary, secondaryText, secondary) {
  status = next;
  document.body.classList.remove('playing');
  $('overlay').classList.toggle('home',next === 'title');
  $('overlay').hidden = false;
  $('hud').hidden = true;
  $('chapter-note').hidden = true;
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
    canResume ? () => { if(save.exhausted) restartCheckpoint(); else startStage(save.stage); } : newRun,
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
  startStage(0);
}

function startStage(index, crossing = false, fromSection = 0) {
  const previous = crossing ? { index:stageIndex, camera, fade:36 } : null;
  const screenX = crossing ? player.x - camera : 190;
  const remaining = crossing ? Math.min(100,player.hp+22) : 100;
  const steps = crossing ? player.steps : 0;
  stageIndex = index;
  segment = fromSection;
  stageTicks = 0;
  updateClock();
  const startX = fromSection ? currentStage().length*(fromSection===3?.84:sections[fromSection])-166 : 190;
  camera = startX - screenX;
  lastBackdrop = previous;
  wave = [];drops = [];sparks = [];
  drinks = [.273,.535,.783].map(progress=>({ x:stageLength()*progress,y:ground }));
  activeGate = null;boss = null;freeze = 0;shake = 0;bossSpawnAt=Infinity;reserveNumber=0;
  save.stage = index; save.started = true; persist();
  player = { x:startX,y:ground,facing:1,hp:remaining,roll:0,rollX:1,stun:0,shield:0,attack:null,attackAge:0,hit:false,phase:-1,buffer:null,steps };
  $('chapter-label').textContent = 'STAGE ' + (index+1) + ' / ' + cairoStages.length + ' · ' + currentStage().district.toUpperCase();
  $('chapter-note').textContent = currentStage().name + ' — ' + currentStage().note;
  const selectedTrack = new URL(currentStage().music,location.href).href;
  if (stageMusic.src !== selectedTrack) stageMusic.src=selectedTrack;
  beginFight();
  signalGo();
}

function beginFight() {
  status = 'fight';
  document.body.classList.add('playing');
  $('overlay').hidden = true;
  $('hud').hidden = false;
  $('chapter-note').hidden = stageTicks>400;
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
    save.claims = [];
    startStage(stageIndex+1,true);
    return;
  }
  persist();
  effect('go');
  overlay('complete','CAMPAIGN COMPLETE','The city hears',
    'Amina rings the seventh bell. Instead of the broker’s speech, Cairo hears the vendors read their names from Lamia’s register. By sunrise, the auction is stopped. The first stall to reopen keeps a lamp lit for the last worker going home. You collected ' + money(save.run) + '.',
    'Return to title',showTitle);
}

function restartCheckpoint() {
  save.continues=2;
  save.exhausted=false;
  persist();
  startStage(save.stage);
}

function defeated(timedOut = false) {
  const reason = timedOut ? 'Time is up.' : 'Amina went down.';
  if (!save.continues) {
    save.exhausted=true;
    persist();
    overlay('loss','STAGE ' + (stageIndex+1),'Game over',
      reason+' Restart from the beginning of this stage with two new continues. Your Egyptian pounds stay banked.',
      'Restart stage',restartCheckpoint,'Main menu',showTitle);
    return;
  }
  const checkpoint = Math.min(segment,sections.length);
  save.continues--;
  persist();
  overlay('loss','STAGE ' + (stageIndex+1),'Continue?',
    reason+' Retry this section. You have '+save.continues+' '+(save.continues===1?'continue':'continues')+' after this one.',
    'Continue',() => startStage(stageIndex,false,checkpoint),'Main menu',showTitle);
}

$('primary').onclick = () => { unlockAudio(); firstAction?.(); };
$('secondary').onclick = () => { unlockAudio(); secondAction?.(); };
$('pause').onclick = togglePause;
$('music').onclick = () => {
  if (!audioCueNeeded || !sound) sound = !sound;
  audioCueNeeded = false;
  unlockAudio();music();paintSound();
};
window.addEventListener('pointerdown', () => { unlockAudio();music(); },{capture:true});
window.addEventListener('keydown', () => { unlockAudio();music(); },{capture:true});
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

function makeRival(type,i,isBoss) {
  const stats = archetypes[type];
  const health = isBoss ? 157+stageIndex*11 : stats.health + Math.floor(stageIndex*1.8);
  return {
    ...stats, type,
    name:isBoss ? currentStage().boss.name : stats.name,
    boss:isBoss, originalHealth:health, hp:health,
    x:player.x + 310 + (i%4)*79, y:ground, facing:-1, stun:0,
    attack:0, cooldown:33+i%4*11, moment:0, down:0,
    patternIndex:0, move:null, key:segment + '-' + i
  };
}

function beginWave(index) {
  const isBoss = index === sections.length;
  const threshold = stageLength() * (isBoss ? .84 : sections[index]);
  activeGate = { left:player.x - 145, right:threshold + 620, pending:[], ready:0, total:isBoss ? 1 : population };
  wave = [];
  if (isBoss) {
    boss = makeRival(currentStage().boss.type,0,true);
    wave.push(boss);
    bossSpawnAt=stageTicks+600;
    return;
  }
  const pattern = currentStage().waves[index];
  activeGate.pending = Array.from({length:population},(_,i) =>
    i%6===5 ? 'K' : pattern[(i+Math.floor(i/4))%pattern.length]);
  spawnGroup();
}

function spawnGroup() {
  if (!activeGate?.pending.length || stageTicks<activeGate.ready) return;
  const alive = wave.filter(enemy=>enemy.hp>0).length;
  if (alive>=4) return;
  const next = activeGate.total-activeGate.pending.length;
  wave.push(...activeGate.pending.splice(0,4-alive).map((type,i)=>makeRival(type,next+i,false)));
  activeGate.ready = stageTicks + 96;
}

function bossReinforcements() {
  if (!boss?.hp || stageTicks < bossSpawnAt) return;
  bossSpawnAt += 600;
  const open = 2-wave.filter(enemy=>enemy.hp>0&&!enemy.boss).length;
  for(let i=0;i<open;i++){
    const reserve=makeRival(i===0 ? 'R' : 'K',200+reserveNumber++,false);
    if (i===0) reserve.x=Math.max(activeGate.left,player.x-310);
    wave.push(reserve);
  }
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
    enemy.move = null;
    enemy.cooldown = enemy.boss ? 18 : 32;
    enemy.x += player.facing * (enemy.hp > 0 ? 16 : 31);
    burst(enemy.x,enemy.y-158,'#ffcb79',8);
    effect('strike');
    freeze=Math.max(freeze,3);shake=6;
    if (!enemy.hp) effect('fall');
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
  effect('swing');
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
    if (phase !== player.phase) { player.hit=false;player.phase=phase;if(phase>0)effect('swing'); }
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
  if (dx) {
    const previous = player.steps;
    player.x += dx * stride;
    player.walking = true;
    player.steps += stride;
    if (Math.floor(previous/69)!==Math.floor(player.steps/69)) effect('step');
  }
}

function fightEnemies() {
  for (const enemy of wave) {
    if (!enemy.hp) { enemy.down++;continue; }
    if (enemy.stun) { enemy.stun--;continue; }
    const x = player.x - enemy.x;
    enemy.facing = direction(x);
    const urgent = enemy.boss && enemy.hp < enemy.originalHealth*.48;
    const script = enemy.boss ? patterns[enemy.type] : null;
    const [label,wind,range,damage,recovery,lunge] = enemy.move ||
      (script ? script[enemy.patternIndex % script.length] : ['',enemy.wind,enemy.range,enemy.damage,37,0]);
    if (enemy.attack) {
      enemy.attack--;
      if (enemy.attack === 5 && lunge) enemy.x += enemy.facing*Math.min(lunge,Math.max(0,Math.abs(x)-53));
      if (enemy.attack === 5 && Math.abs(player.x-enemy.x)<range && !player.shield) {
        player.hp = Math.max(0,player.hp-damage);
        player.stun = 19;
        player.attack = null;
        player.buffer = null;
        freeze=3;shake=7;
        player.shield=37;
        burst(player.x,player.y-148,'#ff7165',12);
        effect('strike');
      }
      if (!enemy.attack) {
        enemy.cooldown=urgent?Math.max(14,recovery-8):recovery;
        enemy.move=null;
        enemy.patternIndex++;
      }
      continue;
    }
    if (enemy.cooldown) enemy.cooldown--;
    const insideX = Math.abs(x) < (range+lunge)*.79;
    const anotherAttack = wave.some(other=>other!==enemy&&other.attack>0&&other.facing===enemy.facing);
    if (insideX && !enemy.cooldown && !anotherAttack && !player.shield) {
      enemy.attack=urgent?Math.max(16,wind-7):wind;
      enemy.move=[label,wind,range,damage,recovery,lunge];
      effect(enemy.knife?'knife':'swing');
      continue;
    }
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
  drinks = drinks.filter(drink=>{
    if(Math.abs(drink.x-player.x)>36 || player.hp>=100) return true;
    player.hp=Math.min(100,player.hp+30);
    burst(drink.x,drink.y-26,'#a5f3c8',11);
    effect('coin');
    return false;
  });
  drops = drops.filter(drop => {
    if (Math.abs(drop.x-player.x)>53) return true;
    if (!save.claims.includes(drop.key)) {
      save.claims.push(drop.key);
      save.run += drop.value;
      save.bank += drop.value;
      persist();
      burst(drop.x,drop.y-15,'#ffe394',10);
      effect('coin');
    }
    return false;
  });
}

function updateClock() {
  const remaining = Math.max(0,currentStage().seconds-Math.floor(stageTicks/60));
  $('timer').textContent = Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
  $('timer').classList.toggle('urgent',remaining<=25);
  return remaining;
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
  const remaining = updateClock();
  $('continues').textContent = save.continues + (save.continues===1?' continue':' continues');
  if (!remaining) { defeated(true);tapped.clear();return; }
  if (freeze) { freeze--;return; }
  if (goPulse) goPulse--;
  if (shake) shake--;
  if (lastBackdrop && --lastBackdrop.fade<=0) lastBackdrop=null;
  if (stageTicks===400) $('chapter-note').hidden=true;
  movePlayer(dx);
  const upcoming = segment===sections.length ? .84 : sections[segment];
  if (!activeGate && upcoming && player.x>=stageLength()*upcoming) beginWave(segment);
  player.x = clamp(player.x,activeGate?.left ?? 94,activeGate?.right ?? stageLength());
  spawnGroup();
  bossReinforcements();
  fightEnemies();
  collect();
  if (!player.hp) { defeated();tapped.clear();return; }
  if (activeGate && !activeGate.pending.length && wave.every(enemy=>!enemy.hp&&enemy.down>25)) {
    activeGate=null;segment++;
    if (segment<=sections.length) player.hp=Math.min(100,player.hp+12);
    signalGo();
  }
  if (segment>sections.length && player.x>=stageLength()-85) {
    finishStage();tapped.clear();return;
  }
  camera += (clamp(player.x-W*.36,0,stageLength()-W+115)-camera)*.115;
  for (const spark of sparks) { spark.x+=spark.vx;spark.y+=spark.vy;spark.vy+=.27;spark.life--; }
  sparks=sparks.filter(spark=>spark.life>0);
  const left = activeGate ? activeGate.pending.length + wave.filter(enemy=>enemy.hp>0).length : 0;
  $('boss-hud').hidden = !(boss?.hp>0);
  if (boss?.hp>0) {
    $('boss-name').textContent = boss.name;
    $('boss-pattern').textContent = boss.move?.[0] || '';
    $('boss-health').max = boss.originalHealth;
    $('boss-health').value = boss.hp;
  }
  const head = [player.hp,save.run,segment,left,!!activeGate].join('|');
  if (head !== lastHUD) {
    $('health').value=player.hp;
    $('earned').textContent=money(save.run);
    $('wave').textContent=activeGate
      ? segment===sections.length ? 'BOSS BATTLE' : 'SECTION '+(segment+1)+' / 3 · '+left+' LEFT'
      : segment>sections.length ? 'EXIT →' : 'GO →';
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
    key='walk';index=Math.floor(player.steps/17.25)%walkRects.length;
  }
  const [sx,sy,w,h,ax,ay]=(key==='walk'?walkRects:aminaFrames[key].rects)[index];
  const x=player.x-camera, scale=1.01;
  shadow(x,player.y,43);
  ctx.save();ctx.translate(x,player.y);ctx.scale(player.facing,1);
  ctx.drawImage(key==='walk'?walk:clips[key],sx,sy,w,h,-ax*scale,-ay*scale,w*scale,h*scale);
  ctx.restore();
}

function drawEnemy(enemy) {
  if (!enemy.hp && enemy.down>27) return;
  const x=enemy.x-camera;
  const scale=enemy.boss?1.17:1.02;
  const frame=enemy.stun||!enemy.hp?3:enemy.attack&&enemy.attack<=11?2:enemy.attack?0:enemy.moment%26<13?1:0;
  shadow(x,enemy.y,36);
  ctx.save();
  if (!enemy.hp) ctx.globalAlpha=1-enemy.down/28;
  ctx.translate(x,enemy.y);
  ctx.scale(enemy.facing,1);
  ctx.drawImage(rivals,frame*300,enemy.row*300,300,300,-150*scale,-286*scale,300*scale,300*scale);
  ctx.restore();
  if (!enemy.hp) return;
  if (enemy.attack>11) {
    ctx.fillStyle=enemy.knife?'#ff7768':'#ffd096';ctx.beginPath();ctx.arc(x,enemy.y+9,6+enemy.attack*.22,0,Math.PI*2);ctx.fill();
  }
  if (enemy.boss || enemy.stun || enemy.attack) {
    const y=enemy.y-284*scale-12;
    ctx.fillStyle='#2b111c';ctx.fillRect(x-34,y,68,5);
    ctx.fillStyle=enemy.boss?'#ff9174':'#f5cd83';ctx.fillRect(x-34,y,68*enemy.hp/enemy.originalHealth,5);
    if (enemy.boss) { ctx.textAlign='center';ctx.font='bold 15px Arial';ctx.fillStyle='#ffdfac';ctx.fillText(enemy.name,x,y-7); }
  }
}

function drawBackdrop(index,scroll) {
  const image = backgrounds[index];
  if (!image.naturalWidth) return;
  const tileWidth = 1770;
  const shift = clamp(scroll*.30,0,tileWidth*2-W);
  ctx.drawImage(image,-shift,0,tileWidth,H);
  ctx.save();
  ctx.translate(tileWidth*2-shift,0);
  ctx.scale(-1,1);
  ctx.drawImage(image,0,0,tileWidth,H);
  ctx.restore();
}

function draw() {
  ctx.fillStyle='#24191f';ctx.fillRect(0,0,W,H);
  drawBackdrop(stageIndex,camera);
  if (lastBackdrop) {
    ctx.globalAlpha=lastBackdrop.fade/36;
    drawBackdrop(lastBackdrop.index,lastBackdrop.camera);
    ctx.globalAlpha=1;
  }
  const shade=ctx.createLinearGradient(0,0,0,H);
  shade.addColorStop(0,'#1a0d17ad');shade.addColorStop(.25,'#160c1600');shade.addColorStop(1,'#1e101b74');
  ctx.fillStyle=shade;ctx.fillRect(0,0,W,H);
  if (!player) return;
  ctx.save();
  if (shake) ctx.translate(Math.sin(stageTicks*2)*shake,0);
  for (const drink of drinks) {
    const x=drink.x-camera,y=drink.y;
    ctx.fillStyle='#19342c';ctx.fillRect(x-8,y-35,16,30);
    ctx.fillStyle='#b2f3cc';ctx.fillRect(x-5,y-31,10,22);
    ctx.fillStyle='#ffe8a0';ctx.fillRect(x-5,y-40,10,8);
    ctx.fillStyle='#22422f';ctx.fillRect(x-5,y-24,10,7);
  }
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
  ctx.restore();
  if (!activeGate) {
    const pulse = goPulse ? 10*Math.sin(goPulse*.18) : 0;
    ctx.fillStyle='#27121bea';ctx.fillRect(W-174,ground+36,142,46);
    ctx.strokeStyle='#f1bc73';ctx.strokeRect(W-174,ground+36,142,46);
    ctx.textAlign='center';ctx.font='900 27px Arial';ctx.fillStyle='#ffdb9c';
    ctx.fillText('GO →',W-103+pulse,ground+68);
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
