'use strict';

const prismaEndless = (() => {
  const mode = 'prisma-endless';
  const id = 34;
  const name = 'Anti-Prisma Challenger';
  const root = new URL('.', document.currentScript.src);
  const stage = new Image();
  stage.src = new URL('prism-square.webp',root).href;
  const chant = new Audio(new URL('prism-crowd.mp3',root).href);
  chant.loop=true;
  chant.volume=.44;
  let crowdPlaying=false;
  const ready = stage.decode().then(()=>true,()=>false);
  const arena = {name:'PRISM SQUARE · RIO DE JANEIRO',file:stage.src,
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
    roster[id]=[name,'Prism Square'];
    profiles[id]={name,home:'Rio de Janeiro',pitch:190};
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
    opponent.hp=opponent.maxHp=100;
    opponent.aiWait=42;
    opponent.challengerId=sisters.ids[tokens%sisters.ids.length];
  }

  function resolve(prisma,opponent) {
    won=opponent.hp<=0&&prisma.hp>0;
    if(won){
      tokens++;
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
    drawSurvivalFighter(ctx,p,tick,moves[p.attack]);
  }

  function syncCrowd(enabled){
    if(crowdPlaying===enabled)return;
    crowdPlaying=enabled;
    if(enabled)chant.play().catch(()=>{});
    else chant.pause();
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
    get banked(){return 0;},
    get baseStrength(){return 1;},
    waveSize,
    get challenger(){return tokens%waveSize+1;},
    get tokens(){return tokens;},
    get strength(){return 1;},
    get stageIndex(){return stageIndex;},
    get wave(){return wave;},
    get won(){return won;}
  };
})();
