// Playable tribute to Mestre Curtis Pierre, the Samba Man of New Orleans.
const CURTIS_ID = 24;
const mestreCurtis = (() => {
  const root = new URL('./', document.currentScript.src);
  const image = name => {
    const item = new Image();
    item.src = new URL(name, root).href;
    return item;
  };
  const atlas = image('curtis-expanded-r5.webp');
  const acrobatics = image('curtis-acrobatics-r6.webp');
  const newPoses = image('curtis-stance-and-combos-r8.webp');
  const portrait = image('card.webp');
  const ready = Promise.all([atlas, acrobatics, newPoses, portrait].map(item => item.decode()))
    .then(() => true).catch(error => {
      console.error('Mestre Curtis artwork unavailable:', error);
      return false;
    });
  const techniques = {
    front: {name:'Chapa de Frente', art:[81,17,21,81], level:'mid', range:179},
    mid: {name:'Bênção', art:[81,19,24,81], level:'mid', range:182},
    crescent: {name:'Meia-Lua de Frente', art:[81,18,25,33,81], contact:2, level:'mid', range:175},
    high: {name:'Martelo Alto', art:[81,27,31,29,81], contact:3, level:'high', range:188},
    sweep: {name:'Rasteira', art:[83,36,37,26,47,83], contact:3, level:'low', range:166},
    turn: {name:'Chapa de Costas', art:[20,22,28,23,30,32], contact:3, level:'mid', range:173},
    lowSweep: {name:'Rasteira Baixa', art:[36,37,47,42,52,53], contact:3, level:'low', range:166},
    lowFront: {name:'Chapa Baixa', art:[49,38,50,40], level:'low', range:175},
    lowSide: {name:'Chapa Lateral Baixa', art:[40,39,43,49], level:'mid', range:172},
    lowTurn: {name:'Chapa de Costas Baixa', art:[55,41,48,54], level:'mid', range:176},
    supported: {name:'Rabo de Arraia', art:[36,44,45,46,53,49], contact:3, level:'mid', range:173},
    lowLift: {name:'Chapa Alta da Esquiva', art:[49,43,51,40], level:'mid', range:178},
    handstand: {name:'Bananeira com Chapa', art:[44,72,73,74,75,53], frames:24, contact:3, level:'mid', range:175},
    cartwheel: {name:'Aú Batido', art:[36,76,77,78,79,49], frames:24, contact:3, level:'mid', range:182},
    bridge: {name:'Ponte Baixa → Rasteira', art:[83,86,87,88,89,84], frames:24, contact:3, level:'low', range:176},
    reverse: {name:'Aú de Costas → Chapa de Costas', art:[81,90,91,92,93,81], frames:24, contact:3, level:'mid', range:182}
  };
  const chains = [
    ['front','crescent','turn'], ['mid','bridge','front'],
    ['crescent','cartwheel','high'], ['high','front','crescent'],
    ['sweep','handstand','turn'], ['reverse','crescent','high']
  ];
  const lowChains = [
    ['lowSweep','lowFront','lowSide'], ['lowFront','handstand','lowLift'],
    ['lowSide','lowSweep','cartwheel'], ['bridge','lowLift','lowFront'],
    ['supported','lowSide','lowSweep'], ['lowLift','supported','lowTurn']
  ];
  const buttons = ['A','B','X','Y','LB','RB'];
  function build(keys, slot, crouching) {
    const phases = keys.map((key,index) => {
      const technique = techniques[key];
      const contact = technique.contact??2;
      // The combat pose changes as soon as the button is pressed.
      const dropReadyPose = technique.art[0]===81;
      return {
        ...technique, key, frames:technique.frames?20:16, rank:2, travel:0,
        fraction:1/30, push:index===2?2:0, knockdown:false,
        art:dropReadyPose?technique.art.slice(1):technique.art,
        contact:contact-Number(dropReadyPose)
      };
    });
    return {
      ...phases[0], phases, name:phases.map(phase=>phase.name).join(' → '),
      button:buttons[slot], signature:null, power:false, cost:0,
      rank:2, crouching, start:0, active:phases.reduce((total, phase) => total+phase.frames,0), end:5
    };
  }
  const regular = chains.map((keys,slot)=>build(keys,slot,false));
  const low = lowChains.map((keys,slot)=>build(keys,slot,true));
  function install() {
    profiles[CURTIS_ID] = {
      name:'Mestre Curtis', home:'New Orleans',
      personality:'A tribute to Mestre Curtis Pierre, the Samba Man and teacher of Kapoeira Angola.',
      win:'The roda continues.', lose:'The roda continues.', pitch:110
    };
    fighterTraits[CURTIS_ID] = {
      height:176, build:1, speed:3.7, tempo:1, reach:1, power:1,
      style:'Kapoeira Angola', accent:'#e6a135', variant:0
    };
    fighterPlans[CURTIS_ID] = 'A / B / X / Y / LB / RB: three-hit combos. Down for six crouching combos. Tap left/right to roll. 10% per chain, no power moves.';
    characterMoves[CURTIS_ID] = regular;
    roster[CURTIS_ID] = ['Mestre Curtis','Kapoeira Angola · The Samba Man · New Orleans'];
    playableIds.push(CURTIS_ID);
  }
  function move(slot,crouched) { return (crouched?low:regular)[slot] || regular[0]; }
  function strike(p, opponent, phase) {
    return Math.floor(phase.art.length*phase.phaseFrame/phase.frames)===phase.contact &&
      (opponent.x-p.x)*p.dir>=0 && Math.abs(p.x-opponent.x)<=phase.range;
  }
  function face(canvas) {
    if(!portrait.naturalWidth)return;
    const g=canvas.getContext('2d');
    g.clearRect(0,0,canvas.width,canvas.height);
    // Keep the face and Brazilian frame; the roster supplies its own name label.
    g.drawImage(portrait,0,0,portrait.naturalWidth,portrait.naturalHeight*.78,
      0,0,canvas.width,canvas.height);
  }
  // Protect the grounded stance from residual velocity and collision displacement.
  function planted(p) {
    return p.id===CURTIS_ID && p.hp>0 && p.attack===null && !inJump(p) && !(p.rollTime>0) && !(p.down>0) && p.stun<=0;
  }
  const cell = 384;
  const anchorX = 192;
  const floorY = 354;
  const scaleX = .97;
  const scaleY = 1.16;
  const sheets = [[atlas,0,8], [acrobatics,72,4], [newPoses,80,4]];
  // Scale relative to the reference standing drawings while keeping every pose's
  // floor and body pivot fixed. Crouches and inversions keep their real silhouettes.
  const artScale = [
    1,1,1,1,1,1,1, .98,.98,.98,.98,1,1,1,1,1,
    1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
    1.02,1.03,1.02,1.02,1.02,1.02,1.02,1.02,1.03,1.03,1.03,1.02,1.02,1.02,1.02,1.02,1.02,1.02,1.02,1.02,
    1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
    1.06,1.06,1.06,1.06,1.06,1.06,1.06,1.06
  ];
  const forwardRoll = [85,7,8,9,10];
  const backwardRoll = [11,12,13,14];
  function roll(p,input,dt) {
    p.mareRollArmed ??= true;
    if (input && input.rollIntent===undefined) {
      return rollMareStyle(p,{...input,rollIntent:Math.abs(input.x)>.6?Math.sign(input.x):0},dt);
    }
    return rollMareStyle(p,input,dt);
  }
  function phaseAt(base,t) {
    const elapsed=Math.max(0,t-base.start);
    let offset=0,index=0;
    while(index<base.phases.length-1 && elapsed>=offset+base.phases[index].frames) {
      offset+=base.phases[index++].frames;
    }
    const phase=base.phases[index];
    return {...base,...phase,phase:index,phaseFrame:elapsed-offset,
      start:base.start+offset,active:phase.frames,end:index===base.phases.length-1?base.end:0};
  }
  function spritePose(p) {
    const hitAge = Math.max(0,tick-p.hitAt);
    if(p.hp<=0 || p.down>0) {
      if(p.hp>0 && p.down<=14)return p.down>8?69:83;
      if(hitAge<5)return 63;
      if(hitAge<11)return 64;
      return 71;
    }
    if(p.stun>0&&!p.guardStun) {
      if(p.y>0)return 5;
      if(p.impactKind==='low')return hitAge<9?84:83;
      return hitAge<9?81:80;
    }
    if(p.rollTime>0) {
      const forward = p.rollDirection===(p.mareRollFacing??p.dir);
      const sequence = forward?forwardRoll:backwardRoll;
      return sequence[Math.min(sequence.length-1,Math.floor(Math.max(0,24-p.rollTime)*sequence.length/24))];
    }
    if(p.takeoff>0)return 4;
    if(p.y>0)return 5;
    if(p.landing>0)return 6;
    if(p.attack!==null) {
      const base=move(p.attack,p.attackCrouched);
      if(p.at<base.start || p.at>=base.start+base.active)return p.attackCrouched?83:81;
      const phase=phaseAt(base,p.at);
      return phase.art[Math.floor(phase.art.length*phase.phaseFrame/phase.frames)];
    }
    if(p.block)return p.crouch?(p.guardStun?84:83):81;
    return p.crouch?83:80;
  }

  function draw(p) {
    if(!atlas.naturalWidth)return;
    const pose = spritePose(p);
    const facing=p.rollTime>0?(p.mareRollFacing??p.dir):p.dir;
    ctx.save();
    ctx.fillStyle='#14191555';
    ctx.beginPath();
    ctx.ellipse(p.x,591,35,6,0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,590-p.y);
    const fit = artScale[pose] ?? 1;
    ctx.scale(facing*scaleX*fit,scaleY*fit);
    const [sheet,first,columns] = sheets[pose>=80?2:pose>=72?1:0];
    const index = pose-first;
    ctx.drawImage(sheet,index%columns*cell,Math.floor(index/columns)*cell,
      cell,cell,-anchorX,-floorY,cell,cell);
    ctx.restore();
  }
  return {ready,portrait,install,move,strike,face,draw,planted,roll,phaseAt,revision:'R9'};
})();
