'use strict';

const TerminalCapoeiristas = (() => {
  const atlas=new Image();
  atlas.src='enemies/capoeiristas.webp';
  const width=480,height=368;
  const names=['Nadia','Sahar'];
  let available=false;
  const ready=atlas.decode().then(()=>{
    available=atlas.naturalWidth===4*width&&atlas.naturalHeight===4*height;
    return available;
  }).catch(()=>false);

  function pick(run,random=Math.random){
    if(!available)return null;
    const index=run.lastCapoeirista===undefined?Math.floor(random()*names.length):1-run.lastCapoeirista;
    run.lastCapoeirista=index;
    return names[index];
  }

  function pose(mob,scale,koDuration){
    let frame=0;
    if(mob.hp<=0)frame=koDuration-mob.fade<.15?6:7;
    else if(mob.stun>0)frame=6;
    else if(mob.guardTime>0)frame=2;
    else if(mob.windup>0)frame=mob.attackPose==='high'?3:2;
    else if(mob.recovery>0){
      const followThrough=mob.recovery>mob.role.recovery*.32;
      frame=mob.attackPose==='high'?(followThrough?4:3):(followThrough?5:2);
    }else if(mob.moving)frame=Math.floor(mob.steps/18)%2;

    const cell=names.indexOf(mob.capoeirista)*8+frame;
    return {
      source:atlas,
      rect:[cell%4*width,Math.floor(cell/4)*height,width,height,196,350],
      size:scale
    };
  }

  return Object.freeze({ready,pick,pose,get available(){return available;}});
})();
