(() => {
  'use strict';
  const id = 24;
  const name = 'Bendita do Rosário';
  const spriteScale = 303/474;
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
  const stage = load('sawmill.webp');
  const theme = {title:'São Bento Grande',src:new URL('sao-bento-grande.mp3',root).href};
  const art = Object.fromEntries(Object.entries({
    ginga:'bendita-ginga.png', action:'bendita-action.png', fall:'bendita-roll.png',
    roll:'bendita-ground-roll.webp', defense:'bendita-defense.webp', jump:'bendita-regular-jump.webp',
    motion:'bendita-kick-motion.webp', recovery:'bendita-kick-recovery.webp',
    curves:'bendita-curves.webp', angles:'bendita-angles.webp'
  }).map(([key,file]) => [key,load(file)]));
  const ready = Promise.all([portrait,stage,...Object.values(art)].map(image=>image.decode()))
    .then(()=>true)
    .catch(error=>{console.error('Bendita artwork unavailable:',error);return false;});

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
    heel: ['Rabo de arraia','mid',633,11,24,['angles',5],['angles',4],['recovery',2],['recovery',5]]
  };
  const combos = [
    ['front','crescent','side','sweep'], ['outside','rear','turn','heel'],
    ['sweep','front','hammer','rear'], ['side','outside','crescent','turn'],
    ['crescent','hammer','side','heel'], ['rear','sweep','outside','front']
  ];
  const moves = combos.map((sequence,slot)=>{
    const rank = slot >= 4 ? 3 : 1;
    const phases = sequence.map((key,index)=>{
      const [name,level,bootTip,contact,frames,impact,windup,transition,recover]=techniques[key];
      const range=Math.round((bootTip-spritePivot)*spriteScale)+defenderRadius;
      const last=index===sequence.length-1;
      return {name,key,level,range,contact,frames,impact,windup,transition,recover,rank,
        damage:rank===3?4:3,travel:0,push:last?3:0,knockdown:last&&(key==='sweep'||key==='heel')};
    });
    return {...phases[0],phases,name:phases.map(phase=>phase.name).join(' · '),
      button:['A','B','X','Y','LB','RB'][slot],start:3,end:9,cost:0,
      active:phases.reduce((time,phase)=>time+phase.frames,0)};
  });

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}){
    roster[id]=[name,'Capoeira Angola · Salvador'];
    profiles[id]={name,home:'Salvador, Bahia',personality:'Bendita grew up in nineteenth-century Bahia. She found herself in Brasil in 2026 without knowing how she got there.',
      win:'The roda goes on.',lose:'Another game.',pitch:168};
    fighterTraits[id]={height:174,build:1,speed:3.35,tempo:1,reach:1,power:1,accent:'#c29454'};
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
    if(p.attack!==null)return kickPose(moves[p.attack],p.at,attackPhase);
    if(p.block)return ['defense',p.guardStun?5:4];
    if(p.crouch)return ['defense',2];
    if(!p.travelDirection)return ['ginga',1];
    const step=Math.floor(p.travelDistance/18);
    const cycle=[0,1,2,1,3,4,5,4];
    return ['ginga',cycle[step%cycle.length]];
  }

  function draw(context,p,tick,attackPhase){
    const [sheet,frame]=pose(p,tick,attackPhase);
    const columns=sheet==='roll'||sheet==='jump'?4:3;
    const facing=p.rollTime>0&&p.groundRollFacing||p.dir;

    context.save();
    context.fillStyle='#231b16a0';
    context.beginPath();
    context.ellipse(p.x,592,Math.max(26,64-p.y*.12),10,0,0,Math.PI*2);
    context.fill();
    context.translate(p.x,590-p.y);
    context.scale(facing*spriteScale,spriteScale);
    context.drawImage(art[sheet],frame%columns*640,Math.floor(frame/columns)*560,
      640,560,-spritePivot,-532,640,560);
    context.restore();
  }

  function face(canvas){
    const context=canvas.getContext('2d');
    const cropWidth=portrait.naturalWidth;
    const cropHeight=cropWidth*canvas.height/canvas.width;
    context.drawImage(portrait,0,0,cropWidth,cropHeight,0,0,canvas.width,canvas.height);
  }

  function chapter(opponent,bout){
    const panels=[
      [portrait.src,'Bendita remembers leaving the Rosário courtyard in the 1800s. In 2026 she wakes up in Bahia and cannot explain how she got there.'],
      [stage.src,'The sawmill still smells of cut wood. When the berimbau calls, the rhythm is one thing she recognizes.']
    ];
    openShortChapter('The year she woke up','Bendita’s Sawmill · Salvador, Bahia',panels,
      'BENDITA DO ROSÁRIO','NEXT: '+profiles[opponent].name.toUpperCase(),bout);
  }

  window.RODABendita={id,portrait,stage,theme,intro,ready,install,connects,draw,face,chapter};
})();
