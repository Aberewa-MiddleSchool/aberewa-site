'use strict';
// Terminal-only wardrobe and face treatment. Never mutates RODA images.
const TerminalCelina=(()=>{
  const root='enemies/';
  const movement=new Image(),combat=new Image();
  movement.src=root+'celina-movement.webp?v=1';combat.src=root+'celina-combat.webp?v=1';
  let available=false,full=false;
  const ready=Promise.all([movement.decode().then(()=>movement.naturalWidth>=3840&&movement.naturalHeight>=1920).catch(()=>false),combat.decode().then(()=>combat.naturalWidth>=3840&&combat.naturalHeight>=5760).catch(()=>false)]).then(([m,c])=>{available=m;full=c;return m;});
  const cap=n=>Math.max(0,Math.min(1,n));
  const pick=(a,t)=>a[Math.min(a.length-1,Math.floor(cap(t)*a.length))];
  const colors={forest:[53,125,84],slate:[73,119,171],rust:[158,83,56],plum:[133,86,158],teal:[51,143,151],command:[145,52,77]};
  const skinTones={forest:[.83,.78,.73],slate:[1.16,1.10,1.03],rust:[1.08,1,.92],plum:[.76,.70,.67],teal:[.98,.91,.84],command:[1,1,1]};
  function pose(mob,scale,koDuration){
    let i=full?116:120;
    if(mob.hp<=0){i=full?(mob.fade>koDuration-.12?117:mob.fade>koDuration-.30?118:119):128;}
    else if(mob.stun>0)i=full?117:121;
    else if(mob.guardTime>0)i=132;
    else if(mob.windup>0||mob.recovery>0){
      const high=mob.attackPose==='high';
      const a=full?(high?[13,14,15,16,17]:[95,96,97,98,99]):(high?[140,141,142,143]:[136,137,138,139]);
      const t=mob.windup>0?cap(1-mob.windup/mob.windupTotal)*.4:.4+cap(1-mob.recovery/mob.role.recovery)*.6;
      i=pick(a,t);
    }else if(mob.moving)i=120+Math.floor(mob.steps/18)%4;
    const image=i<120?combat:movement,f=i<120?i:i-120;
    return {rect:[f%8*480,Math.floor(f/8)*384,480,384,240,324],size:scale*338/240,source:image,celinaNpc:true,frame:i,look:mob.wardrobe};
  }
  // Use head-localized hair darkening and a dark cloth face covering. Keep the
  // original drawn head silhouette, movement and eyes; do not warp any pixels.
  function tint(data,w,h,outfit){
    const shirt=colors[outfit]||colors.forest,skinTone=skinTones[outfit]||skinTones.forest;
    const alpha=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&data[(y*w+x)*4+3]>90;
    const warm=(r,g,b)=>r>75&&r-g>15&&g-b>7&&r-b>32;
    const gray=(r,g,b)=>r>85&&Math.max(r,g,b)-Math.min(r,g,b)<39&&Math.abs(r-g)<19;
    let top=h,left=w,right=0,bottom=0;
    for(let i=0;i<data.length;i+=4){const r=data[i],g=data[i+1],b=data[i+2];if(Math.min(r,b)>90&&g<Math.min(r,b)*.50&&Math.abs(r-b)<100)data[i+3]=0;if(data[i+3]>90){const x=(i/4)%w,y=Math.floor(i/4/w);top=Math.min(top,y);left=Math.min(left,x);right=Math.max(right,x);bottom=Math.max(bottom,y);}}
    if(top>=h)return;
    let best=-1,hx=0,hy=0;
    // Coarse hair/skin adjacency score: sampled on the upper half of each pose.
    for(let y=top+3;y<=Math.min(bottom,top+(bottom-top)*.53);y+=5)for(let x=left;x<=right;x+=5){
      let hair=0,skin=0;
      for(let dy=-10;dy<=10;dy+=5)for(let dx=-15;dx<=15;dx+=5){let a=x+dx,b=y+dy;if(alpha(a,b)){let n=(b*w+a)*4;if(gray(data[n],data[n+1],data[n+2]))hair++;}}
      if(hair<5)continue;
      for(let dy=10;dy<=40;dy+=5)for(let dx=-18;dx<=28;dx+=5){let a=x+dx,b=y+dy;if(alpha(a,b)){let n=(b*w+a)*4;if(warm(data[n],data[n+1],data[n+2]))skin++;}}
      const score=hair*2+skin*1.1-(y-top)*.09;
      if(skin>=5&&score>best){best=score;hx=x;hy=y;}
    }
    let fx=0,fy=0,count=0;
    if(best>=0)for(let y=hy+4;y<=hy+45;y++)for(let x=hx-24;x<=hx+35;x++){if(alpha(x,y)){let n=(y*w+x)*4;if(warm(data[n],data[n+1],data[n+2])){fx+=x;fy+=y;count++;}}}
    if(count){fx/=count;fy/=count;}
    for(let i=0;i<data.length;i+=4){if(!data[i+3])continue;const r=data[i],g=data[i+1],b=data[i+2],x=(i/4)%w,y=Math.floor(i/4/w),max=Math.max(r,g,b),min=Math.min(r,g,b),lum=.30*r+.55*g+.15*b;
      const head=best>=0&&Math.abs(x-hx)<=37&&y>=hy-28&&y<=hy+49;
      let weight=0,target=null;
      if(head&&gray(r,g,b)&&y<hy+22){weight=.9;target=[lum*.24+10,lum*.17+8,lum*.14+9];}
      else if(head&&count>40&&warm(r,g,b)&&Math.abs(x-fx)<22&&y>=fy+1&&y<=fy+17){weight=.86;target=[lum*.20+12,lum*.23+15,lum*.25+17];}
      else if(warm(r,g,b)){weight=.82;target=[r*skinTone[0],g*skinTone[1],b*skinTone[2]];}
      else if(!head){const cream=cap((g/(r||1)-.70)/.19)*cap((b/(r||1)-.52)/.25)*cap((r-70)/45);const trim=cap((b-r+8)/30)*cap((g-70)/65);const fabric=Math.max(cream,trim*.72);if(!warm(r,g,b)&&fabric>.02){weight=fabric*.93;target=shirt.map(c=>c*Math.max(.16,lum/185));}else if(b>r+5&&max<125&&max-min<60){weight=.65;target=[lum*.69,lum*.77,lum*.81];}}
      if(target)for(let k=0;k<3;k++)data[i+k]=Math.round(cap((data[i+k]*(1-weight)+target[k]*weight)/255)*255);
    }
  }
  const cache=new Map();
  function art(p){const key=p.frame+':'+p.look.outfit;if(cache.has(key))return cache.get(key);const [x,y,w,h]=p.rect,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const g=canvas.getContext('2d',{willReadFrequently:true});g.drawImage(p.source,x,y,w,h,0,0,w,h);const pixels=g.getImageData(0,0,w,h);tint(pixels.data,w,h,p.look.outfit);g.putImageData(pixels,0,0);cache.set(key,canvas);return canvas;}
  return Object.freeze({ready,get available(){return available;},get full(){return full;},pose,art,tint});
})();
