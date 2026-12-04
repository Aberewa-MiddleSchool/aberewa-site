(() => {
  'use strict';

  const id = 36;
  const name = 'Nathan Mercer';
  const home = 'Toledo, Ohio · One year in Brasil';
  const root = new URL('.',document.currentScript.src);
  const load = filename => {
    const image = new Image();
    image.src = new URL(filename,root).href;
    return image;
  };
  const movement = load('movement.webp?v=reactions-10');
  const combat = load('combos.webp');
  const rolls = load('rolls.webp');
  const portrait = load('card.jpg?v=nathan-10');
  const stage = load('toledo-arena.webp');
  const ready = Promise.all([movement,combat,rolls,portrait,stage].map(image=>image.decode()))
    .then(()=>true,error=>{console.error('Nathan’s artwork failed to load',error);return false;});
  const arena = {name:'TOLEDO ROCKETS ARENA · OHIO', file:stage.src, owner:id};
  const sprites = window.RODAAngolaSprites;
  const art = window.RODANathanFrames;
  const scale = 1.04;
  const rollDuration = 36;
  const rollCelsPerDirection = 10;

  const kicks = [
    ['Bênção','bencao','mid',8],
    ['Rasteira','rasteira','low',8],
    ['Meia-lua de frente','frente','mid',9],
    ['Chapa de costas baixa','lowback','low',10],
    ['Meia-lua de compasso','compasso','high',11],
    ['Aú batido','au','high',11],
    ['Queda de rins com chapa','queda','mid',12],
    ['Rabo de arraia','rabo','high',11]
  ];
  const buttons = ['A','B','X','Y','LB','RB'];
  const chains = [
    [0,2,5], [1,3,0], [2,4,7], [3,5,6], [4,6,5], [1,5,7]
  ];
  const lowChains = [
    [1,3,0], [3,1,6], [1,0,3], [3,6,1], [1,3,6], [3,0,1]
  ];

  function combo(chain,slot,crouching) {
    const power=slot>=4;
    const phases=chain.map((index,position)=>{
      const [name,key,level,windup]=kicks[index];
      const contact=windup+4;
      const final=position===chain.length-1;
      const sweep=key==='rasteira';
      return {
        name,key,level,contact,frames:contact+14, index,
        rank:power&&final?3:2, damage:(power?[4,5,7]:[3,4,5])[position],
        range:Math.round(art.reach[index]*scale)+40,
        push:final?4:0, travel:0, knockdown:final&&(power||sweep), visual:sweep?'sweep':'kick'
      };
    });
    return {
      ...phases[0],name:phases.map(phase=>phase.name).join(' → '),
      button:buttons[slot],phases,active:phases.reduce((time,phase)=>time+phase.frames,0),
      start:crouching?5:6,end:power?15:12,cost:power?30:0,
      label:power?'THREE-HIT POWER':'THREE-HIT COMBO', crouching
    };
  }

  const moves=chains.map((chain,slot)=>combo(chain,slot,false));
  const crouchingMoves=lowChains.map((chain,slot)=>combo(chain,slot,true));

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}) {
    roster[id]=[name,'Capoeira International'];
    profiles[id]={
      name,home,
      personality:'A friendly Toledo gymnast who also trained in Muay Thai. After a year in Brasil he plays exclusively with Capoeira International.',
      win:'Good game. I’ll take care of the invitations next time.',
      lose:'Well played. I’ll bring the schedule by myself.',
      pitch:155
    };
    fighterTraits[id]={height:181,build:1,speed:3.75,tempo:1,reach:1,power:1,accent:'#f4cc5a'};
    fighterPlans[id]='CAPOEIRA INTERNATIONAL · THREE-HIT COMBOS';
    characterMoves[id]=moves;
  }

  function move(player,slot) {
    return (player.attackCrouched?crouchingMoves:moves)[slot];
  }

  function draw(context,player,tick,attackPhase) {
    if(player.rollTime>0&&player.hp>0&&!player.stun&&!player.down){
      sprites.draw(context,rolls,player,sprites.rollCel(player,rollDuration,rollCelsPerDirection),scale,player.groundRollFacing);
      return;
    }
    const attacking=player.attack!==null&&player.hp>0&&!player.down&&!player.stun&&!player.rollTime;
    const cel=attacking?sprites.attackCel(move(player,player.attack),player.at,attackPhase,art.transitions):null;
    const atlas=cel===null?movement:combat;
    const frame=cel??sprites.movementCel(player,tick);
    sprites.draw(context,atlas,player,frame,scale,player.groundRollFacing);
  }

  function spitBlood(player,particles) {
    sprites.spitBlood(player,particles,player.down?[-95,-182]:[-60,-272]);
  }

  function face(canvas) {
    const context=canvas.getContext('2d');
    const width=portrait.naturalWidth;
    const height=width*canvas.height/canvas.width;
    context.drawImage(portrait,0,Math.max(0,(portrait.naturalHeight-height)*.20),width,height,
      0,0,canvas.width,canvas.height);
  }

  function chapter(playerIsNathan,finale,bout) {
    const panels=playerIsNathan?[
      [portrait.src,'Nathan greets the players, brings water, and volunteers to handle the invitations. He knows everyone’s name.'],
      [stage.src,'He sends two start times. Everyone who arrives late loses a place. By morning, the only names left are people who owe him a favor.']
    ]:[
      [portrait.src,'Nathan sets out water and hands you the schedule with an easy smile. “I’ve made room for everybody,” he says.'],
      [stage.src,'You lay two invitations side by side. Same roster, different start times. He’s been sending players away for showing up when he told them to.']
    ];
    openShortChapter(finale?'The last invitation':'He made room',
      'Toledo, Ohio',panels,'NATHAN MERCER · CAPOEIRA INTERNATIONAL',
      playerIsNathan?'NATHAN MERCER':'NEXT: NATHAN MERCER',bout);
  }

  window.RODANathan=Object.freeze({id,name,home,ready,arena,portrait,rollDuration,install,move,connects:sprites.connects,draw,spitBlood,face,chapter});
})();
