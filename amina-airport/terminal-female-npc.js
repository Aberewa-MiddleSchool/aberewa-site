'use strict';
// Optional user-supplied fighter art. Keep legacy roster if the atlas is absent.
const TerminalFemaleNpc=(()=>{
  const WIDTH=640,HEIGHT=416,PIVOT_X=270,PIVOT_Y=405;
  const atlas=new Image();
  let ready=false;
  atlas.onload=()=>{ready=atlas.naturalWidth===WIDTH*4&&atlas.naturalHeight===HEIGHT*6;};
  atlas.onerror=()=>{ready=false;};
  atlas.src='terminal-female-atlas.webp?v=1';
  const looks=Object.freeze([0,1,2]);
  const pick=(run,random=Math.random)=>{
    if(!ready)return null;
    if(!run.femaleLookBag?.length)run.femaleLookBag=looks.slice();
    const bag=run.femaleLookBag,choices=bag.filter(n=>n!==run.lastFemaleLook),pool=choices.length?choices:bag;
    const i=pool[Math.min(pool.length-1,Math.floor(random()*pool.length))];
    bag.splice(bag.indexOf(i),1);run.lastFemaleLook=i;return i;
  };
  const unit=n=>Math.max(0,Math.min(1,n));
  function pose(mob,scale,koDuration){
    if(!ready||!looks.includes(mob.femaleLook))return null;
    let i=0;
    if(mob.hp<=0)i=mob.fade>koDuration-.15?6:7;
    else if(mob.stun>0)i=6;
    else if(mob.guardTime>0)i=2;
    else if(mob.windup>0)i=unit(1-mob.windup/mob.windupTotal)<.35?1:3;
    else if(mob.recovery>0)i=unit(1-mob.recovery/mob.role.recovery)<.62?(mob.attackPose==='high'?5:4):1;
    else if(mob.moving)i=[0,1,0,1][Math.floor(mob.steps/20)%4];
    const row=mob.femaleLook*2+Math.floor(i/4);
    return {rect:[i%4*WIDTH,row*HEIGHT,WIDTH,HEIGHT,PIVOT_X,PIVOT_Y],size:scale,source:atlas,female:true};
  }
  return Object.freeze({get ready(){return ready;},pick,pose});
})();
