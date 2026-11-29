// Playable tribute to Mestre Curtis Pierre, the Samba Man of New Orleans.
const CURTIS_ID = 24;
const mestreCurtis = (() => {
  const root = new URL('./', document.currentScript.src);
  const image = name => {
    const item = new Image();
    item.src = new URL(name, root).href;
    return item;
  };
  const combat = image('combat.webp');
  const rolls = image('rolls.webp');
  const portrait = image('card.webp');
  const seated = image('seated.webp');
  const ready = Promise.all([combat, rolls, portrait, seated].map(item => item.decode()))
    .then(() => true).catch(error => {
      console.error('Mestre Curtis artwork unavailable:', error);
      return false;
    });
  const techniques = {
    front: {name:'Chapa de Frente', clip:2, level:'mid', range:179},
    sweep: {name:'Rasteira', clip:3, level:'low', range:166},
    turn: {name:'Rabo de Arraia', clip:4, level:'mid', range:188}
  };
  const chains = [
    ['front','sweep','turn'], ['sweep','front','turn'],
    ['turn','front','sweep'], ['front','turn','sweep'],
    ['sweep','turn','front'], ['turn','sweep','front']
  ];
  const lowChains = chains.map(keys => [keys[1], keys[0], keys[2]]);
  const buttons = ['A','B','X','Y','LB','RB'];
  function build(keys, slot, crouching) {
    const frames = 22;
    const phases = keys.map((key,index) => ({
      ...techniques[key], key, frames, rank:2, travel:0,
      fraction:1/30, push:index===2?2:0, knockdown:false,
      contact:3
    }));
    return {
      ...phases[0], phases, name:phases.map(phase=>phase.name).join(' → '),
      button:buttons[slot], signature:null, power:false, cost:0,
      rank:2, crouching, start:4, active:frames*3, end:9
    };
  }
  const regular = chains.map((keys,slot)=>build(keys,slot,false));
  const low = lowChains.map((keys,slot)=>build(keys,slot,true));
  function install() {
    profiles[CURTIS_ID] = {
      name:'Mestre Curtis', home:'New Orleans',
      personality:'A tribute to Mestre Curtis Pierre, the Samba Man and Capoeira Angola teacher.',
      win:'The roda continues.', lose:'The roda continues.', pitch:110
    };
    fighterTraits[CURTIS_ID] = {
      height:176, build:1, speed:3.7, tempo:1, reach:1, power:1,
      style:'Capoeira Angola', accent:'#e6a135', variant:0
    };
    fighterPlans[CURTIS_ID] = 'A / B / X / Y / LB / RB: three grounded contacts, 10% total, no power moves';
    characterMoves[CURTIS_ID] = regular;
    roster[CURTIS_ID] = ['Mestre Curtis','The Samba Man · New Orleans · tribute'];
    playableIds.push(CURTIS_ID);
  }
  function move(slot,crouched) { return (crouched?low:regular)[slot] || regular[0]; }
  function strike(p, opponent, phase) {
    return Math.floor(6*phase.phaseFrame/phase.frames)===phase.contact &&
      Math.abs(p.x-opponent.x)<=phase.range;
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
  // Constant source-pixel scale, with each pose grounded at its painted sole/hand line.
  // Constanca stands about 321px tall; even a full 512px Curtis cell is capped at 304px.
  const renderSize=304;
  const scale=renderSize/512;
  const combatFloor=[486,485,489,479,485,488];
  const rollFloor=[452,453,443,461,463,463];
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
  function draw(p) {
    let source=combat, pose=0, facing=p.dir;
    if(p.hp<=0||p.down>0)source=seated;
    else if(p.stun>0)pose=5;
    else if(p.rollTime>0) {
      source=rolls;
      pose=Math.max(0,Math.min(5,Math.floor((24-p.rollTime)/4)));
      facing=p.abimbolaRollFacing ?? p.dir;
      if(p.rollDirection!==facing)pose=5-pose;
    } else if(p.attack!==null) {
      const attack=move(p.attack,p.attackCrouched);
      if(p.at>=attack.start&&p.at<attack.start+attack.active) {
        pose=phaseAt(attack,p.at).clip;
      }
    } else if(p.crouch) pose=3;
    else if(inJump(p)) pose=1;
    else pose=0; // Fixed planted ginga; no whole-body idle oscillation.
    if(!source.naturalWidth)return;
    ctx.save();
    ctx.fillStyle='#14191555';
    ctx.beginPath();
    ctx.ellipse(p.x,591,35,6,0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,590-p.y);
    ctx.scale(facing,1);
    if(source===seated) {
      const height=renderSize*seated.naturalHeight/seated.naturalWidth;
      ctx.drawImage(seated,-renderSize/2,-height*1010/1024,renderSize,height);
    } else {
      const floor=(source===rolls?rollFloor:combatFloor)[pose];
      ctx.drawImage(source,(pose%3)*512,Math.floor(pose/3)*512,512,512,-renderSize/2,-floor*scale,renderSize,renderSize);
    }
    ctx.restore();
  }
  return {ready,portrait,install,move,strike,face,draw,planted,phaseAt,revision:'R3'};
})();