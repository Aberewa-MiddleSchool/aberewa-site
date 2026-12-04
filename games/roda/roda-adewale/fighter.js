(() => {
  'use strict';

  const id = 37;
  const name = 'Adewale Adebayo';
  const home = 'Lagos, Nigeria · 19th century';
  const root = new URL('.',document.currentScript.src);
  const sprites = window.RODAAngolaSprites;
  const art = window.RODAAdewaleFrames;
  const scale = 1.02;
  const rollDuration = 34;
  const rollCelsPerDirection = 10;

  const load = filename => {
    const image = new Image();
    image.src = new URL(filename,root).href;
    return image;
  };
  const movement = load('movement.webp?v=head-11');
  const combat = load('combos.webp?v=head-11');
  const rolls = load('rolls.webp');
  const portrait = load('card.jpg');
  const studio = load('lagos-studio.webp');
  const arena = {
    name:'ADEWALE’S STUDIO · SALVADOR',file:studio.src,owner:id,
    theme:{title:'Drum',src:new URL('drum.mp3',root).href}
  };
  const ready = Promise.all([movement,combat,rolls,portrait,studio].map(image=>image.decode()))
    .then(()=>true,error=>{console.error('Adewale’s artwork failed to load',error);return false;});

  const kicks = [
    {name:'Bênção',key:'bencao',level:'mid',contact:13},
    {name:'Rasteira de chão',key:'rasteira',level:'low',contact:12,visual:'sweep'},
    {name:'Meia-lua de compasso',key:'compasso',level:'high',contact:16},
    {name:'Chapa baixa',key:'lowback',level:'low',contact:14}
  ];
  const buttons = ['A','B','X','Y','LB','RB'];
  const routes = [[0,1],[1,3],[2,0],[3,1],[1,2],[3,0]];
  const lowRoutes = [[3,0],[1,3],[1,2],[3,1],[1,0],[3,1]];

  function combo(route,slot,crouching) {
    const power=slot>=4;
    const phases=route.map((index,i)=>{
      const kick=kicks[index];
      return {
        ...kick,index,frames:kick.contact+14,
        range:Math.round(art.reach[index]*scale)+40,
        damage:i?(power?8:6):5,rank:i&&power?3:2,
        push:i?3.5:0,travel:0,knockdown:i&&(power||kick.key==='rasteira')
      };
    });
    return {
      ...phases[0],name:phases.map(phase=>phase.name).join(' → '),
      button:buttons[slot],phases,active:phases.reduce((sum,phase)=>sum+phase.frames,0),
      start:crouching?4:5,end:12,cost:power?30:0,
      label:power?'TWO-HIT POWER':'TWO-HIT COMBO'
    };
  }
  const moves=routes.map((route,slot)=>combo(route,slot,false));
  const lowMoves=lowRoutes.map((route,slot)=>combo(route,slot,true));

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}) {
    roster[id]=[name,'Maré’s roda'];
    profiles[id]={
      name,home,
      personality:'A capoeirista from nineteenth-century Lagos. He woke up in Salvador in 2026 without knowing how he got there. He built a studio that felt like home and plays in Mestre Maré’s roda.',
      win:'Take a breath. The roda is still open.',
      lose:'I heard the call too late. Good game.',
      pitch:122
    };
    fighterTraits[id]={height:178,build:1,speed:3.65,tempo:1,reach:1,power:1,accent:'#e8ba70'};
    fighterPlans[id]='CAPOEIRA ANGOLA · TWO-HIT COMBOS';
    characterMoves[id]=moves;
  }

  function move(player,slot) {
    return (player.attackCrouched?lowMoves:moves)[slot];
  }

  function draw(context,player,tick,attackPhase) {
    if(player.rollTime>0&&player.hp>0&&!player.stun&&!player.down){
      sprites.draw(context,rolls,player,sprites.rollCel(player,rollDuration,rollCelsPerDirection),scale,player.groundRollFacing);
      return;
    }
    const attacking=player.attack!==null&&player.hp>0&&!player.down&&!player.stun&&!player.rollTime;
    const action=attacking?sprites.attackCel(move(player,player.attack),player.at,attackPhase,art.transitions):null;
    const frame=action??sprites.movementCel(player,tick);
    sprites.draw(context,action===null?movement:combat,player,frame,scale,player.groundRollFacing);
  }

  function face(canvas) {
    const context=canvas.getContext('2d');
    const width=portrait.naturalWidth;
    const height=width*canvas.height/canvas.width;
    context.drawImage(portrait,0,Math.max(0,(portrait.naturalHeight-height)*.18),width,height,
      0,0,canvas.width,canvas.height);
  }

  function spitBlood(player,particles) {
    sprites.spitBlood(player,particles,player.down?art.fallingMouth:art.recoilMouth);
  }

  function chapter(opponent,rivals,bout) {
    const panels=rivals?[
      [portrait.src,'The last year Adewale remembers in Lagos is 1878. He woke up in Salvador and still cannot explain how he got here.'],
      [studio.src,'Nathan comes to Adewale’s studio with a new schedule. Adewale sets both versions by the berimbau. “We’ll talk after the game.”']
    ]:[
      [portrait.src,'Adewale remembers leaving his practice room in nineteenth-century Lagos. The next street he saw was in Salvador in 2026.'],
      [studio.src,'He built his own studio in Salvador from what he remembered of home. Maré visits to play the opening toque.']
    ];
    openShortChapter(rivals?'Two invitations':'When the berimbau calls','Adewale’s Studio · Salvador, Bahia',
      panels,'MARÉ’S RODA','NEXT: '+profiles[opponent].name.toUpperCase(),bout);
  }

  window.RODAAdewale=Object.freeze({
    id,name,home,ready,portrait,arena,rollDuration,install,move,connects:sprites.connects,draw,spitBlood,face,chapter
  });
})();
