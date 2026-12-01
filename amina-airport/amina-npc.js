'use strict';
// Reuse Amina's authored atlas and ground pivots for some NPCs only.
const AminaNpc=(()=>{
  const palettes=Object.freeze({
    sapphire:{outfit:[55,130,235],hair:[196,154,84],skin:[1.15,1.22,1.29],skinLift:10},
    emerald:{outfit:[34,194,116],hair:[33,24,23],skin:[.66,.60,.58],skinLift:0},
    amber:{outfit:[239,171,44],hair:[157,61,29],skin:[.91,.84,.78],skinLift:0},
    amethyst:{outfit:[174,100,230],hair:[87,57,42],skin:[.82,.74,.69],skinLift:0}
  });
  const looks=Object.freeze(Object.keys(palettes).map(clone=>Object.freeze({kind:3,palette:null,clone})));
  const cache=new WeakMap(), lru=[];
  const CACHE_LIMIT=40;
  const kicks=['straight','high','low','vertical','lb-straight','rb-high'];
  function attack(index){return kicks[index%kicks.length];}
  function tint(data,look,width,height,rect){
    const p=palettes[look];if(!p)return;
    // Locate the head-side area using the highest warm skin pixels in the sprite.
    // This is a palette transform, not a geometry or anatomy change.
    const unit=x=>Math.max(0,Math.min(1,x));
    const skinWeight=(r,g,b)=>unit((r-g-12)/22)*unit((g-b-8)/20)*unit((g/(r||1)-.43)/.20)*unit((r-62)/35);
    let top=height, bottom=0, faceX=0,faceY=0,faceWeight=0,faceTop=height;
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const i=(y*width+x)*4;if(data[i+3]<100)continue;
      top=Math.min(top,y);bottom=Math.max(bottom,y);
      if(skinWeight(data[i],data[i+1],data[i+2])>.6)faceTop=Math.min(faceTop,y);
    }
    const span=Math.max(1,bottom-top),headBand=Math.max(14,span*.19);
    for(let y=Math.max(0,faceTop);y<Math.min(height,faceTop+headBand);y++)for(let x=0;x<width;x++){
      const i=(y*width+x)*4;if(data[i+3]<100)continue;
      const w=skinWeight(data[i],data[i+1],data[i+2]);
      if(w>.6){faceX+=x*w;faceY+=y*w;faceWeight+=w;}
    }
    if(faceWeight){faceX/=faceWeight;faceY/=faceWeight;}
    else{faceX=rect[4]||width/2;faceY=top+span*.15;}
    for(let i=0;i<data.length;i+=4){
      if(data[i+3]===0)continue;
      const r=data[i],g=data[i+1],b=data[i+2],chroma=r-Math.max(g,b);
      const x=(i/4)%width,y=Math.floor(i/4/width),lum=.2126*r+.7152*g+.0722*b;
      let weight=0,target=[r,g,b];
      // Skin: orange/warm midtones, not saturated red fabric or bright gold jewellery.
      const skin=skinWeight(r,g,b)*unit((248-r)/18);
      if(skin>.05){
        weight=skin;target=[r*p.skin[0]+p.skinLift,g*p.skin[1]+p.skinLift,b*p.skin[2]+p.skinLift];
      }else if(r>=55&&chroma>24&&g<=r*.68&&b<=r*.76){
        weight=unit((chroma-24)/36);target=p.outfit.map(v=>v*r/235);
      }else{
        // Hair: restrict brown/dark texture to the head and trailing-hair area.
        const horizontal=unit((faceX+span*.12-x)/(span*.09));
        const vertical=unit((faceY+span*.38-y)/(span*.10));
        const warm=unit((r-b+2)/17)*unit((r-g+4)/12);
        const darkness=unit((125-lum)/40)*unit((lum-8)/15);
        weight=horizontal*vertical*warm*darkness*.9;
        if(weight>.02){const value=lum/57;target=p.hair.map(v=>v*value);}
      }
      if(weight>0)for(let k=0;k<3;k++)data[i+k]=Math.round(Math.max(0,Math.min(255,data[i+k]*(1-weight)+target[k]*weight)));
    }
  }
  function art(source,look,rect){
    if(!look||!palettes[look])return null;
    let map=cache.get(source);if(!map){map=new Map();cache.set(source,map);}
    const [sx,sy,w,h]=rect,key=[look,sx,sy,w,h].join(':');
    if(map.has(key)){const hit=lru.findIndex(e=>e.map===map&&e.key===key);if(hit>=0)lru.push(lru.splice(hit,1)[0]);return map.get(key);}
    try{
      const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
      const g=canvas.getContext('2d',{willReadFrequently:true});
      g.drawImage(source,sx,sy,w,h,0,0,w,h);
      const pixels=g.getImageData(0,0,w,h);tint(pixels.data,look,w,h,rect);g.putImageData(pixels,0,0);
      map.set(key,canvas);lru.push({map,key});while(lru.length>CACHE_LIMIT){const old=lru.shift();old.map.delete(old.key);}return canvas;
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
