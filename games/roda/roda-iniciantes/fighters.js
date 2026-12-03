(() => {
  'use strict';

  const assetRoot = new URL('.', document.currentScript.src);
  const definitions = [
    {id:30, name:'Janaína', accent:'#65b87a', height:171, speed:3.3, windup:15, recovery:23, reach:144,
      chains:['bf','rb','fb','br','rf','fr'], pause:65, breath:218},
    {id:31, name:'Marina', accent:'#c1c5cc', height:174, speed:3.65, windup:12, recovery:26, reach:153,
      chains:['fb','br','rf','fr','rb','bf'], pause:51, breath:228},
    {id:32, name:'Catarina', accent:'#658ae3', height:168, speed:2.95, windup:18, recovery:22, reach:147,
      chains:['rf','bf','fr','rb','fb','br'], pause:72, breath:211},
    {id:33, name:'Taís', accent:'#d29d61', height:175, speed:3.8, windup:14, recovery:25, reach:150,
      chains:['br','fr','rb','bf','fb','rf'], pause:57, breath:224}
  ];
  const techniques = {b:'bencao', f:'frente', r:'rasteira'};
  const lowTechniques = {b:'lowpush', f:'lowback', r:'rasteira'};
  // Atlas-measured forward kick extents, in source pixels, relative to the shared foot anchor.
  // Add the opposing hurtbox margin in world pixels, rather than testing only centre distance.
  const kickExtent = {30:{b:152,f:159,r:180},31:{b:150,f:157,r:188},32:{b:173,f:152,r:184},33:{b:165,f:146,r:186}};
  function phaseRange(id, letter, crouching) {
    return Math.round(kickExtent[id][letter] * spriteScale(id) + 38 - (crouching && letter !== 'r' ? 12 : 0));
  }
  const attackPose = {bencao:3, frente:4, rasteira:5, lowpush:3, lowback:4};
  // Hold the entry and the planted recovery. Travel happens through the
  // shoulder roll, rather than carrying through to the ready stance.
  const rollTimeline = [
    {tick:0, x:0}, {tick:5, x:0}, {tick:10, x:25},
    {tick:16, x:74}, {tick:22, x:96}, {tick:28, x:96}
  ];
  const rollDuration = rollTimeline.at(-1).tick;
  // Bendita and Femur use 331 px of standing art for a 172 cm fighter.
  const atlasStandingHeight = 268;
  const worldStandingHeight = 331;
  const crouchingMoves = new Map();
  const ids = definitions.map(({id}) => id);
  const byId = new Map(definitions.map(fighter => [fighter.id, fighter]));
  function spriteScale(id) {
    return worldStandingHeight / atlasStandingHeight * byId.get(id).height / 172;
  }

  function image(file) {
    const asset = new Image();
    asset.src = new URL(file, assetRoot).href;
    return asset;
  }
  const atlas = image('fighters.webp?v=2');
  const movement = image('movement.webp');
  const jumps = image('jumps.webp');
  const outfitId = 33;
  const palettes = [
    {name:'Original'}, {name:'Amethyst',color:'#864eaf'}, {name:'Jade',color:'#338768'},
    {name:'Sapphire',color:'#3e6cae'}, {name:'Crimson',color:'#ab4364'},
    {name:'Silver',color:'#7c828f'}, {name:'Teal',color:'#328e96'}
  ];
  const outfitKey = 'roda-tais-outfits-v1';
  let unlocked = 0;
  let selected = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(outfitKey));
    if (Number.isInteger(saved?.unlocked)) unlocked = Math.max(0, Math.min(palettes.length - 1, saved.unlocked));
    if (Number.isInteger(saved?.selected)) selected = Math.max(0, Math.min(unlocked, saved.selected));
  } catch {}
  const masks = [image('tais-outfit-mask.png'), image('tais-movement-mask.png'), image('tais-jump-mask.png')];
  const tinted = new Map();

  function saveOutfits() {
    try {localStorage.setItem(outfitKey, JSON.stringify({unlocked,selected}));} catch {}
  }
  function cycleOutfit() {
    selected = (selected + 1) % (unlocked + 1);
    saveOutfits();
  }
  function rewardOutfit(player) {
    if (player.id !== outfitId) return null;
    if (unlocked === palettes.length - 1) {
      cycleOutfit();
      return palettes[selected].name + ' outfit';
    }
    selected = ++unlocked;
    saveOutfits();
    return palettes[selected].name + ' unlocked';
  }
  function outfitLabel() {
    return palettes[selected].name.toUpperCase() + ' · ' + (unlocked + 1) + '/' + palettes.length;
  }
  function outfitAtlas(kind, source, width, height) {
    const key = kind + ':' + selected;
    if (tinted.has(key)) return tinted.get(key);
    const result = document.createElement('canvas');
    result.width = width;
    result.height = height;
    const ctx = result.getContext('2d');
    ctx.drawImage(source, 3 * width, 0, width, height, 0, 0, width, height);
    ctx.globalCompositeOperation = 'color';
    ctx.fillStyle = palettes[selected].color;
    ctx.fillRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'destination-in';
    ctx.drawImage(masks[kind], 0, 0);
    ctx.drawImage(source, 3 * width, 0, width, height, 0, 0, width, height);
    ctx.globalCompositeOperation = 'destination-over';
    ctx.drawImage(source, 3 * width, 0, width, height, 0, 0, width, height);
    tinted.set(key, result);
    return result;
  }

  const livingRoom = image('living-room.webp');
  const arena = {name:'SHARED LIVING ROOM', file:livingRoom.src, owners:ids};
  const cards = definitions.map(({id}) => {
    const portrait = new Image();
    portrait.src = new URL('fighter-' + id + '.webp', assetRoot).href;
    return portrait;
  });

  const ready = Promise.all([atlas, movement, jumps, livingRoom].map(image => image.decode()));
  // A missing optional card or outfit mask must not remove four playable fighters.
  for (const optional of [...masks, ...cards]) optional.decode().catch(() => {});
  ready.catch(() => {}); // The roster preflight handles unavailable assets.

  function install({roster, profiles, fighterTraits, fighterPlans, characterMoves, moves, techniqueBook}) {
    for (const [index, fighter] of definitions.entries()) {
      const {id, name, accent, height, speed, windup, recovery, reach, chains, breath} = fighter;
      if (roster[id] || profiles[id] || fighterTraits[id]) {
        throw new Error('Roda de Iniciantes fighter ID is already in use: ' + id);
      }
      roster[id] = [name, 'Iniciante'];
      profiles[id] = {
        name, home:'Shared living room · Salvador, Bahia', pitch:breath,
        win:'I found my rhythm.', lose:'I’ll try the roda again.'
      };
      fighterTraits[id] = {height, build:1, speed, tempo:1, reach:1, power:1, accent};
      fighterPlans[id] = 'Capoeira Angola beginner · two-hit chains';
      const buildMove = (chain, slot, crouching) => {
        const phases = [...chain].map((letter, phase) => {
          const key = (crouching ? lowTechniques : techniques)[letter];
          const finish = phase === 1;
          const name = key === 'lowback' ? 'Meia-lua de frente baixa' : techniqueBook[key].name;
          return {
            ...techniqueBook[key], name, key, frames:14 + (index + phase) % 3,
            range:phaseRange(id, letter, crouching),
            damage:finish ? 7 : 5, travel:0, push:finish ? 3.5 : 0,
            knockdown:finish && key === 'rasteira'
          };
        });
        return {
          ...moves[slot], ...phases[0], phases, crouching,
          name:phases.map(phase => phase.name).join(' → '), signature:null,
          label:'TWO-HIT COMBO', rank:1, cost:0, start:windup + slot % 3,
          active:phases.reduce((length, phase) => length + phase.frames, 0), end:recovery
        };
      };
      characterMoves[id] = chains.map((chain, slot) => buildMove(chain, slot, false));
      crouchingMoves.set(id, chains.map((chain, slot) => buildMove(chains[(slot + 1) % 6], slot, true)));
      fighter.moves = characterMoves[id];
    }
  }

  function move(player, slot) {
    const kit = player.attackCrouched ? crouchingMoves.get(player.id) : byId.get(player.id).moves;
    return kit[slot];
  }

  function drawArena(context, width, height) {
    if (!livingRoom.naturalWidth) return false;
    context.drawImage(livingRoom, 0, 0, width, height);
    return true;
  }

  function shadeArena(context, width, height) {
    const shade = context.createLinearGradient(0, 0, 0, height);
    shade.addColorStop(0, '#141510a8');
    shade.addColorStop(.28, '#1415100a');
    shade.addColorStop(.8, '#14151000');
    shade.addColorStop(1, '#14151065');
    context.fillStyle = shade;
    context.fillRect(0, 0, width, height);
  }

  function portrait(id) {
    return cards[ids.indexOf(id)];
  }

  function face(canvas, id) {
    const image = portrait(id);
    if (!image?.naturalWidth) {
      if (image && !image.complete) image.addEventListener('load', () => face(canvas,id), {once:true});
      const context = canvas.getContext('2d');
      if (atlas.naturalWidth) context.drawImage(atlas,ids.indexOf(id)*384,0,384,256,0,0,canvas.width,canvas.height);
      return;
    }
    const context = canvas.getContext('2d');
    const width = image.naturalWidth;
    const height = Math.min(image.naturalHeight, width * canvas.height / canvas.width);
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, width, height, 0, 0, canvas.width, canvas.height);
  }

  function cpu(player, other, dt, normal, moveFor, requestAttack, random = Math.random) {
    const fighter = byId.get(player.id);
    const gap = Math.abs(other.x - player.x);
    const approach = Math.min(...Array.from({length:6}, (_,slot) => moveFor(player,slot)).flatMap(move => move.phases.map(phase => phase.range))) - 32;
    player.aiWait -= dt;
    player.noviceGuard = Math.max(0, (player.noviceGuard || 0) - dt);
    if (player.noviceGuard > 0) return {x:0, y:0, guard:true};
    const input = {x:gap > approach ? player.dir * (normal ? .75 : .6) : 0, y:0};
    if (player.attack !== null || player.stun > 0 || player.down > 0 || player.aiWait > 0) return input;
    player.aiWait = fighter.pause + random() * (normal ? 32 : 57);
    if (gap > approach + 5) {
      if (gap > approach + 110 && random() < .24) return {...input, roll:'forward'};
      return input;
    }
    if (other.attack !== null && random() < (normal ? .22 : .10)) {
      if (random() < .3) return {...input, roll:'backward'};
      player.noviceGuard = 17;
      return {x:0, y:0, guard:true};
    }
    if (random() < (normal ? .88 : .72)) requestAttack(player, Math.floor(random() * 6), random() < .25);
    return input;
  }

  function rollDistance(elapsed) {
    for (let index = 1; index < rollTimeline.length; index++) {
      const next = rollTimeline[index];
      if (elapsed <= next.tick) {
        const previous = rollTimeline[index - 1];
        const fraction = (elapsed - previous.tick) / (next.tick - previous.tick);
        return previous.x + (next.x - previous.x) * fraction;
      }
    }
    return rollTimeline.at(-1).x;
  }

  function rollCell(player) {
    const elapsed = rollDuration - player.rollTime;
    const backward = player.rollDirection !== player.rollFacing;
    const phase = elapsed < 8 ? 0 : elapsed < 17 ? 1 : 2;
    return (backward ? 3 : 0) + phase;
  }

  function stepCell(player) {
    const cycle = Math.floor((player.travelDistance || 0) / 16) % 4;
    const sequence = player.travelDirection === player.dir ? [6,7,8,7] : [8,7,6,7];
    return sequence[cycle];
  }

  function roll(player, input, dt, airborne) {
    if (player.stun > 0 || player.down > 0 || player.hp <= 0) {
      player.rollTime = 0;
      return false;
    }
    if (!player.rollTime) {
      if (airborne || player.attack !== null) return false;
      const forward = input?.edge?.[7] || input?.roll === 'forward';
      const backward = input?.edge?.[6] || input?.roll === 'backward';
      if (Boolean(forward) === Boolean(backward)) return false;
      player.rollTime = rollDuration;
      player.rollFacing = player.dir;
      player.rollDirection = player.dir * (forward ? 1 : -1);
      player.pushV = 0;
      player.travelDistance = 0;
      player.travelDirection = 0;
      player.buffer = null;
      player.jumpBuffer = 0;
    }
    const before = rollDuration - player.rollTime;
    player.rollTime = Math.max(0, player.rollTime - dt);
    const after = rollDuration - player.rollTime;
    const travel = rollDistance(after) - rollDistance(before);
    player.x = Math.min(1180, Math.max(100, player.x + player.rollDirection * travel));
    player.vx = 0;
    player.crouch = player.rollTime > 0;
    player.block = false;
    player.moveText = player.rollDirection === player.rollFacing ? 'FORWARD ROLL' : 'BACKWARD ROLL';
    return true;
  }

  function contact(move) {
    return move.phaseFrame >= 3 && move.phaseFrame < 11;
  }

  function impact(player, tick, particles) {
    spit(player, particles, false);
    if (player.down > 0) player.spitOnLanding = tick + 13;
  }

  function defeatOnTime(player, tick) {
    player.hitAt = tick;
    player.down = 999;
    player.spitOnLanding = tick + 13;
  }

  // Local mouth coordinates relative to the shared foot anchor for each hurt pose.
  const mouths = [
    [[-47,-228],[-81,-29]], [[-45,-233],[-72,-27]],
    [[-36,-238],[-80,-26]], [[-49,-227],[-79,-32]]
  ];
  function spit(player, particles, landing) {
    const [mouthX, mouthY] = mouths[ids.indexOf(player.id)][Number(landing)];
    const scale = spriteScale(player.id);
    const direction = player.dir;
    const x = player.x + player.dir * mouthX * scale;
    const y = 590 - player.y + mouthY * scale;
    const count = landing ? 8 : 5;
    for (let index = 0; index < count; index++) {
      particles.push({
        x, y, vx:direction * (2 + Math.random() * 4), vy:-1 - Math.random() * (landing ? 2.2 : 3.8),
        life:17 + Math.random() * 8, color:index % 3 ? '#a22132' : '#eb4c59',
        gravity:.25, size:index % 3 ? 2 : 3
      });
    }
  }

  function updateReaction(player, tick, particles) {
    if (!player.spitOnLanding || tick < player.spitOnLanding) return;
    spit(player, particles, true);
    player.spitOnLanding = 0;
  }

  function pose(player, tick, moveFor, attackPhase) {
    const hurtAge = tick - player.hitAt;
    if (player.down > 0 || player.hp <= 0) {
      if (player.hp > 0 && player.down < 9) return 2;
      return hurtAge < 4 ? 6 : hurtAge < 13 ? 7 : 8;
    }
    if (player.stun > 0 && !player.guardStun) return 6;
    if (player.attack !== null) {
      const move = moveFor(player, player.attack);
      if (player.at >= move.start && player.at < move.start + move.active) {
        const phase = attackPhase(move, player.at);
        if (phase.phaseFrame >= 3 && phase.phaseFrame < 11) return attackPose[phase.key];
      }
      return move.crouching ? 2 : 1;
    }
    if (player.crouch || player.rollTime > 0) return 2;
    return 0;
  }

  function draw(context, player, tick, moveFor, attackPhase) {
    if (!atlas.naturalWidth) return;
    const airbornePose = player.hp > 0 && !player.down && player.stun <= 0 && player.y > 0;
    const preparingJump = player.hp > 0 && !player.down && player.stun <= 0 && (player.takeoff > 0 || player.landing > 0);
    const cell = preparingJump ? 2 : pose(player, tick, moveFor, attackPhase);
    const outfit = player.id === outfitId && selected > 0 && masks.every(mask => mask.naturalWidth > 0);
    const column = ids.indexOf(player.id);
    const scale = spriteScale(player.id);
    const airborne = Math.max(0, player.y);
    const stepping = player.hp > 0 && !player.down && player.stun <= 0 && !player.crouch &&
      player.attack === null && !airbornePose && !preparingJump && !!player.travelDirection;
    context.save();
    context.fillStyle = '#10190f66';
    context.beginPath();
    context.ellipse(player.x, 592, Math.max(24, 72 - airborne * .14), 11, 0, 0, Math.PI * 2);
    context.fill();
    context.translate(player.x, 590 - airborne);
    const facing = player.rollTime > 0 ? player.rollFacing : player.dir;
    context.scale(facing * scale, scale);
    if (player.rollTime > 0 || stepping) {
      const frame = player.rollTime > 0 ? rollCell(player) : stepCell(player);
      context.drawImage(outfit ? outfitAtlas(1, movement, 384, movement.naturalHeight) : movement,
        outfit ? 0 : column * 384, frame * 320, 384, 320, -192, -304, 384, 320);
    } else if (airbornePose) {
      context.drawImage(outfit ? outfitAtlas(2, jumps, 384, 640) : jumps,
        outfit ? 0 : column * 384, player.vy > 0 ? 0 : 320, 384, 320, -192, -304, 384, 320);
    } else {
      if ((cell === 3 || cell === 4) && player.attackCrouched) {
        context.rotate(cell === 3 ? .26 : .49);
      }
      context.drawImage(outfit ? outfitAtlas(0, atlas, 384, 2880) : atlas,
        outfit ? 0 : column * 384, cell * 320, 384, 320, -192, -304, 384, 320);
    }
    context.restore();
  }

  window.RODAIniciantes = {ids, arena, ready, has:id => byId.has(id), install, move, portrait, face, hasOutfits:id => id === outfitId, cycleOutfit, outfitLabel, rewardOutfit,
    cpu, roll, contact, impact, defeatOnTime, updateReaction, draw, drawArena, shadeArena};
})();
