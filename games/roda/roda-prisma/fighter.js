(() => {
  'use strict';

  // This slot belonged to Bendita in the earlier offline build.
  const id = 19;
  const root = new URL('.', document.currentScript.src);
  function image(file) {
    const result = new Image();
    result.src = new URL(file, root).href;
    return result;
  }

  const buttons = ['A', 'B', 'X', 'Y', 'LB', 'RB'];
  const names = ['Rasteira · Giro · Chapa', 'Aú · Rolê · Chapa', 'Chapa · Meia-lua · Bênção',
    'Rasteira · Chapa alta · Giro', 'Arco prismático', 'Volta do arco-íris'];
  const lowNames = ['Negativa · Chapa · Rasteira', 'Rasteira · Chapa · Aú',
    'Rasteira · Chapa · Rolê', 'Chapa baixa · Giro · Rasteira'];
  const levels = [
    ['low', 'mid', 'mid'], ['mid', 'mid', 'mid'], ['mid', 'high', 'mid'],
    ['low', 'high', 'mid'], ['mid', 'high', 'mid'], ['low', 'mid', 'mid']
  ];
  const spriteKeys = ['idle_ginga', 'fly_forward', 'fly_backward', 'super_jump',
    'hit_light', 'hit_heavy', 'knockdown', 'recovery', ...buttons, ...buttons.slice(0, 4).map(button => 'DOWN_' + button)];
  const sprites = Object.fromEntries(spriteKeys.map(key => [key, image(key + '.webp')]));
  const portrait = image('card.jpg');
  const stage = image('stage.webp');
  const arena = {
    name:'PRISMA’S PRIDE TERRACE · RIO DE JANEIRO',
    file:stage.src,
    owner:id,
    theme:{title:'Triumph in the Beat',src:new URL('triumph-in-the-beat.mp3',root).href}
  };
  const ready = Promise.all([...Object.values(sprites), portrait, stage].map(asset => asset.decode()));
  ready.catch(() => {});

  const timings = [9, 11, 8, 10, 10, 11];
  const reaches = [
    [175, 163, 172], [177, 169, 186], [174, 188, 175], [184, 175, 186],
    [185, 197, 205], [173, 188, 207]
  ];
  const lowReaches = [[165, 172, 185], [182, 170, 173], [181, 174, 167], [163, 170, 177]];

  function makeMove(slot, low) {
    const power = slot >= 4;
    const atlas = (low ? 'DOWN_' : '') + buttons[slot];
    const name = (low ? lowNames : names)[slot];
    const contacts = power ? [2, 3, 4] : [1, 2, 3];
    const phases = contacts.map((pose, index) => ({
      pose, frames: timings[slot], range: (low ? lowReaches : reaches)[slot][index],
      level: low ? 'low' : levels[slot][index],
      key: low && index === 2 ? 'rasteira' : 'chapa',
      damage: power && index === 2 ? 5 : 4,
      knockdown: power && index === 2, travel: index === 0 ? .45 : 0, push: index === 2 ? 3 : 0,
      rank: power ? 3 : 1
    }));
    return {
      ...phases[0], atlas, name, button:(low ? 'DOWN + ' : '') + buttons[slot],
      phases, start: power ? 12 : 9, active:timings[slot] * phases.length, end:power ? 16 : 12, cost:0
    };
  }

  const standing = buttons.map((_,slot) => makeMove(slot,false));
  const lows = lowNames.map((_,slot) => makeMove(slot,true));
  function move(slot,crouching) {
    return crouching && slot < lows.length ? lows[slot] : standing[slot];
  }

  function install({roster, profiles, fighterTraits, fighterPlans, characterMoves}) {
    if (roster[id] || profiles[id] || fighterTraits[id]) throw new Error('Prisma’s roster slot is occupied.');
    roster[id] = ['Prisma','Mutante do Brasil'];
    profiles[id] = {name:'Prisma',home:'Rio de Janeiro, Brasil',pitch:215,
      win:'A roda é de todas.',lose:'Ainda há luz.'};
    fighterTraits[id] = {height:174,build:1,speed:5.1,tempo:1,reach:1,power:1,accent:'#f684cf'};
    fighterPlans[id] = 'FLIGHT · THREE-HIT CAPOEIRA · RAINBOW POWER KICKS';
    characterMoves[id] = standing;
  }

  function face(canvas) {
    const context = canvas.getContext('2d');
    const cropHeight = portrait.naturalWidth * canvas.height / canvas.width;
    context.drawImage(portrait,0,0,portrait.naturalWidth,cropHeight,0,0,canvas.width,canvas.height);
  }

  function drawArena(context,width,height) {
    const factor = Math.max(width / stage.naturalWidth,height / stage.naturalHeight);
    const w = stage.naturalWidth * factor, h = stage.naturalHeight * factor;
    context.drawImage(stage,(width-w)/2,(height-h)/2,w,h);
  }

  const width = 640, height = 512;
  // Heather's stance is 303 world pixels tall. Prisma's source stance is 444.
  const scale = 303 / 444;
  const ground = 590;
  function draw(context,p,tick,attackPhase) {
    let atlas = 'idle_ginga', frame = 0, pivot = 360, baseline = 470;
    const hitAge = tick - p.hitAt;
    if (p.hp <= 0 || p.down > 0) {
      const recovering = p.hp > 0 && p.down < 14;
      atlas = recovering ? 'recovery' : 'knockdown';
      frame = recovering ? Math.min(3, Math.floor((14-p.down)/3.5)) : Math.min(3,Math.floor(hitAge/6));
      frame = Math.max(0,frame);
      pivot = recovering ? [271,224,251,264][frame] : [292,258,246,235][frame];
      baseline = recovering ? [475,475,470,471][frame] : [440,446,452,475][frame];
    } else if (p.stun > 0 && !p.guardStun) {
      atlas = p.prismaHeavyHit ? 'hit_heavy' : 'hit_light';
      frame = Math.min(p.prismaHeavyHit ? 2 : 3,Math.floor(hitAge/6));
      pivot = 316;
      baseline = (p.prismaHeavyHit ? [458,455,468] : [461,453,457,458])[frame];
    } else if (p.attack !== null) {
      const attack = move(p.attack,p.attackCrouched);
      atlas = attack.atlas;
      if (p.at >= attack.start && p.at < attack.start+attack.active) {
        frame = attackPhase(attack,p.at).pose;
      } else if (p.at < attack.start) {
        frame = p.attack >= 4 && p.at >= attack.start/2 ? 1 : 0;
      } else {
        frame = (atlas === 'X' || p.attack >= 4 ? 4 : 3) + (p.at >= attack.start+attack.active+4 ? 1 : 0);
      }
    } else if (p.takeoff > 0 || p.y > 0 || p.landing > 0) {
      atlas = 'super_jump';
      frame = p.landing > 0 ? 4 : p.takeoff > 0 ? 0 : p.vy > 4 ? 1 : p.vy > -5 ? 2 : 3;
      baseline = frame === 4 ? 470 : 399;
      pivot = frame === 4 ? 360 : 310;
    } else if (p.crouch) {
      atlas = 'DOWN_A';
      frame = 1;
    } else if (p.travelDirection) {
      atlas = p.travelDirection === p.dir ? 'fly_forward' : 'fly_backward';
      frame = Math.floor(p.travelDistance/30)%6;
      pivot = 320;
      baseline = 431;
    } else {
      frame = Math.floor(tick/11)%6;
    }
    context.save();
    context.fillStyle = '#141a2355';
    context.beginPath();
    context.ellipse(p.x,ground+2,Math.max(26,63-p.y*.13),Math.max(4,12-p.y*.04),0,0,Math.PI*2);
    context.fill();
    context.translate(p.x,ground-p.y);
    context.scale(p.dir*scale,scale);
    context.drawImage(sprites[atlas],frame%4*width,Math.floor(frame/4)*height,width,height,-pivot,-baseline,width,height);
    context.restore();
  }

  window.RODAPrisma = {id,arena,ready,portrait,install,move,face,drawArena,draw};
})();
