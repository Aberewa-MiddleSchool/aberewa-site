'use strict';

const prismaEndless = (() => {
  const mode = 'prisma-endless';
  const id = 34;
  const name = 'Anti-Prisma Challenger';
  const root = new URL('.', document.currentScript.src);
  const sprite = new Image();
  sprite.src = new URL('challenger-combat.webp',root).href;
  const stage = new Image();
  stage.src = new URL('prism-square.webp',root).href;
  const crowd = new Image();
  crowd.src = new URL('prism-square-crowd.webp',root).href;
  const chant = new Audio(new URL('prism-crowd.mp3',root).href);
  chant.loop=true;
  chant.volume=.44;
  let crowdPlaying=false;
  const strengthKey='roda-prisma-strength-tokens-v1';
  let banked=0;
  try{
    const saved=Number(localStorage.getItem(strengthKey));
    if(Number.isSafeInteger(saved)&&saved>0)banked=saved;
  }catch{}
  const ready = Promise.all([sprite.decode(),stage.decode()]).then(()=>true,()=>false);
  const arena = {name:'PRISM SQUARE · RIO DE JANEIRO',file:stage.src,drawOverlay:drawCrowd,
    theme:{title:'Triumph in the Beat',src:new URL('triumph-in-the-beat.mp3',root).href}};
  const moves = [
    {name:'Bênção',button:'A',level:'mid',start:14,active:6,end:15,range:161,damage:8,push:4,rank:1,windup:4,impact:5,recovery:6},
    {name:'Armada',button:'B',level:'high',start:19,active:6,end:18,range:175,damage:10,push:5,rank:2,windup:8,impact:9,recovery:11},
    {name:'Rasteira',button:'X',level:'low',start:18,active:6,end:20,range:149,damage:8,push:4,rank:2,windup:2,impact:10,recovery:11,knockdown:true}
  ].map(move=>({...move,cost:0,travel:0,phases:[{frames:move.active}]}));
  let stageIndex=-1;
  const waveSize=3;
  let wave=1;
  let health=100;
  let meter=100;
  let won=false;
  let tokens=0;

  function install({roster,profiles,fighterTraits,characterMoves,arenas,stageNames}) {
    roster[id]=[name,'Protester · Prism Square'];
    profiles[id]={name,home:'Rio de Janeiro',pitch:119};
    fighterTraits[id]={height:174,build:1,speed:3.6,tempo:1,reach:1,power:1,accent:'#d1aa72'};
    characterMoves[id]=moves;
    stageIndex=arenas.length;
    arenas.push(arena);
    stageNames.push(arena.name);
  }

  function begin() {
    wave=1;
    health=100;
    meter=100;
    won=false;
    tokens=0;
  }

  function setup(prisma,opponent) {
    won=false;
    prisma.hp=health;
    prisma.meter=meter;
    opponent.hp=opponent.maxHp=42+7*(wave-1)+3*(tokens%waveSize);
    opponent.aiWait=42;
    opponent.crowdVariant=tokens%3;
  }

  function resolve(prisma,opponent) {
    won=opponent.hp<=0&&prisma.hp>0;
    if(won){
      tokens++;
      try{
        const saved=Number(localStorage.getItem(strengthKey));
        if(Number.isSafeInteger(saved)&&saved>banked)banked=saved;
      }catch{}
      banked++;
      try{localStorage.setItem(strengthKey,String(banked));}catch{}
      health=Math.min(prisma.maxHp,prisma.hp+8);
      meter=prisma.meter;
    }
    return won;
  }

  function nextChallenger() { if(tokens%waveSize===0)wave++; }

  function cpu(p,opponent,dt,normal,requestAttack) {
    const distance=Math.abs(p.x-opponent.x);
    p.aiWait-=dt;
    if(distance<163&&p.aiWait<=0&&p.attack===null&&p.stun<=0&&p.down<=0){
      const slot=(tokens+Math.floor(Math.random()*moves.length))%moves.length;
      requestAttack(p,slot,false);
      p.aiWait=Math.max(30,(normal?78:100)-Math.min(wave-1,16)*3)+Math.random()*12;
    }
    const rocking=Math.sin(p.ginga*.06+dt+p.aiWait*.12);
    if(distance<115&&p.aiWait>18)return {x:-p.dir*.3,y:0};
    return {x:distance>135?p.dir*(normal?.88:.68):p.dir*rocking*.22,y:0};
  }

  function draw(ctx,p,tick) {
    let frame=Math.floor(tick/16)%2;
    if(p.hp<=0||p.down>0)frame=13;
    else if(p.stun>0&&!p.guardStun)frame=12;
    else if(p.attack!==null){
      const move=moves[p.attack];
      frame=p.at<move.start?move.windup:p.at<move.start+move.active?move.impact:move.recovery;
    }
    else if(p.y>0)frame=14;
    else if(p.crouch)frame=2;
    else if(p.block)frame=3;
    else if(p.travelDirection)frame=Math.floor(tick/8)%2===0?0:15;

    const size=384;
    ctx.save();
    ctx.fillStyle='#130d1990';
    ctx.beginPath();ctx.ellipse(p.x,591,56,10,0,0,Math.PI*2);ctx.fill();
    ctx.translate(p.x,590-p.y);
    ctx.scale(p.dir,1);
    const tile=p.crowdVariant*16+frame;
    ctx.drawImage(sprite,tile%8*size,Math.floor(tile/8)*size,size,size,-size/2,-size+10,size,size);
    ctx.restore();
  }

  function syncCrowd(enabled){
    if(crowdPlaying===enabled)return;
    crowdPlaying=enabled;
    if(enabled)chant.play().catch(()=>{});
    else chant.pause();
  }

  function drawCrowd(ctx){
    if(!crowd.naturalWidth)return;
    const time=chant.paused?performance.now()/1000:chant.currentTime;
    const frame=Math.floor(time*6)%24;
    const width=808,height=134;
    ctx.drawImage(crowd,frame%4*width,Math.floor(frame/4)*height,width,height,372,235,width,height);
  }

  function drawToken(ctx,prisma,opponent,remaining){
    if(!won||remaining<16||remaining>72)return;
    const progress=(72-remaining)/56;
    const travel=progress*progress;
    const x=opponent.x+(prisma.x-opponent.x)*travel;
    const y=370-130*Math.sin(progress*Math.PI)-25*progress;
    const width=7+14*Math.abs(Math.cos(progress*10));
    ctx.save();
    ctx.translate(x,y);
    const glow=ctx.createLinearGradient(-width,-27,width,27);
    for(const [offset,color] of [[0,'#fa3b78'],[.25,'#ffbe32'],[.5,'#fff7bc'],[.75,'#3ae9ca'],[1,'#a35cff']]){
      glow.addColorStop(offset,color);
    }
    ctx.shadowColor='#f8a4ff';ctx.shadowBlur=25;
    ctx.fillStyle=glow;ctx.strokeStyle='#fff0da';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(0,-25);ctx.lineTo(width,0);
    ctx.lineTo(0,25);ctx.lineTo(-width,0);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.restore();
  }

  return {mode,id,ready,install,begin,setup,resolve,nextChallenger,cpu,draw,drawToken,syncCrowd,
    get banked(){return banked;},
    get baseStrength(){return 1+banked*.1;},
    waveSize,
    get challenger(){return tokens%waveSize+1;},
    get tokens(){return tokens;},
    get strength(){return 1+tokens*.1;},
    get stageIndex(){return stageIndex;},
    get wave(){return wave;},
    get won(){return won;}
  };
})();
