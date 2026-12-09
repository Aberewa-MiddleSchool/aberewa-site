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
  // The planted stance is 287 pixels tall in the atlas, matching Maré at 319 on screen.
  const scale = 319/287;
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
    fighterTraits[id]={height:182,build:1,speed:4.75,tempo:1,reach:1,power:1,accent:'#f4cc5a'};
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
    sprites.spitBlood(player,particles,player.down?[-102,-195]:[-64,-291]);
  }

  function face(canvas) {
    const context=canvas.getContext('2d');
    const width=portrait.naturalWidth;
    const height=width*canvas.height/canvas.width;
    context.drawImage(portrait,0,Math.max(0,(portrait.naturalHeight-height)*.20),width,height,
      0,0,canvas.width,canvas.height);
  }

  const comic=[
    {
      title:'Everyone is invited',image:'comic-1-ink.webp',
      alt:'Nathan smiles as he brings water to Mestre Maré’s students. The class gathers around him and Maré.',
      dialogue:'Nathan: “I brought enough for everyone. Maré, why don’t you let me handle the invitations?”'
    },{
      title:'Two start times',image:'comic-2-ink.webp',
      alt:'Nathan smiles as he hands Coxa an invitation. Adewale finds a second version and lays the two side by side.',
      dialogue:'Adewale: “Same names. The time is different.” Nathan: “A few people needed a little extra time. I thought you’d understand.”'
    },{
      title:'One circle',image:'comic-3-ink.webp',
      alt:'Adewale puts both schedules beside the berimbau. Maré’s students stand together as Nathan steps into the roda.',
      dialogue:'Maré: “You looked every student in the eye and told them the door was open.” Nathan smiles. “It was. I just decided who would get through it.”'
    },{
      title:'What he came for',image:'comic-5-ink.webp',
      alt:'Adewale confronts Nathan at the edge of the roda. Nathan keeps smiling as Maré’s students stand behind them.',
      dialogue:'Adewale: “You wanted his school?” Nathan: “I wanted every one of you to go home thinking the others left you out. I’d have done it for free.”'
    },{
      title:'Still smiling',image:'comic-6-ink.webp',
      alt:'Maré lifts the berimbau as the students stand together. Nathan waits at the foot of the berimbau with the same smile.',
      dialogue:'Maré: “Look around. Everyone came.” Nathan smiles at the whole class. “I know. Now I get to find out who cries for whom.”'
    },{
      title:'Coxa’s paper',image:'comic-handover.webp',
      alt:'With the other fighters gathered in the studio, Coxa hands Nathan the intact paper.',
      dialogue:'Coxa gives Nathan the paper he asked her to bring. The other fighters are still in the room.'
    },{
      title:'The last word',image:'comic-uppercut.webp',
      alt:'Two silent panels. Nathan rips Coxa’s paper while the fighters watch. Eyesland Shabazz comes in immediately and knocks him out with an uppercut.'
    }
  ];
  let comicPage=0, comicBout, comicIsFinal;
  function paintChapter(){
    const page=comic[comicPage];
    const stageLabel='PAGE '+(comicPage+1)+' / '+comic.length;
    openCoxaPage({
      title:page.title,alt:page.alt,
      source:new URL(page.image,root).href
    },'NATHAN MERCER · '+stageLabel,comicIsFinal?'FINAL BOUT':'MARÉ’S RODA',comicBout,'nathan-comic');
    $('#storyplace').textContent='Maré’s studio · Salvador, Bahia';
    if(page.dialogue){
      const caption=document.createElement('p');
      caption.className='nathan-comic-dialogue';
      caption.textContent=page.dialogue;
      $('#story .family-comic').append(caption);
    }
    $('#storyadvance').textContent=comicPage===comic.length-1?'A · ENTER THE RODA':'A · NEXT PAGE';
  }
  function chapter(finale,bout){
    comicPage=0;comicBout=bout;comicIsFinal=finale;
    paintChapter();
  }
  function advanceChapter(){
    if(comicPage===comic.length-1)return false;
    comicPage++;
    paintChapter();
    return true;
  }

  window.RODANathan=Object.freeze({id,name,home,ready,arena,portrait,traversal,install,move,connects:sprites.connects,draw,spitBlood,face,chapter,advanceChapter});
})();
