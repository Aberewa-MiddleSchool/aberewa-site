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
  const portrait = image('card.webp');
  const ready = Promise.all([atlas, acrobatics, portrait].map(item => item.decode()))
    .then(() => true).catch(error => {
      console.error('Mestre Curtis artwork unavailable:', error);
      return false;
    });
  const techniques = {
    front: {name:'Chapa de Frente', art:[16,17,21,34], level:'mid', range:179},
    mid: {name:'Bênção', art:[2,19,24,16], level:'mid', range:182},
    crescent: {name:'Meia-Lua de Frente', art:[16,18,25,33,34], contact:2, level:'mid', range:175},
    high: {name:'Martelo Alto', art:[34,27,31,29,16], contact:3, level:'high', range:188},
    sweep: {name:'Rasteira', art:[35,36,37,26,47,49], contact:3, level:'low', range:166},
    turn: {name:'Chapa de Costas', art:[20,22,28,23,30,32], contact:3, level:'mid', range:173},
    lowSweep: {name:'Rasteira Baixa', art:[36,37,47,42,52,53], contact:3, level:'low', range:166},
    lowFront: {name:'Chapa Baixa', art:[49,38,50,40], level:'low', range:175},
    lowSide: {name:'Chapa Lateral Baixa', art:[40,39,43,49], level:'mid', range:172},
    lowTurn: {name:'Chapa de Costas Baixa', art:[55,41,48,54], level:'mid', range:176},
    supported: {name:'Rabo de Arraia', art:[36,44,45,46,53,49], contact:3, level:'mid', range:173},
    lowLift: {name:'Chapa Alta da Esquiva', art:[49,43,51,40], level:'mid', range:178},
    handstand: {name:'Bananeira com Chapa', art:[44,72,73,74,75,53], frames:24, contact:3, level:'mid', range:175},
    cartwheel: {name:'Aú Batido', art:[36,76,77,78,79,49], frames:24, contact:3, level:'mid', range:182}
  };
  const chains = [
    ['front','crescent','turn'], ['mid','sweep','front'],
    ['crescent','cartwheel','high'], ['high','front','crescent'],
    ['sweep','handstand','turn'], ['turn','crescent','high']
  ];
  const lowChains = [
    ['lowSweep','lowFront','lowSide'], ['lowFront','handstand','lowLift'],
    ['lowSide','lowSweep','cartwheel'], ['lowTurn','lowLift','lowFront'],
    ['supported','lowSide','lowSweep'], ['lowLift','supported','lowTurn']
  ];
  const buttons = ['A','B','X','Y','LB','RB'];
  function build(keys, slot, crouching) {
    const phases = keys.map((key,index) => ({
      ...techniques[key], key, frames:techniques[key].frames??22, rank:2, travel:0,
      fraction:1/30, push:index===2?2:0, knockdown:false,
      contact:techniques[key].contact??2
    }));
    return {
      ...phases[0], phases, name:phases.map(phase=>phase.name).join(' → '),
      button:buttons[slot], signature:null, power:false, cost:0,
      rank:2, crouching, start:4, active:phases.reduce((total, phase) => total+phase.frames,0), end:9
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
    fighterPlans[CURTIS_ID] = 'A / B / X / Y / LB / RB: three-hit combos. Hold Down for six different grounded combos. 10% total, no power moves.';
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
  const forwardRoll = [7,8,9,10];
  const backwardRoll = [11,12,13,14];
  const hitPoses = {high:[56,57], mid:[58,59], low:[60,61]};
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
    if(p.hp<=0)return [62,63,64,67][Math.min(3,Math.floor(hitAge/5))];
    if(p.down>0) {
      if(p.down<15)return p.down<7?55:69;
      return [62,63,65,66][Math.min(3,Math.floor(hitAge/5))];
    }
    if(p.stun>0&&!p.guardStun) {
      const poses = hitPoses[p.impactKind] || hitPoses.mid;
      return poses[hitAge<9?0:1];
    }
    if(p.rollTime>0) {
      const forward = p.rollDirection===(p.mareRollFacing??p.dir);
      const sequence = forward?forwardRoll:backwardRoll;
      return sequence[Math.min(3,Math.floor(Math.max(0,24-p.rollTime)/6))];
    }
    if(p.takeoff>0)return 4;
    if(p.y>0)return 5;
    if(p.landing>0)return 6;
    if(p.attack!==null) {
      const base=move(p.attack,p.attackCrouched);
      if(p.at<base.start || p.at>=base.start+base.active)return p.attackCrouched?36:16;
      const phase=phaseAt(base,p.at);
      return phase.art[Math.floor(phase.art.length*phase.phaseFrame/phase.frames)];
    }
    if(p.block)return p.crouch?40:15;
    return p.crouch?3:2;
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
    ctx.scale(facing*scaleX,scaleY);
    const acrobatic = pose>=72;
    const index = acrobatic?pose-72:pose;
    const columns = acrobatic?4:8;
    ctx.drawImage(acrobatic?acrobatics:atlas,index%columns*cell,Math.floor(index/columns)*cell,
      cell,cell,-anchorX,-floorY,cell,cell);
    ctx.restore();
  }
  return {ready,portrait,install,move,strike,face,draw,planted,phaseAt,revision:'R6'};
})();
