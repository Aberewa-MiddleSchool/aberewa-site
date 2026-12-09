(() => {
  'use strict';

  const id=39;
  const name='Jordan Brooks';
  const home='Toledo, Ohio · now in Salvador, Bahia, Brasil';
  const root=new URL('.',document.currentScript.src);
  const sprites=window.RODAAngolaSprites;
  const traversal=Object.freeze({
    duration:27,distance:142,backwardDistance:86,defaultMovement:true,evasion:'low',
    forward:'FRONT TUCK',backward:'BACK TUCK'
  });

  function load(file){
    const image=new Image();
    image.src=new URL(file,root).href;
    return image;
  }

  const portrait=load('card.jpg');
  const movement=load('movement-ink.webp');
  const flips=load('flips-ink.webp');
  const front=load('front-chains-ink.webp');
  const back=load('back-chains-ink.webp');
  const comic=new URL('the-open-door-ink.webp',root).href;
  const ready=Promise.all([portrait,movement,flips,front,back].map(image=>image.decode())).then(()=>true,error=>{
    console.error('Jordan’s artwork did not load',error);
    return false;
  });

  const chains=[
    ['A', 1,0,'Landing Arc',      ['Bênção','bencao','mid',203], ['Queixada','queixada','high',200]],
    ['B', 1,4,'Low Landing',      ['Meia-lua de frente','frente','high',192], ['Rasteira','rasteira','low',228]],
    ['X',-1,0,'Rebound',          ['Chapa baixa','chapa','low',193], ['Queixada','queixada','high',216]],
    ['Y',-1,4,'Turn the Line',    ['Bênção','bencao','mid',211], ['Rabo de arraia','rabo','mid',232]],
    ['LB',1,8,'Rocket Arc',       ['Aú batido','au','high',232], ['Chapa','chapa','mid',227]],
    ['RB',-1,8,'Glass City Turn', ['Rasteira','rasteira','low',230], ['Meia-lua de compasso','compasso','high',235]]
  ];

  const moves=chains.map(([button,direction,base,signature,...hits],slot)=>{
    const power=slot>=4;
    const phases=hits.map(([name,key,level,range],step)=>{
      const last=step===1;
      return {name,key,level,range,pose:base+step*2+1,frames:last?16:12,contact:last?6:4,
        contactWindow:5,damage:(power?[8,11]:[5,7])[step],rank:power?3:2,travel:0,
        hitStun:last?24:20,push:last?5:0,knockdown:last&&(power||level==='low'),
        visual:level==='low'?'sweep':'kick'};
    });
    return {...phases[0],button,direction,base,signature,phases,
      name:phases.map(phase=>phase.name).join(' → '),start:2,active:28,end:10,
      cost:power?30:0,power,label:power?'FLIP · TWO-HIT POWER':'FLIP · TWO-HIT COMBINATION'};
  });

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}){
    roster[id]=[name,'The open-door coach'];
    profiles[id]={name,home,pitch:142,
      personality:'A 32-year-old African American coach from Toledo. The rec center gave him his first place to train. He keeps the door open at his roda in Salvador.',
      win:'Leave the door open. There’s room for one more.',
      lose:'I’ll be here for the next round.'};
    fighterTraits[id]={height:182,build:1,speed:5.35,tempo:1,reach:1,power:1,accent:'#f6bf4b'};
    fighterPlans[id]='TOWARD: FRONT TUCK · AWAY: BACK TUCK | EVERY ATTACK FOLLOWS A FLIP';
    characterMoves[id]=moves;
  }

  function request(player,slot,training){
    const move=moves[slot];
    if(!move||player.stun>0||player.down>0||player.hp<=0||player.y>0||player.takeoff>0||player.vy)return;
    if(!training&&player.meter<move.cost)return;
    player.jordanFollowup=slot;
  }

  function queuedDirection(player){
    return (moves[player.jordanFollowup]?.direction??0)*player.dir;
  }

  function settleFlip(player,forward){
    const slot=player.jordanFollowup;
    if(moves[slot]?.direction!==(forward?1:-1))return null;
    cancel(player);
    return slot;
  }

  function cancel(player){player.jordanFollowup=null;}

  function cpu(player,opponent,dt,normal){
    const distance=Math.abs(player.x-opponent.x);
    player.aiWait-=dt;
    if(player.attack!==null||player.rollTime>0||player.jordanFollowup!=null||player.stun>0||player.down>0)return null;
    const incoming=opponent.attack!==null&&distance<200;
    const preparing=opponent.attack!==null&&opponent.at<8;
    const chase=distance<126&&(opponent.vx*player.dir<-.65||preparing&&normal);
    if(incoming&&normal&&!chase)return {x:0,y:0,guard:true};
    if(player.aiWait<=0&&distance<=290){
      const power=player.meter>=30&&Math.random()<(normal?.66:.30);
      const slot=chase?(power?5:Math.random()<.5?2:3):(power?4:opponent.crouch?0:Math.random()<.5?0:1);
      request(player,slot,false);
      player.aiWait=normal?29:51;
      return null;
    }
    return {x:distance>245?player.dir*.85:0,y:0,
      guard:normal&&distance<170&&opponent.attack!==null&&player.aiWait>0};
  }

  function stance(player,tick){
    if(player.hp<=0||player.down>0)return tick-player.hitAt<8?9:player.hp>0&&player.down<11?11:10;
    if(player.stun>0&&!player.guardStun)return player.stun>7?8:9;
    if(player.takeoff>0)return 4;
    if(player.y>0)return player.vy>0?5:6;
    if(player.landing>0)return 7;
    if(player.block)return player.crouch?3:1;
    if(player.crouch)return 2;
    return 0;
  }

  function draw(context,player,tick,attackPhase){
    if(player.rollTime>0&&player.hp>0&&!player.stun&&!player.down){
      const facing=player.groundRollFacing??player.dir;
      const progress=1-player.rollTime/traversal.duration;
      const row=player.rollDirection===facing?0:6;
      const frame=row+Math.min(5,Math.floor(progress*6));
      const arc=Math.max(0,(progress-.14)/.72);
      const lift=arc<1?73*Math.sin(Math.PI*arc):0;
      sprites.draw(context,flips,{...player,y:lift},frame,1,facing);
      return;
    }
    const active=player.attack!==null&&player.hp>0&&!player.stun&&!player.down;
    if(!active){
      sprites.draw(context,movement,player,stance(player,tick),1);
      return;
    }
    const move=moves[player.attack];
    const phase=attackPhase(move,player.at);
    const age=player.at-move.start;
    if(age>=move.active+5){
      sprites.draw(context,movement,player,0,1);
      return;
    }
    const contact=age>=0&&age<move.active&&phase.phaseFrame>=phase.contact&&phase.phaseFrame<phase.contact+phase.contactWindow;
    const frame=contact?phase.pose:move.base+(phase.phase>0||phase.phaseFrame>=phase.contact?2:0);
    sprites.draw(context,move.direction>0?front:back,player,frame,1);
  }

  function face(canvas){
    const width=portrait.naturalWidth*.68;
    const height=width*canvas.height/canvas.width;
    canvas.getContext('2d').drawImage(portrait,(portrait.naturalWidth-width)/2,portrait.naturalHeight*.10,
      width,height,0,0,canvas.width,canvas.height);
  }

  function chapter(bout,opponent){
    openCoxaPage({
      title:'The open door',
      alt:'Jordan welcomes neighbors into a Toledo gym. Later in Salvador, he brings two players Nathan tried to exclude into the roda.',
      source:comic
    },'JORDAN BROOKS','NEXT: '+opponent,bout,'jordan-comic');
    $('#storyplace').textContent='Toledo, Ohio · Salvador, Bahia';
    const caption=document.createElement('p');
    caption.className='nathan-comic-dialogue';
    caption.textContent='The Toledo rec center was the first place somebody made room for Jordan. In Salvador, he catches Nathan handing out two start times. Jordan opens the door. “I went back for everyone on your other list. We’re all here.”';
    $('#story .family-comic').append(caption);
    $('#storyadvance').textContent=opponent==='Nathan Mercer'?'A · CONTINUE':'A · ENTER THE RODA';
  }

  window.RODAJordan=Object.freeze({id,portrait,traversal,ready,install,request,queuedDirection,settleFlip,cancel,
    cpu,chapter,move:(_player,slot)=>moves[slot],connects:sprites.connects,draw,face});
})();
