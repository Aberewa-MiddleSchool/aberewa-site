'use strict';
// Terminal 3 copies only: preserve the original RODA atlases and character identities.
const TerminalWardrobe=(()=>{
  const palettes=Object.freeze({forest:{shirt:[57,143,99],wrap:[40,95,72],skin:[.83,.78,.73]},slate:{shirt:[79,130,194],wrap:[45,65,111],skin:[1.16,1.10,1.03]},rust:{shirt:[158,83,56],wrap:[97,51,36],skin:[1.08,1.00,.92]},plum:{shirt:[133,86,158],wrap:[81,50,101],skin:[.76,.70,.67]},teal:{shirt:[51,143,151],wrap:[27,82,89],skin:[.98,.91,.84]},command:{shirt:[151,55,87],wrap:[101,45,65],skin:[1,1,1]}});
  const assets={};
  function load(name,url,rects){
    const image=new Image();image.src=url;
    assets[name]={image,rects};
    return image.decode().then(()=>{
      if(!rects.every(([x,y,w,h])=>x+w<=image.naturalWidth&&y+h<=image.naturalHeight))throw Error(name+' atlas bounds');
      return true;
    });
  }
  // One native-size, transparent four-column atlas per action. Original colors retained.
  const zingaRect=i=>[(i%4)*384,Math.floor(i/4)*384,384,384];
  const zingaAssets={movement:'movement',strikes:'kicks',sweeps:'sweeps'};
  const zingaReady=Promise.all(Object.entries(zingaAssets).map(([name,file])=>
    load(name,'enemies-v2/zinga-'+file+'.webp?v=2',Array.from({length:12},(_,i)=>zingaRect(i)))
  )).then(()=>true).catch(()=>false);
  let zinga=false,celina=false;
  const ready=zingaReady.then(z=>{zinga=z;return z;});
  const unit=n=>Math.max(0,Math.min(1,n));
  function baseFor(outfit){return 'zinga';}
  function pick(run,boss=false,random=Math.random){
    if(!zinga)return null;
    if(boss)return {base:baseFor('command'),outfit:'command'};
    const looks=['forest','slate','rust','plum','teal'].map(outfit=>({base:baseFor(outfit),outfit}));
    const key=l=>l.base+':'+l.outfit;
    if(run.wardrobeBag?.some(l=>l.base==='celina'))run.wardrobeBag=[];
    if(!run.wardrobeBag?.length)run.wardrobeBag=looks.slice();
    const available=run.wardrobeBag.filter(l=>key(l)!==run.lastWardrobe),bag=available.length?available:run.wardrobeBag;
    const selected=bag[Math.min(bag.length-1,Math.floor(random()*bag.length))];
    run.wardrobeBag.splice(run.wardrobeBag.indexOf(selected),1);run.lastWardrobe=key(selected);return selected;
  }
  const pivot={movement:[141,142,128,132,110,108,124,178,129,125,120,150],strikes:[139,78,78,79,76,75,150,167,166,144,140,139],sweeps:[150,116,125,114,110,108,120,120,114,101,142,135]};
  const cache=new Map();
  function tint(data,outfit,base,width,height){
    const p=palettes[outfit];
    for(let i=0;i<data.length;i+=4){
      const r=data[i],g=data[i+1],b=data[i+2];if(!data[i+3])continue;
      const magenta=Math.min(r,b)-g;
      if(Math.min(r,b)>95&&magenta>38&&g<Math.min(r,b)*.52&&Math.abs(r-b)<105){data[i+3]=0;continue;}
      const max=Math.max(r,g,b),min=Math.min(r,g,b),y=Math.floor(i/4/width)/height;
      const yellow=unit((g/(r||1)-.67)/.15)*unit((.60-b/(g||1))/.24)*unit((r-65)/55);
      const red=unit((r/(g+1)-2.6)/1.2)*unit((r/(b+1)-2.4)/1.2)*unit((r-75)/70);
      const white=unit((min-120)/60)*unit((40-(max-min))/35)*(y>.20?1:0);
      const skin=unit((r-g-9)/24)*unit((g-b-5)/15)*unit((b/(g||1)-.44)/.20)*unit((r-32)/35)*(1-red);
      const shirt=base==='heather'?white:yellow*(1-skin*.9),wrap=base==='heather'?0:red;
      const weight=Math.max(shirt,wrap),target=wrap>shirt?p.wrap:p.shirt;
      const light=base==='heather'?max/235:Math.max(.18,(r*.45+g*.55)/200);
      for(let c=0;c<3;c++){const original=data[i+c],skinMix=skin*(1-weight);data[i+c]=Math.round(Math.max(0,Math.min(255,original*(1-weight-skinMix)+original*p.skin[c]*skinMix+target[c]*light*weight)));}
    }
  }
  function art(sheet,frame,outfit,base){
    const key=[sheet,frame,outfit].join(':');if(cache.has(key))return cache.get(key);
    const {image,rects}=assets[sheet],[x,y,w,h]=rects[frame];
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(image,x,y,w,h,0,0,w,h);
    // Preserve Zinga's original yellow shirt, red headwrap, and consistent skin tones.
    cache.set(key,canvas);return canvas;
  }
  function pose(mob,scale,koDuration){
    const look=mob.wardrobe;if(!look)return null;
    if(look.base==='celina')return null;
    const isH=false;let sheet=isH?'heather':'movement',frame=0;
    if(mob.hp<=0)frame=mob.fade>koDuration-.15?(isH?2:6):(isH?3:7);
    else if(mob.stun>0)frame=isH?2:6;
    else if(mob.guardTime>0)frame=isH?1:2;
    else if(mob.windup>0||mob.recovery>0){
      const high=mob.attackPose==='high';
      const wind=mob.windup>0,progress=wind?unit(1-mob.windup/mob.windupTotal):unit(1-mob.recovery/mob.role.recovery);
      if(isH)frame=wind?8:progress<.68?(high?9:11):8;
      else{sheet=high?'strikes':'sweeps';frame=wind?(high?1:4):progress<.68?(high?5:5):(high?1:4);}
    }else if(mob.moving){frame=[8,9,10,11][Math.floor(mob.steps/9)%4];}
    const [x,y,w,h]=assets[sheet].rects[frame],px=192;
    const size=scale*338/(isH?304:335);
    return {rect:[x,y,w,h,px,378],size,source:assets[sheet].image,wardrobe:true,sheet,frame,look};
  }
  return Object.freeze({ready,get zinga(){return zinga;},get celina(){return celina;},baseFor,pick,pose,art,tint});
})();
