(() => {
  'use strict';

  const id = 37;
  const name = 'Adewale Adebayo';
  const home = 'Lagos, Nigeria · 19th century';
  const root = new URL('.',document.currentScript.src);
  const sprites = window.RODAAngolaSprites;
  const art = window.RODAAdewaleFrames;
  // Match Maré's standing height while keeping the original sprite proportions.
  const scale = 319/288;
  const traversal = Object.freeze({
    duration:35,distance:146,evasion:'high',
    forward:'AÚ BAIXO',backward:'MACACO'
  });

  const load = filename => {
    const image = new Image();
    image.src = new URL(filename,root).href;
    return image;
  };
  const movement = load('movement-ink.webp');
  const combat = load('combos-ink.webp');
  const acrobatics = load('acrobatics-ink.webp');
  const portrait = load('card.jpg');
  const studio = load('lagos-studio.webp');
  const arena = {
    name:'ADEWALE’S STUDIO · SALVADOR',file:studio.src,owner:id,
    theme:{title:'Drum',src:new URL('drum.mp3',root).href}
  };
  const ready = Promise.all([movement,combat,acrobatics,portrait,studio].map(image=>image.decode()))
    .then(()=>true,error=>{console.error('Adewale’s artwork failed to load',error);return false;});

  const kicks = [
    ['Bênção','bencao','mid',10],
    ['Rasteira de chão','rasteira','low',8],
    ['Meia-lua de compasso','compasso','high',9],
    ['Chapa baixa','lowback','low',9],
    ['Chapa de queda de rins','queda-chapa','low',9],
    ['Rabo de arraia','rabo','mid',10],
    ['Tesoura de chão','rasteira','low',8],
    ['Aú batido','au','high',10],
    ['Rasteira de palma','rasteira','low',11],
    ['Rabo de arraia de apoio','rabo-apoio','high',12],
    ['Chapa da negativa','chapa-negativa','low',11],
    ['Aú batido de saída','au-saida','mid',12]
  ];
  const chains = [[1, 4, 6], [4, 2, 7], [3, 1, 5], [6, 0, 4], [5, 4, 7], [1, 6, 5]];
  const lowChains = [[6, 4, 0], [1, 3, 6], [4, 1, 5], [3, 6, 4], [6, 4, 7], [1, 4, 5]];
  const damage = {normal:[3.4,3.6,4.2],power:[3.6,4.0,5.2]};
  const moves = sprites.eliteCombos(chains,kicks,art,scale,damage,false);
  const lowMoves = sprites.eliteCombos(lowChains,kicks,art,scale,damage,true);
  const heavyDamage={normal:[3.5,3.5,4,5],power:[3.5,3.5,4,4,5]};
  const heavy= sprites.eliteCombos([
    [8,0,7,10],[10,2,8,11],[3,8,11,9],[6,10,5,11],
    [8,4,10,9,11],[10,7,8,11,9]
  ],kicks,art,scale,heavyDamage,false,true);
  const lowHeavy=sprites.eliteCombos([
    [10,8,0,11],[8,3,10,9],[1,10,8,11],[4,8,11,10],
    [10,8,4,11,9],[8,10,6,9,11]
  ],kicks,art,scale,heavyDamage,true,true);
  const movesetNames=['Angola de Lagos','Fundo da Roda'];
  const movesFor=(moveset,low)=>moveset===1?(low?lowHeavy:heavy):(low?lowMoves:moves);


  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}) {
    roster[id]=[name,'Maré’s roda'];
    profiles[id]={
      name,home,
      personality:'A capoeirista from nineteenth-century Lagos. He woke up in Salvador in 2026 without knowing how he got there. He built a studio that felt like home and plays in Mestre Maré’s roda.',
      win:'Take a breath. The roda is still open.',
      lose:'I heard the call too late. Good game.',
      pitch:122
    };
    fighterTraits[id]={height:182,build:1,speed:4.45,tempo:1,reach:1,power:1,accent:'#e8ba70'};
    fighterPlans[id]='CAPOEIRA ANGOLA · LOW COUNTER CHAINS';
    characterMoves[id]=moves;
  }

  function move(player,slot) {
    return movesFor(player.attack===null?player.moveset:player.attackMoveset,player.attackCrouched)[slot];
  }

  function draw(context,player,tick,attackPhase) {
    if(player.rollTime>0&&player.hp>0&&!player.stun&&!player.down){
      sprites.draw(context,acrobatics,player,sprites.acrobaticCel(player,traversal.duration),scale,player.groundRollFacing,art,'acrobatics');
      return;
    }
    const attacking=player.attack!==null&&player.hp>0&&!player.down&&!player.stun&&!player.rollTime;
    const action=attacking?sprites.attackCel(move(player,player.attack),player.at,attackPhase,art.transitions):null;
    const frame=action??sprites.movementCel(player,tick);
    sprites.draw(context,action===null?movement:combat,player,frame,scale,player.groundRollFacing,art,action===null?'movement':'combos');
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

  const chapterPanels=[
    ['Adewale hesitates before a strange door outside a practice room in Lagos.',
     'Lagos, 1878. Adewale leaves his practice room. A strange light shines under the door.'],
    ['Adewale catches himself on the cobblestones of modern Salvador.',
     'He steps through and falls onto a street in Salvador. The year is 2026.'],
    ['Adewale makes a place for a berimbau in his new studio.',
     'He builds a studio with the things he remembers from Lagos. Mestre Maré comes by to play the opening toque.'],
    ['Adewale looks back as Dona Amélia stands in the doorway holding her key.',
     'Keys scrape against the door. He turns. Dona Amélia has crossed over too.']
  ].map(([alt,caption],index)=>[new URL('chapter-'+(index+1)+'.webp',root).href,caption,alt]);

  function chapter(opponent,bout) {
    openFourPanelChapter('When the berimbau calls','Lagos, 1878 · Salvador, 2026',
      chapterPanels,'ADEWALE ADEBAYO','NEXT: '+profiles[opponent].name.toUpperCase(),bout);
  }

  window.RODAAdewale=Object.freeze({
    id,name,home,ready,portrait,arena,traversal,install,move,movesetNames,movesFor,connects:sprites.connects,draw,spitBlood,face,chapter
  });
})();
