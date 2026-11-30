'use strict';

const canvas = document.querySelector('#preview');
const ctx = canvas.getContext('2d');
let tick = 0;

const buttons = ['A', 'B', 'X', 'Y', 'LB', 'RB'];
function attackPreview(slot, crouched, label) {
  const move = mestreCurtis.move(slot, crouched);
  return {
    label,
    description: move.name,
    length: move.start + move.active + move.end,
    sample(player, frame) { player.attack = slot; player.attackCrouched = crouched; player.at = frame; }
  };
}
const standing = buttons.map((button, slot) => attackPreview(slot, false, button));
const sweep = attackPreview(0, true, 'Down + any attack');
const movement = [
  {label:'Ginga', length:52, sample() {}},
  {label:'Deep crouch', length:40, sample(player) { player.crouch = true; }},
  {label:'Guard', length:40, sample(player) { player.block = true; }},
  {label:'Low guard', length:40, sample(player) { player.block = player.crouch = player.guardStun = true; }},
  {label:'Jump', length:38, sample(player, frame) {
    player.takeoff = frame < 4 ? 4-frame : 0;
    if (frame >= 4 && frame < 32) player.y = 85*Math.sin((frame-4)/28*Math.PI);
    player.landing = frame >= 32 ? 38-frame : 0;
  }},
  ...[1,-1].map(direction => ({
    label: direction === 1 ? 'Forward roll' : 'Backward roll',
    length:28,
    sample(player, frame) {
      player.rollTime = Math.max(0,24-frame);
      player.rollDirection = direction;
      player.x += direction * (Math.min(24,frame)-12)*5;
    }
  }))
];
const reactions = [
  ...['High','Mid','Low'].map(level => ({
    label: level+' hit',
    length:27,
    sample(player,frame) {
      player.hitAt = 0;
      player.stun = Math.max(0,24-frame);
      player.impactKind = level.toLowerCase();
    }
  })),
  {label:'Sit down', name:'Seated knockdown', length:55,
    sample(player,frame) { player.hitAt=0; player.down=Math.max(0,50-frame); }},
  {label:'Seated KO', length:55,
    sample(player) { player.hitAt=0; player.down=999; player.hp=0; }}
];

const label = document.querySelector('#move-name');
const sequence = document.querySelector('#sequence');
const play = document.querySelector('#pause');
const replay = document.querySelector('#replay');
const nextFrame = document.querySelector('#next-frame');
const speed = document.querySelector('#speed');
const library = document.querySelector('#library');
let current;
let chosen;
let time = 0;
let previous;
let playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;

function render() {
  if (!current) return;
  ctx.setTransform(1,0,0,1,0,0);
  ctx.fillStyle='#233636';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle='#172323';
  ctx.fillRect(0,376,canvas.width,canvas.height-376);
  const frame = Math.min(current.length - 1, Math.floor(time));
  tick = frame;
  const player = {x:365,y:0,dir:1,hp:100,down:0,stun:0,attack:null,hitAt:-100};
  current.sample(player,frame);
  ctx.translate(0,-214);
  mestreCurtis.draw(player);
}
function select(clip, button) {
  chosen?.setAttribute('aria-pressed','false');
  chosen = button;
  chosen.setAttribute('aria-pressed','true');
  current = clip;
  label.textContent = clip.name || clip.label;
  sequence.textContent = clip.description || '';
  time = 0;
  render();
}
for (const [title,clips] of [
  ['Standing combos',standing],['Crouching attack',[sweep]],
  ['Movement and guard',movement],['Hit and knockdown reactions',reactions]
]) {
  const group = document.createElement('section');
  group.className = 'group';
  const heading = document.createElement('h2');
  heading.textContent = title;
  const choices = document.createElement('div');
  choices.className = 'choices';
  group.append(heading,choices);
  library.append(group);
  for (const clip of clips) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = clip.label;
    button.setAttribute('aria-label',clip.name || clip.label);
    button.setAttribute('aria-pressed','false');
    button.disabled = true;
    button.onclick = () => select(clip,button);
    choices.append(button);
  }
}

function frame(now) {
  const dt = Math.min(80,now-(previous??now));
  previous = now;
  if (playing) {
    time = (time + dt*.06*Number(speed.value))%(current.length+30);
    render();
  }
  requestAnimationFrame(frame);
}
function playback(enabled) {
  playing = enabled;
  play.textContent = playing ? 'Pause' : 'Play';
}
mestreCurtis.ready.then(ok => {
  if (!ok) { label.textContent='Could not load the sprites. Reload to retry.';return; }
  for (const button of document.querySelectorAll('button')) button.disabled = false;
  library.querySelector('[aria-label="Ginga"]').click();
  playback(playing);
  play.onclick = () => playback(!playing);
  replay.onclick = () => { time=0;playback(true);render(); };
  nextFrame.onclick = () => { playback(false);time=(Math.min(Math.floor(time),current.length-1)+1)%current.length;render(); };
  requestAnimationFrame(frame);
});
