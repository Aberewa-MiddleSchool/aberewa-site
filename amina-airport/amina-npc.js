'use strict';
// Reuse Amina's authored atlas and ground pivots for some NPCs only.
const AminaNpc=(()=>{
  const palettes=Object.freeze({
    sapphire:[55,130,235],emerald:[34,194,116],amber:[239,171,44],amethyst:[174,100,230]
  });
  const looks=Object.freeze(Object.keys(palettes).map(clone=>Object.freeze({kind:3,palette:null,clone})));
  const cache=new WeakMap();
  const kicks=['straight','high','low','vertical','lb-straight','rb-high'];
  function attack(index){return kicks[index%kicks.length];}
  function tint(data,look){
    const rgb=palettes[look];if(!rgb)return;
    for(let i=0;i<data.length;i+=4){
      const r=data[i],g=data[i+1],b=data[i+2],chroma=r-Math.max(g,b);
      // Select saturated reds, leaving skin, black fabric and neutral details intact.
      if(data[i+3]===0||r<55||chroma<24||g>r*.68||b>r*.76)continue;
      const weight=Math.min(1,(chroma-24)/36),light=r/235;
      for(let c=0;c<3;c++)data[i+c]=Math.min(255,Math.round(data[i+c]*(1-weight)+rgb[c]*light*weight));
    }
  }
  function art(source,look,rect){
    if(!look||!palettes[look])return null;
    let map=cache.get(source);if(!map){map=new Map();cache.set(source,map);}
    const [sx,sy,w,h]=rect,key=[look,sx,sy,w,h].join(':');
    if(map.has(key))return map.get(key);
    try{
      const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
      const g=canvas.getContext('2d',{willReadFrequently:true});
      g.drawImage(source,sx,sy,w,h,0,0,w,h);
      const pixels=g.getImageData(0,0,w,h);tint(pixels.data,look);g.putImageData(pixels,0,0);
      map.set(key,canvas);return canvas;
    }catch(error){console.warn('Clone outfit unavailable',error);map.set(key,null);return null;}
  }
  function pose(mob,frames,walk,scale,koDuration){
    const unit=n=>Math.max(0,Math.min(1,n));
    let name='idle',index=0;
    if(mob.hp<=0){name='fall';index=Math.floor(unit((koDuration-mob.fade)/.74)*frames.fall.rects.length);}
    else if(mob.stun>0){name='hit';index=Math.floor(unit(1-mob.stun/(mob.stunTotal||.36))*frames.hit.rects.length);}
    else if(mob.guardTime>0){name='crouch';}
    else if(mob.windup>0||mob.recovery>0){
      name=mob.cloneAttack||'straight';
      const entry=frames[name],contact=entry.contact;
      if(mob.windup>0)index=Math.min(contact-1,Math.floor(unit(1-mob.windup/mob.windupTotal)*contact));
      else index=contact+Math.floor(unit(1-mob.recovery/mob.role.recovery)*(entry.rects.length-contact));
    }else if(mob.moving&&walk.naturalWidth){
      index=Math.floor(mob.steps/16)%8;
      return {rect:[index%4*360,Math.floor(index/4)*360,360,360,180,350],size:scale,source:walk,clone:true};
    }
    const entry=frames[name];
    index=Math.max(0,Math.min(entry.rects.length-1,index));
    return {rect:entry.rects[index],size:scale,source:entry.image,clone:true};
  }
  return Object.freeze({looks,attack,tint,art,pose});
})();
