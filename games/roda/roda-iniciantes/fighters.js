(() => {
  'use strict';

  const assetRoot = new URL('.', document.currentScript.src);
  const definitions = [
    {id:30, name:'Janaína', accent:'#65b87a', height:171, speed:3.3, windup:15, recovery:23, beat:[14,18], contactStart:4,
      chains:['bp','rp','fb','br','cp','fr','pr','bc'], lowChains:['pr','rp','cp','rs','rc','cr','sp','cs'], pause:65, breath:218},
    {id:31, name:'Marina', accent:'#c1c5cc', height:174, speed:3.65, windup:12, recovery:26, beat:[13,15], contactStart:3,
      chains:['fb','bc','rf','cf','pb','br','pc','cr'], lowChains:['cp','pc','rc','sc','ps','sr','cs','pr'], pause:51, breath:228},
    {id:32, name:'Catarina', accent:'#658ae3', height:168, speed:2.95, windup:18, recovery:22, beat:[17,14], contactStart:5,
      chains:['rf','bf','fr','rb','fb','br','rp','cr'], lowChains:['rc','pr','cr','rp','sp','ps','sr','cp'], pause:72, breath:211},
    {id:33, name:'Taís', accent:'#d29d61', height:175, speed:3.8, windup:14, recovery:25, beat:[15,12], contactStart:3,
      chains:['br','fr','rb','pf','fb','rf','cp','fc'], lowChains:['sr','cr','rp','pc','cp','rc','ps','sc'], pause:57, breath:224}
  ];
  const triggerButtons = ['LT','RT'];
  const kits = {
    30:{lead:['Bênção','bencao','mid',12], sweep:['Rasteira de mão','rasteira','low',13],
      arc:['Meia-lua de frente','frente','mid',14], finisher:'Bênção de recuo', final:'b', push:5},
    31:{lead:['Chapa lateral','chapa','mid',12], sweep:['Rasteira por fora','rasteira','low',13],
      arc:['Martelo','martelo','high',14], finisher:'Martelo em esquiva', final:'f', push:5.5},
    32:{lead:['Chapa de costas','lowback','low',12], sweep:['Rasteira de duas mãos','rasteira','low',13],
      arc:['Meia-lua de frente','frente','mid',14], finisher:'Rasteira de duas mãos', final:'r', push:2},
    33:{lead:['Meia-lua de costas','costas','high',12], sweep:['Rasteira comprida','rasteira','low',13],
      arc:['Rabo de arraia','rabo','high',14], finisher:'Rabo de arraia', final:'f', push:3.5}
  };
  const lowChapa=['Chapa baixa','lowpush','low',25];
  const reverseSweep=['Rasteira de costas','lowsweep','low',26];
  // Hold the entry and the planted recovery. Travel happens through the
  // shoulder roll, rather than carrying through to the ready stance.
  const rollTimeline = [
    {tick:0, x:0}, {tick:5, x:0}, {tick:10, x:25},
    {tick:16, x:74}, {tick:22, x:96}, {tick:28, x:96}
  ];
  const rollDuration = rollTimeline.at(-1).tick;
  const rollBuffer = 12;
  const sprites = window.RODAAngolaSprites;
  const art = window.RODAAngolaFrames;
  const crouchingMoves = new Map();
  const ids = definitions.map(({id}) => id);
  const byId = new Map(definitions.map(fighter => [fighter.id, fighter]));
  function spriteScale(id) {
    return byId.get(id).height / 172;
  }

  function image(file) {
    const asset = new Image();
    asset.src = new URL(file, assetRoot).href;
    return asset;
  }
  const atlases = new Map(ids.map(id => [id,image('angola-'+id+'-ink.webp')]));
  const livingRoom = image('living-room.webp');
  const arena = {name:'SHARED LIVING ROOM', file:livingRoom.src, owners:ids};
  const cards = definitions.map(({id}) => {
    const portrait = new Image();
    portrait.src = new URL('character-card-' + id + '-framed.jpg', assetRoot).href;
    return portrait;
  });

  const ready = Promise.all([...atlases.values(), livingRoom].map(image => image.decode()));
  for (const card of cards) card.decode().catch(() => {});
  ready.catch(() => {}); // The roster preflight handles unavailable assets.

  function install({roster, profiles, fighterTraits, fighterPlans, characterMoves, moves}) {
    for (const fighter of definitions) {
      const {id, name, accent, height, speed, windup, recovery, beat, contactStart, chains, lowChains, breath} = fighter;
      if (roster[id] || profiles[id] || fighterTraits[id]) {
        throw new Error('Roda de Iniciantes fighter ID is already in use: ' + id);
      }
      roster[id] = [name, 'Iniciante'];
      profiles[id] = {
        name, home:'Shared living room · Salvador, Bahia', pitch:breath,
        win:'I found my rhythm.', lose:'I’ll try the roda again.'
      };
      fighterTraits[id] = {height, build:1, speed, tempo:1, reach:1, power:1, accent};
      const kit = kits[id];
      fighterPlans[id] = 'Capoeira Angola · '+kit.finisher+' finisher';
      function buildMove(chain, slot, crouching) {
        const kicks = {b:kit.lead, f:kit.arc, r:kit.sweep, p:lowChapa, c:reverseSweep, s:reverseSweep};
        const lowFinish = ['r','p','c'].find(letter=>!chain.includes(letter));
        const finalLetter = crouching ? lowFinish : kit.final;
        const phases = [...chain,finalLetter].map((letter, index) => {
          const [name,key,level,spriteCell] = kicks[letter];
          const hitAt = Math.max(7,contactStart) + (index===2 ? 1 : 0);
          const end = index===2 ? 19 : beat[index];
          const sweep=key==='rasteira'||key==='lowsweep';
          const range=Math.round(art[id].reach[spriteCell]*spriteScale(id)+39);
          return {
            key, name:index===2&&!crouching?kit.finisher:name, level, spriteCell,
            visual:sweep?'sweep':'kick', contactStart:hitAt, frames:Math.max(end,hitAt+12),
            range, damage:[3,4,5][index], travel:0, push:index===2?kit.push:0,
            knockdown:index===2&&sweep
          };
        });
        return {
          ...moves[slot], ...phases[0], phases, crouching, retreat:0,
          button:moves[slot]?.button??triggerButtons[slot-6],
          name:phases.map(phase=>phase.name).join(' → '), signature:null,
          label:'THREE-HIT COMBO', rank:1, cost:0, start:Math.max(6,Math.round(windup*.55))+(slot%2),
          active:phases.reduce((length, phase)=>length+phase.frames,0), end:Math.round(recovery*.55)
        };
      }
      characterMoves[id] = chains.map((chain, slot) => buildMove(chain, slot, false));
      crouchingMoves.set(id, lowChains.map((chain, slot) => buildMove(chain, slot, true)));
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
    const approach = Math.min(...fighter.moves.flatMap(move => move.phases.map(phase => phase.range))) - 32;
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
    if (random() < (normal ? .88 : .72)) requestAttack(player, Math.floor(random() * fighter.moves.length), random() < .25);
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
    const sequence=[0,8,22,9,23,10,28,0];
    const step=Math.min(sequence.length-1,Math.floor(elapsed*sequence.length/rollDuration));
    return sequence[player.rollDirection===player.rollFacing?step:sequence.length-1-step];
  }

  function stepCell(player) {
    const sequence = player.travelDirection === player.dir ? [1,0,28,0] : [28,0,1,0];
    return sequence[Math.floor(player.travelDistance/13)%sequence.length];
  }

  function captureRollInput(player, input, dt) {
    if (!input || player.hp <= 0 || Math.abs(input.y || 0) > .5) {
      player.queuedRoll = null;
      return;
    }
    const left = Boolean(input.b?.[14] || input.edge?.[14]);
    const right = Boolean(input.b?.[15] || input.edge?.[15]);
    if (left && right) {
      player.queuedRoll = null;
      return;
    }
    const direction = Number(right) - Number(left);
    const pressed = direction < 0 ? input.edge?.[14] : direction > 0 && input.edge?.[15];
    if (pressed) {
      player.queuedRoll = {direction, remaining:rollBuffer};
    } else if (player.queuedRoll) {
      const intent = player.queuedRoll;
      // An unreleased press stays queued through recovery. Consume it once, so holding the pad never loops rolls.
      if (direction === intent.direction) intent.remaining = rollBuffer;
      else if (direction || (intent.remaining -= dt) <= 0) player.queuedRoll = null;
    }
  }

  function roll(player, input, dt, airborne) {
    if (player.stun > 0 || player.down > 0 || player.hp <= 0) {
      player.rollTime = 0;
      return false;
    }
    if (!player.rollTime) {
      if (airborne || player.attack !== null) return false;
      const direction = input?.roll === 'forward' ? player.dir : input?.roll === 'backward' ? -player.dir
        : player.queuedRoll?.direction;
      if (!direction) return false;
      player.queuedRoll = null;
      player.rollTime = rollDuration;
      player.rollFacing = player.dir;
      player.rollDirection = direction;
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
    return move.phaseFrame >= move.contactStart && move.phaseFrame < move.contactStart + 6;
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

  function attackCell(player, attackPhase, moveFor) {
    const attack=moveFor(player,player.attack);
    if (player.at<attack.start) return attack.crouching?2:1;
    if (player.at>=attack.start+attack.active) {
      return player.at<attack.start+attack.active+attack.end/2 ? 28 : attack.crouching?2:0;
    }
    const phase=attackPhase(attack,player.at);
    const [extend,retract]=art[player.id].transitions[phase.spriteCell];
    if (phase.phaseFrame<phase.contactStart) {
      if(phase.phaseFrame>=phase.contactStart*.48)return extend;
      return phase.level==='low'?2:phase.phase===0?1:15;
    }
    if (contact(phase))return phase.spriteCell;
    return phase.phaseFrame<phase.contactStart+9?retract:phase.level==='low'?28:15;
  }

  function pose(player,tick,moveFor,attackPhase) {
    if(player.down>0||player.hp<=0){
      if(player.hp>0&&player.down<10)return 28;
      return tick-player.hitAt<9?11:27;
    }
    if(player.stun>0&&!player.guardStun)return 11;
    if(player.rollTime>0)return rollCell(player);
    if(player.takeoff>0)return 4;
    if(player.y>0)return player.vy>4?5:player.vy>-4?24:6;
    if(player.landing>0)return 7;
    if(player.attack!==null)return attackCell(player,attackPhase,moveFor);
    if(player.block)return player.crouch?2:3;
    if(player.crouch)return 2;
    if(player.travelDirection)return stepCell(player);
    return 0;
  }

  // Both outfits use the same painted poses and the same floor registration.
  const stanceCalibration = {
    30:{size:{body:{24:1.07,28:1.06}}},
    31:{size:{body:{5:1.10,24:1.08}}},
    32:{size:{body:{6:1.07,28:1.09}}},
    33:{size:{body:{5:1.08,27:.94}}}
  };

  function draw(context,player,tick,moveFor,attackPhase,alternateAtlas) {
    sprites.draw(context,alternateAtlas ?? atlases.get(player.id),player,
      pose(player,tick,moveFor,attackPhase),spriteScale(player.id),player.rollFacing,stanceCalibration[player.id],'body');
  }

  window.RODAIniciantes = {ids, arena, ready, has:id => byId.has(id), install, move, portrait, face,
    cpu, captureRollInput, roll, contact, impact, defeatOnTime, updateReaction, draw, drawArena, shadeArena};
})();
