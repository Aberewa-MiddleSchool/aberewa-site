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
  const spriteKeys = ['idle_ginga', 'fly_forward', 'fly_backward', 'backward_roll', 'super_jump',
    'hit_light', 'hit_heavy', 'knockdown', 'recovery', ...buttons, ...buttons.slice(0, 4).map(button => 'DOWN_' + button)];
  const refreshedReactions = new Set(['hit_light', 'hit_heavy', 'knockdown', 'recovery']);
  const spriteFile = key => key + (refreshedReactions.has(key) ? '-prismatic' : '') + '.webp';
  const sprites = Object.fromEntries(spriteKeys.map(key => [key, image(spriteFile(key))]));
  const attackTransitions = image('attack-transitions.webp');
  const portrait = image('card.jpg');
  const stage = image('stage.webp');
  const arena = {
    name:'PRISMA’S PRIDE TERRACE · RIO DE JANEIRO',
    file:stage.src,
    owner:id,
    theme:{title:'Triumph in the Beat',src:new URL('triumph-in-the-beat.mp3',root).href}
  };
  const ready = Promise.all([...Object.values(sprites), attackTransitions, portrait, stage].map(asset => asset.decode()));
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
    fighterTraits[id] = {height:174,build:1,speed:5.1,tempo:1,reach:1,power:1,accent:'#b86bff'};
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
  const ease = t => {
    const value = Math.max(0, Math.min(1,t));
    return value * value * (3-2*value);
  };

  // Uniform corrections measured from shoulders, hips and limbs. Keep
  // the same calibration every time a painted pose appears in a chain.
  const poseCalibration = {
    fly_forward:[[0.96,17],[1.11,-7],[0.89,-41],[0.89,-19],[0.89,-41],[1.11,-7]],
    fly_backward:[[0.93,42],[0.86,41],[0.89,-19],[0.89,-41],[0.89,-19],[0.86,41]],
    super_jump:[[1.19,-21],[1.11,-7],[0.89,-19],[0.93,-28],[1.0,0]],
    X:[[1.0,0],[1.12,-35],[1.14,-9],[1.07,6],[1.0,-9],[1.0,0]],
    Y:[[1.0,0],[0.87,-27],[1.22,22],[1.0,-25],[1.0,0]],
    A:[[1.0,0],[0.92,-62],[0.9,-57],[0.93,39],[1.0,0]],
    B:[[1.0,0],[1.03,7],[1.03,42],[0.97,6],[1.0,0]],
    DOWN_X:[[1.0,0],[0.92,-50],[1.0,-20],[0.78,-54],[1.0,0]],
    DOWN_Y:[[1.0,0],[0.86,-39],[0.78,-18],[0.93,39],[1.0,0]],
    DOWN_A:[[1.0,0],[0.78,-43],[1.17,-18],[0.78,-65],[1.0,0]],
    DOWN_B:[[1.0,0],[0.92,-62],[0.93,39],[0.79,-45],[1.0,0]],
    LB:[[1.0,0],[0.86,22],[1.04,15],[1.12,8],[1.06,-26],[1.0,0]],
    RB:[[1.0,0],[1.02,34],[1.17,36],[1.05,3],[0.98,-2],[1.0,0]],
  };

  const transitionCells = {
    X:{"0:1":0,"1:2":2,"2:3":4,"3:4":6,"4:5":8},
    Y:{"0:1":10,"1:2":12,"2:3":14,"3:4":16},
    A:{"0:1":18,"1:2":20,"2:3":22,"3:4":24},
    B:{"0:1":26,"1:2":28,"2:3":30,"3:4":32},
    DOWN_X:{"0:1":34,"1:2":36,"2:3":38,"3:4":40},
    DOWN_Y:{"0:1":42,"1:2":44,"2:3":46,"3:4":48},
    DOWN_A:{"0:1":50,"1:2":52,"2:3":54,"3:4":56},
    DOWN_B:{"0:1":58,"1:2":60,"2:3":62,"3:4":64},
    LB:{"0:1":66,"1:2":68,"2:3":70,"3:4":72,"4:5":74},
    RB:{"0:1":76,"1:2":78,"2:3":80,"3:4":82,"4:5":84},
  };

  function drawCell(context,atlas,frame,pivot,baseline,opacity=1) {
    const [size,anchorShift] = poseCalibration[atlas]?.[frame] ?? [1,0];
    const attackPivot = transitionCells[atlas] ? anchorShift : 0;
    context.globalAlpha = opacity;
    context.drawImage(sprites[atlas],frame%4*width,Math.floor(frame/4)*height,
      width,height,-size*(pivot+attackPivot),-size*baseline,size*width,size*height);
  }

  // Cut along the free fabric beside the torso. The shoulders and the
  // entire fighter are painted from the same cel every frame.
  const idlePivot = 360;
  const idleBaseline = 470;
  const capeBands = Array.from({length:32},(_,index)=>{
    const y = 208 + index*6;
    const edge = Math.round(y < 278 ? 237+(y-208)*.21 : 252-(y-278)*.32);
    const weight = Math.sin(index*Math.PI/31) * (.48+index/31*.52);
    return {y,edge,weight};
  });

  function drawIdleCape(context,tick) {
    const image = sprites.idle_ginga;
    context.save();
    context.beginPath();
    context.rect(-idlePivot,-idleBaseline,width,height);
    for (const {y,edge} of capeBands) context.rect(-idlePivot,y-idleBaseline,edge,6);
    context.clip('evenodd');
    drawCell(context,'idle_ginga',0,idlePivot,idleBaseline);
    context.restore();
    for (const {y,edge,weight} of capeBands) {
      const swell = 14*weight*Math.sin(tick*.07-y*.032);
      context.drawImage(image,0,y,edge,6,-idlePivot-swell,y-idleBaseline,edge+swell,6);
    }
  }

  function drawAttackFrame(context,atlas,from,to,progress) {
    const slot = transitionCells[atlas][from+':'+to];
    if (slot !== undefined && progress >= .25 && progress < .89) {
      const tween = slot + (progress >= .56 ? 1 : 0);
      // The generated in-between cells use a half-resolution canvas with
      // the same fighter axis and floor anchor as the full-resolution poses.
      const w = 384, h = 304;
      context.drawImage(attackTransitions,tween%4*w,Math.floor(tween/4)*h,w,h,-384,-560,w*2,h*2);
      return;
    }
    drawCell(context,atlas,progress >= .89 ? to : from,360,470);
  }

  const contactFeet = {
    A:[[113,87],[93,83],[108,10]], B:[[109,11],[60,12],[70,87]],
    X:[[69,65],[105,27],[111,15]], Y:[[119,96],[101,11],[116,51]],
    LB:[[105,40],[98,91],[106,45]], RB:[[67,75],[105,43],[116,39]],
    DOWN_A:[[61,90],[90,15],[118,86]], DOWN_B:[[112,87],[109,10],[104,82]],
    DOWN_X:[[115,100],[109,44],[15,89]], DOWN_Y:[[53,92],[104,95],[106,16]]
  };

  function drawKickGlow(context,attack,index,energy) {
    const frame=attack.phases[index].pose;
    const [size,shift]=poseCalibration[attack.atlas][frame];
    const [footX,footY]=contactFeet[attack.atlas][index];
    const x=size*(footX*width/130-360-shift);
    const y=size*(footY*height/104-470);
    const radius=attack.phases[index].rank===3?74:57;
    const glow=context.createRadialGradient(x,y,2,x,y,radius);
    glow.addColorStop(0,'#e5b7ff');
    glow.addColorStop(.25,'#cb79ffbb');
    glow.addColorStop(.62,'#942cff88');
    glow.addColorStop(1,'#751fff00');
    context.save();
    context.globalAlpha=Math.min(1,energy);
    context.globalCompositeOperation='screen';
    context.fillStyle=glow;
    context.fillRect(x-radius,y-radius,radius*2,radius*2);
    context.restore();
  }

  function drawAttack(context,p) {
    const attack = move(p.attack,p.attackCrouched);
    if (p.prismaImpact && p.at-p.prismaImpact.at < 2) {
      drawCell(context,attack.atlas,p.prismaImpact.pose,360,470);
      const index=attack.phases.findIndex(phase=>phase.pose===p.prismaImpact.pose);
      if(index>=0)drawKickGlow(context,attack,index,1);
      return;
    }
    const first = attack.phases[0].pose;
    const last = attack.phases.at(-1).pose;
    const recovery = last+1;
    const age = p.at-attack.start;
    let from, to, progress;
    if (age < 0) {
      const t = p.at/attack.start;
      const powered = p.attack >= 4;
      from = powered && t >= .4 ? 1 : 0;
      to = powered && t < .4 ? 1 : first;
      progress = powered ? t < .4 ? t/.4 : (t-.4)/.6 : ease((t-.15)/.85);
    } else if (age < attack.active) {
      const length = attack.phases[0].frames;
      const step = Math.min(attack.phases.length-1,Math.floor(age/length));
      const frameTime = age-step*length;
      from = attack.phases[step].pose;
      to = attack.phases[step+1]?.pose ?? recovery;
      // Keep the impact pose through the first half of each strike. Give
      // both in-betweens time to play, including in the eight-tick combos.
      const hold = Math.floor(length/2);
      progress = Math.max(0,(frameTime-hold)/(length-hold));
    } else {
      const t = (age-attack.active)/attack.end;
      from = recovery;
      to = attack.atlas === 'X' ? 5 : recovery;
      progress = ease((t-.12)/.65);
    }
    drawAttackFrame(context,attack.atlas,from,to,progress);
    if(age>=0&&age<attack.active){
      const length=attack.phases[0].frames;
      drawKickGlow(context,attack,Math.floor(age/length),Math.max(.15,.85-progress));
    }
  }

  // The supplied retreat sheet's first two poses have Prisma's hand up.
  // Its later tiles duplicate the forward flight, so keep the guard throughout retreat.
  const forwardCycle = [0,1,2,3,2,1];
  const retreatCycle = [0,1];
  const retreatFrameEnds = [2,4,6,8,10,13,16,19,22,25,28,30];
  // The painted ball shrinks through the roll. Align its lower rim to
  // the floor on every cel so it reads as rolling along the mat.
  const retreatBaselines = [473,472,473,473,440,421,399,390,389,394,397,476];
  const backwardRoll = {duration:retreatFrameEnds.at(-1), distance:108};

  function rollOffset(age) {
    return backwardRoll.distance * ease((age-4)/22);
  }

  function drawFlight(context,p) {
    const forward = p.travelDirection === p.dir;
    const atlas = forward ? 'fly_forward' : 'fly_backward';
    const cycle = forward ? forwardCycle : retreatCycle;
    const time = p.travelDistance/(forward ? 37 : 46);
    const index = Math.floor(time);
    const sway = Math.sin(time*Math.PI);
    context.translate(0,-3*sway);
    // Turn around the upper body, keeping the guard facing the opponent
    // while the legs and weight lead the backward glide.
    if (!forward) {
      context.translate(35,-235);
      context.rotate(-.78+.028*sway);
      context.translate(-35,198);
    }
    const blend = ease((time-index-.64)/.36);
    drawCell(context,atlas,cycle[index%cycle.length],320,431,1-blend);
    if (blend > .01) drawCell(context,atlas,cycle[(index+1)%cycle.length],320,431,blend);
  }

  function draw(context,p,tick) {
    let atlas = 'idle_ginga', frame = 0, pivot = 360, baseline = 470;
    const hitAge = tick - p.hitAt;
    context.save();
    context.fillStyle = '#141a2355';
    context.beginPath();
    context.ellipse(p.x,ground+2,Math.max(26,63-p.y*.13),Math.max(4,12-p.y*.04),0,0,Math.PI*2);
    context.fill();
    context.translate(p.x,ground-p.y);
    const rolling = p.rollTime > 0 && p.hp > 0 && p.down <= 0 && p.stun <= 0;
    context.scale((rolling ? -p.rollDirection : p.dir)*scale,scale);
    if (p.hp <= 0 || p.down > 0) {
      const recovering = p.hp > 0 && p.down < 14;
      atlas = recovering ? 'recovery' : 'knockdown';
      frame = recovering ? Number(p.down < 7) : Number(hitAge >= 7);
    } else if (p.stun > 0 && !p.guardStun) {
      atlas = p.prismaHeavyHit ? 'hit_heavy' : 'hit_light';
      const frames = p.prismaHeavyHit ? [5,13,23] : [4,9,16];
      frame = frames.filter(end => hitAge >= end).length;
    } else if (p.attack !== null) {
      drawAttack(context,p);
      context.restore();
      return;
    } else if (p.takeoff > 0 || p.y > 0 || p.landing > 0) {
      atlas = 'super_jump';
      frame = p.landing > 0 ? 4 : p.takeoff > 0 ? 0 : p.vy > 4 ? 1 : p.vy > -5 ? 2 : 3;
      baseline = frame === 4 ? 470 : 399;
      pivot = frame === 4 ? 360 : 310;
    } else if (rolling) {
      const age = backwardRoll.duration-p.rollTime;
      frame = retreatFrameEnds.findIndex(end => age < end);
      drawCell(context,'backward_roll',frame,290,retreatBaselines[frame]);
      context.restore();
      return;
    } else if (p.crouch) {
      atlas = 'DOWN_A';
      frame = 1;
    } else if (p.travelDirection) {
      drawFlight(context,p);
      context.restore();
      return;
    } else {
      drawIdleCape(context,tick);
      context.restore();
      return;
    }
    drawCell(context,atlas,frame,pivot,baseline);
    context.restore();
  }

  window.RODAPrisma = {id,arena,ready,portrait,backwardRoll,rollOffset,spriteFile,install,move,face,drawArena,draw};
})();
