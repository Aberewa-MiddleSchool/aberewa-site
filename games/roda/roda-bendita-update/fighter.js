(() => {
  'use strict';
  const id = 24;
  const name = 'Bendita do Rosário';
  // Match Maré's standing height using the planted ginga cel's silhouette.
  const spriteScale = 319/470;
  const spritePivot = 320;
  const defenderRadius = 40;
  const root = new URL('.', document.currentScript.src);
  const load = file => {
    const image = new Image();
    image.src = new URL(file, root).href;
    return image;
  };
  const intro = new URL('intro.mp4',root).href;
  const portrait = load('history-portrait.webp');
  const stage = load('sawmill-comic.webp');
  const theme = {title:'São Bento Grande',src:new URL('sao-bento-grande.mp3',root).href};
  const art = Object.fromEntries(Object.entries({
    ginga:'bendita-ginga-ink.webp', action:'bendita-action-ink.webp', fall:'bendita-roll-ink.webp',
    roll:'bendita-ground-roll-ink.webp', defense:'bendita-defense-ink.webp', jump:'bendita-regular-jump-ink.webp',
    motion:'bendita-kick-motion-ink.webp', recovery:'bendita-kick-recovery-ink.webp',
    curves:'bendita-curves-ink.webp', angles:'bendita-angles-ink.webp', heavy:'bendita-volta-rosario-ink.webp'
  }).map(([key,file]) => [key,load(file)]));
  const ready = Promise.all([portrait,stage,...Object.values(art)].map(image=>image.decode()))
    .then(()=>true)
    .catch(error=>{console.error('Bendita artwork unavailable:',error);return false;});

  // Correct the source proportions around the floor anchor, including low and inverted poses.
  const heavyScale=[.88,.84,1.13,.85,.91,.89,1.13,.89,.86,.92,1.26,.94,.90,.93,1.10,.89];
  const size={
    ginga:[1,1,1,1,1,1],
    action:[1.04,1.02,1.06,1,.99,1],
    fall:[.96,1.02,1,.96,.95,.96],
    defense:[1,.97,.98,.99,1,1],
    roll:[.91,.87,.94,.96,.94,.88,.88,.91],
    jump:[1.11,1.11,1.12,1.14,1.13,1.15,1.11,1.08],
    motion:[1,1.01,1.05,1.04,1.02,1.04],
    recovery:[1.02,1.02,1.05,1,1,.99],
    curves:[1,1.02,1.03,1.03,1.01,1.02],
    angles:[1,1.02,1.03,1.03,1,1.05],
    heavy:[...heavyScale,...heavyScale.flatMap((factor,i)=>i%4===3?[]:[factor])]
  };

  // Choreography and poses from Bendita’s browser edition. Measure reach from the boot tip in the impact cel.
  const techniques = {
    front: ['Chapa de frente','mid',625,8,20,['action',0],['angles',0],['motion',0],['recovery',3]],
    turn: ['Armada','high',610,11,23,['action',1],['curves',2],['motion',1],['recovery',4]],
    sweep: ['Rasteira','low',630,10,23,['action',2],['curves',4],['motion',2],['recovery',5]],
    crescent: ['Meia-lua de frente','mid',570,10,22,['curves',1],['curves',0],['motion',3],['recovery',3]],
    rear: ['Meia-lua de costas','mid',560,11,24,['curves',3],['curves',2],['motion',4],['recovery',4]],
    outside: ['Queixada','mid',570,10,22,['curves',5],['curves',4],['recovery',0],['recovery',3]],
    side: ['Chapa lateral','mid',628,8,21,['angles',1],['angles',0],['motion',5],['recovery',3]],
    hammer: ['Martelo','mid',560,9,21,['angles',3],['angles',2],['recovery',1],['recovery',4]],
    heel: ['Rabo de arraia','mid',633,11,24,['angles',5],['angles',4],['recovery',2],['recovery',5]],
    voltaSweep: ['Rasteira de apoio','low',610,11,24,['heavy',2],['heavy',0],['heavy',1],['heavy',3]],
    voltaHeel: ['Meia-lua de compasso','high',610,12,25,['heavy',6],['heavy',4],['heavy',5],['heavy',7]],
    voltaChapa: ['Chapa de passagem','mid',611,10,24,['heavy',10],['heavy',8],['heavy',9],['heavy',11]],
    voltaAu: ['Aú batido','mid',613,12,25,['heavy',14],['heavy',12],['heavy',13],['heavy',15]]
  };
  const combos = [
    ['front','crescent','side','sweep'], ['outside','rear','turn','heel'],
    ['sweep','front','hammer','rear'], ['side','outside','crescent','turn'],
    ['crescent','hammer','side','heel'], ['rear','sweep','outside','front']
  ];
  const buildMoves=(sequences,heavy=false)=>sequences.map((sequence,slot)=>{
    const rank = slot >= 4 ? 3 : 1;
    const phases = sequence.map((key,index)=>{
      const [name,level,bootTip,windupTime,frames,impact,windup,transition,recover]=techniques[key];
      const contact=heavy?Math.max(6,windupTime-2):windupTime;
      const range=Math.round((bootTip-spritePivot)*spriteScale*size[impact[0]][impact[1]])+defenderRadius;
      const last=index===sequence.length-1;
      const sweep=key==='sweep'||key==='voltaSweep';
      const bridge=impact[0]==='heavy'?16+((impact[1]-2)/4)*3:null;
      return {name,key,level,range,contact,frames:frames-(heavy?3:0),impact,windup,transition,recover,bridge,
        rank:heavy&&last?3:rank,damage:heavy?(last&&rank===3?6:4):rank===3?4:3,
        travel:heavy&&index===0?.9:0,push:last?(heavy?6:3):0,
        hitStun:heavy?35:undefined,visual:sweep?'sweep':undefined,
        knockdown:last&&(heavy||sweep||key==='heel')};
    });
    return {...phases[0],phases,name:phases.map(phase=>phase.name).join(' · '),
      button:['A','B','X','Y','LB','RB'][slot],start:3,end:heavy?13:9,cost:heavy?(rank===3?48:15):0,
      active:phases.reduce((time,phase)=>time+phase.frames,0)};
  });

  const moves=buildMoves(combos);
  const heavyMoves=buildMoves([
    ['voltaSweep','crescent','voltaChapa','voltaAu'],
    ['voltaChapa','rear','voltaSweep','voltaHeel'],
    ['voltaSweep','side','voltaAu','voltaChapa'],
    ['outside','voltaChapa','voltaHeel','voltaSweep'],
    ['voltaSweep','voltaChapa','turn','voltaAu','voltaHeel'],
    ['voltaChapa','voltaSweep','voltaHeel','heel','voltaAu']
  ],true);
  const movesetNames=['Rosário','Volta do Rosário'];
  const movesFor=(moveset)=>moveset===1?heavyMoves:moves;
  const move=(player,slot)=>movesFor(player.attack===null?player.moveset:player.attackMoveset)[slot];

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}){
    roster[id]=[name,'Capoeira Angola · Salvador'];
    profiles[id]={name,home:'Salvador, Bahia',personality:'Bendita grew up in nineteenth-century Bahia. She found herself in Brasil in 2026 without knowing how she got there.',
      win:'The roda goes on.',lose:'Another game.',pitch:168};
    fighterTraits[id]={height:182,build:1,speed:3.35,tempo:1,reach:1,power:1,accent:'#c29454'};
    fighterPlans[id]='SIX FOUR-HIT CAPOEIRA CHAINS · GROUNDED ROLLS';
    characterMoves[id]=moves;
  }

  function connects(p,opponent,phase){
    return phase.phaseFrame>=phase.contact && phase.phaseFrame<phase.contact+5
      && Math.abs(p.x-opponent.x)<phase.range;
  }

  function kickPose(move,age,attackPhase) {
    if(age<move.start)return ['ginga',1];
    if(age>=move.start+move.active)return move.phases.at(-1).recover;
    const phase=attackPhase(move,age);
    const t=phase.phaseFrame;
    if(phase.bridge!==null){
      if(t<phase.contact*.20)return phase.windup;
      if(t<phase.contact*.42)return ['heavy',phase.bridge];
      if(t<phase.contact*.73)return phase.transition;
      if(t<phase.contact)return ['heavy',phase.bridge+1];
      if(t<phase.contact+5)return phase.impact;
      return t<phase.contact+8?['heavy',phase.bridge+2]:phase.recover;
    }
    if(t<phase.contact*.45)return phase.windup;
    if(t<phase.contact)return phase.transition;
    if(t<phase.contact+5)return phase.impact;
    return phase.recover;
  }

  function pose(p,tick,attackPhase) {
    const hitAge=tick-p.hitAt;
    if(p.hp<=0||p.down>0){
      if(p.hp>0&&p.down<14)return ['fall',p.down<7?5:4];
      if(hitAge<6)return ['action',4];
      return hitAge<12?['fall',1]:['action',5];
    }
    if(p.stun>0&&!p.guardStun)return hitAge<8?['action',4]:['defense',3];
    if(p.rollTime>0){
      const frame=Math.min(7,Math.floor((24-p.rollTime)/3));
      return ['roll',p.rollDirection===(p.groundRollFacing||p.dir)?frame:7-frame];
    }
    if(p.takeoff>0||p.y>0||p.landing>0){
      if(p.landing>0)return ['jump',p.landing>3?6:7];
      if(p.takeoff>0)return ['jump',p.takeoff>1?0:1];
      return ['jump',p.vy>8?2:p.vy>0?3:p.vy>-8?4:5];
    }
    if(p.attack!==null)return kickPose(move(p,p.attack),p.at,attackPhase);
    if(p.block)return ['defense',p.guardStun?5:4];
    if(p.crouch)return ['defense',2];
    if(!p.travelDirection)return ['ginga',1];
    const step=Math.floor(p.travelDistance/18);
    const cycle=[0,1,2,1,3,4,5,4];
    return ['ginga',cycle[step%cycle.length]];
  }

  function draw(context,p,tick,attackPhase){
    const [sheet,frame]=pose(p,tick,attackPhase);
    const columns=sheet==='roll'||sheet==='jump'||sheet==='heavy'?4:3;
    const facing=p.rollTime>0&&p.groundRollFacing||p.dir;

    context.save();
    context.fillStyle='#231b16a0';
    context.beginPath();
    context.ellipse(p.x,592,Math.max(26,64-p.y*.12),10,0,0,Math.PI*2);
    context.fill();
    context.translate(p.x,590-p.y);
    context.scale(facing*spriteScale,spriteScale);
    const correction=size[sheet]?.[frame]??1;
    // The jump sheet already has a little air below the feet; keep that lift as authored.
    const pivotY=sheet==='jump'&&frame>=2&&frame<=5?512:532;
    context.drawImage(art[sheet],frame%columns*640,Math.floor(frame/columns)*560,
      640,560,-spritePivot*correction,pivotY*(1-correction)-532,640*correction,560*correction);
    context.restore();
  }

  function face(canvas){
    const context=canvas.getContext('2d');
    const cropWidth=portrait.naturalWidth;
    const cropHeight=cropWidth*canvas.height/canvas.width;
    context.drawImage(portrait,0,0,cropWidth,cropHeight,0,0,canvas.width,canvas.height);
  }

  const chapterPanels=[
    ['Bendita turns toward the sound of a key in an old Salvador courtyard.',
     'Salvador, 1878. Bendita hears the click of Amélia’s key across the Rosário courtyard.'],
    ['Bendita braces herself as light breaks across the archway.',
     'The archway fills with light. Bendita stumbles through.'],
    ['Bendita stands in a sunlit sawmill, looking out at a place she almost recognizes.',
     'She wakes in a sawmill in 2026. The smell of cut wood is the first thing she recognizes.'],
    ['Bendita lowers into her guard when Dona Amélia appears at the sawmill.',
     'Amélia reaches the sawmill with the key still in her hand. Bendita lowers into her guard.']
  ].map(([alt,caption],index)=>[new URL('chapter-'+(index+1)+'.webp',root).href,caption,alt]);

  function chapter(opponent,bout){
    openFourPanelChapter('The year she woke up','Bendita’s Sawmill · Salvador, Bahia',chapterPanels,
      'BENDITA DO ROSÁRIO','NEXT: '+profiles[opponent].name.toUpperCase(),bout);
  }

  window.RODABendita={id,portrait,stage,theme,intro,ready,install,move,movesFor,movesetNames,connects,draw,face,chapter};
})();
