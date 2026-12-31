/* RODA visual pass: presentation only. Never modifies fighter state or collision. */
(() => {
  'use strict';
  const canvas = document.getElementById('game');
  if (!canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const W = canvas.width, H = canvas.height;
  const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
  const effects = [];
  let lastContact = new WeakMap();
  let lastNow = performance.now();

  function ellipse(x,y,rx,ry,fill) {
    context.fillStyle=fill;
    context.beginPath();
    context.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    context.fill();
  }
  function atmosphere() {
    context.save();
    // The existing hand-painted stage remains the visual source.
    // These soft overlays create depth without repainting its furniture.
    const top=context.createLinearGradient(0,0,0,H);
    top.addColorStop(0,'rgba(9,12,17,.27)');
    top.addColorStop(.32,'rgba(15,20,22,.06)');
    top.addColorStop(.78,'rgba(255,212,137,0)');
    top.addColorStop(1,'rgba(10,11,13,.24)');
    context.fillStyle=top;context.fillRect(0,0,W,H);
    const vignette=context.createRadialGradient(W*.5,H*.43,W*.15,W*.5,H*.43,W*.78);
    vignette.addColorStop(0,'rgba(0,0,0,0)');
    vignette.addColorStop(1,'rgba(7,12,12,.30)');
    context.fillStyle=vignette;context.fillRect(0,0,W,H);
    context.restore();
  }
  function contactShadows(players) {
    context.save();
    for (const p of players) {
      if (!p || !Number.isFinite(p.x)) continue;
      const lift=clamp(p.y||0,0,300),alpha=clamp(.24-lift*.00055,.055,.24);
      const width=clamp(72*(1-lift/500),33,72);
      ellipse(p.x,589,width,11, `rgba(6,9,10,${alpha})`);
      ellipse(p.x,587,width*.58,4,`rgba(13,17,17,${alpha*.7})`);
    }
    context.restore();
  }
  const seenHits=new WeakMap();
  function updateContacts(players){
    for(const p of players){
      if(!p||!Number.isFinite(p.hitAt))continue;
      const was=seenHits.get(p);
      if(was!==undefined&&was!==p.hitAt&&((p.stun>0&&!p.guardStun)||p.down>0))emitContact(p);
      seenHits.set(p,p.hitAt);
    }
  }
  function drawEffects(dt) {
    context.save();
    for(let i=effects.length-1;i>=0;i--){
      const e=effects[i];
      e.x+=e.vx*dt;e.y+=e.vy*dt;e.vy+=.1*dt;e.life-=dt;
      if(e.life<=0){effects.splice(i,1);continue;}
      const a=clamp(e.life/e.ttl,0,1);
      context.globalAlpha=a*.78;
      context.strokeStyle=e.kind==='spark'?'#fff3ca':'#e6b569';
      context.lineWidth=e.size;
      context.lineCap='round';
      context.beginPath();
      context.moveTo(e.x,e.y);
      context.lineTo(e.x-e.vx*1.8,e.y-e.vy*1.8);
      context.stroke();
    }
    context.restore();
  }
  function install(){
    if(typeof window.render!=='function'||typeof window.drawArena!=='function')return false;
    if(window.render.__rodaVisualPass)return true;
    const originalArena=window.drawArena;
    const enhancedArena=function(...args){
      const result=originalArena.apply(this,args);
      atmosphere();
      if(typeof window.players!=='undefined'&&Array.isArray(window.players))contactShadows(window.players);
      return result;
    };
    window.drawArena=enhancedArena;
    const originalRender=window.render;
    const enhancedRender=function(...args){
      const now=performance.now(),dt=clamp((now-lastNow)/16.667,0,2);
      lastNow=now;
      if(typeof window.players!=='undefined'&&Array.isArray(window.players))updateContacts(window.players);
      const result=originalRender.apply(this,args);
      if(typeof window.scene!=='undefined'&&window.scene==='fight')drawEffects(dt);
      return result;
    };
    enhancedRender.__rodaVisualPass=true;
    window.render=enhancedRender;
    return true;
  }
  // The main game loads first, so installation is synchronous and does not touch input.
  install();
})();
