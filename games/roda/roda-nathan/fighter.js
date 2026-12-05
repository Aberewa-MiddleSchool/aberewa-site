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
  const combat = load('combos.webp?v=full-poses-12');
  const acrobatics = load('acrobatics.webp?v=full-poses-12');
  const portrait = load('card.jpg?v=nathan-10');
  const stage = load('toledo-arena.webp');
  const ready = Promise.all([movement,combat,acrobatics,portrait,stage].map(image=>image.decode()))
    .then(()=>true,error=>{console.error('Nathan’s artwork failed to load',error);return false;});
  const arena = {name:'TOLEDO ROCKETS ARENA · OHIO', file:stage.src, owner:id};
  const sprites = window.RODAAngolaSprites;
  const art = window.RODANathanFrames;
  const scale = 1.04;
  const traversal = Object.freeze({
    duration:33,distance:168,evasion:'low',
    forward:'AÚ SEM MÃOS',backward:'SALTO PARA TRÁS'
  });

  const kicks = [
    ['Bênção','bencao','mid',7],
    ['Rasteira','rasteira','low',7],
    ['Meia-lua de frente','frente','mid',8],
    ['Chapa de costas baixa','lowback','low',8],
    ['Meia-lua de compasso','compasso','high',9],
    ['Aú batido','au','high',8],
    ['Queda de rins com chapa','queda','mid',9],
    ['Rabo de arraia','rabo','high',8],
    ['Chapa aérea','air-chapa','high',7],
    ['Chapa baixa girada','chapa-girada','low',8],
    ['Chapa com apoio','chapa-apoio','mid',7],
    ['Chapa baixa suspensa','chapa-suspensa','low',8]
  ];
  const chains = [[8, 2, 5], [9, 0, 10], [2, 5, 8], [11, 9, 4], [10, 8, 5], [5, 11, 10]];
  const lowChains = [[1, 11, 8], [3, 9, 5], [9, 2, 8], [11, 6, 10], [9, 10, 8], [11, 9, 5]];
  const damage = {normal:[3.2,3.5,4.5],power:[3.5,3.8,5.4]};
  const moves = sprites.eliteCombos(chains,kicks,art,scale,damage,false);
  const lowMoves = sprites.eliteCombos(lowChains,kicks,art,scale,damage,true);

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}) {
    roster[id]=[name,'Capoeira International'];
    profiles[id]={
      name,home,
      personality:'A friendly Toledo gymnast who also trained in Muay Thai. After a year in Brasil he plays exclusively with Capoeira International.',
      win:'Good game. I’ll take care of the invitations next time.',
      lose:'Well played. I’ll bring the schedule by myself.',
      pitch:155
    };
    fighterTraits[id]={height:181,build:1,speed:4.75,tempo:1,reach:1,power:1,accent:'#f4cc5a'};
    fighterPlans[id]='CAPOEIRA INTERNATIONAL · AERIAL CHAINS';
    characterMoves[id]=moves;
  }

  function move(player,slot) {
    return (player.attackCrouched?lowMoves:moves)[slot];
  }

  function draw(context,player,tick,attackPhase) {
    if(player.rollTime>0&&player.hp>0&&!player.stun&&!player.down){
      sprites.draw(context,acrobatics,player,sprites.acrobaticCel(player,traversal.duration),scale,player.groundRollFacing,art,'acrobatics');
      return;
    }
    const attacking=player.attack!==null&&player.hp>0&&!player.down&&!player.stun&&!player.rollTime;
    const cel=attacking?sprites.attackCel(move(player,player.attack),player.at,attackPhase,art.transitions):null;
    const atlas=cel===null?movement:combat;
    const frame=cel??sprites.movementCel(player,tick);
    sprites.draw(context,atlas,player,frame,scale,player.groundRollFacing,art,cel===null?'movement':'combos');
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

  window.RODANathan=Object.freeze({id,name,home,ready,arena,portrait,traversal,install,move,connects:sprites.connects,draw,spitBlood,face,chapter});
})();
