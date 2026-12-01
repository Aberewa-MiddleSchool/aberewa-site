'use strict';
// Use the original high-detail, independently illustrated RODA artwork, never combat sprites.
// Character portrait crops are recolored only within clothing and head regions to match the NPC uniforms.
const TerminalPrologue=(()=>{
  const files={
    departure:'comic-art/amina-departure.webp',arrival:'comic-1.webp',alert:'comic-2.webp',evidence:'comic-3.webp',
    evacuation:'comic-5.webp',celina:'comic-art/celina-portrait.webp',zinga:'comic-art/zinga-portrait.webp'
  };
  const art={};
  const originalReady=Promise.all(Object.entries(files).map(([key,path])=>{
    const im=new Image();im.src=path;art[key]=im;return im.decode();
  }));
  // crop coordinates are normalized to the source illustration, not an animation frame.
  const pages=[
    {title:'Home at dawn',panels:[
      ['departure','Amina reflects on the journey home.','After months away, Amina Djinn returns to Egypt. She is ready to put her fighting days behind her.',[.50,.006,.495,.49]],
      ['arrival','Amina looks across the Cairo runway at dawn.','CAIRO. TERMINAL 3. The sun rises as her plane arrives. For a moment, everything seems peaceful.']]},
    {title:'The warning',panels:[
      ['alert','A baggage worker urgently warns Amina.','WORKER: “Nestor and Bento have taken over the terminal. Those women are clones of Zinga! Please help us.” Amina listens.'],
      ['evidence','The worker hands Amina a small piece of evidence.','The worker shows Amina evidence of Nestor’s secret cloning laboratory. Bento protects the operation. Amina urges the workers to evacuate the passengers.']]},
    {title:'The swordsmen',panels:[
      ['forest','The forest-green attacker.','Swordsmen are supported by capoeira fighters in different uniforms.'],
      ['slate','The slate-blue attacker.','Amina confronts the group. AMINA: “Leave these people alone.”']]},
    {title:'Nestor',panels:[
      ['arrival','The terminal where Nestor awaits Amina.','Nestor is a veteran capoeirista and rogue scientist. He has cloned Zinga without her consent. The real Zinga is not among the attackers.'],
      ['departure','Amina looks up with determination.','AMINA: “I just came home. I will not let you harm innocent people.”',[.002,.004,.49,.49]]]},
    {title:'No one left behind',panels:[
      ['evacuation','Amina helps families reach safety.','Airport staff guide the travelers away from danger. Amina stays until the families are safe.'],
      ['alert','Amina reassures the worker.','AMINA: “Stay with the staff. I’ll do what I can to protect everyone.”',[0,0,.53,.91]]]},
    {title:'Stand your ground',panels:[
      ['arrival','Terminal 3 before the confrontation.','Nestor and his swordsmen await Amina. More fighters remain in the terminal.'],
      ['departure','Amina turns toward the confrontation.','AMINA: “No one else gets hurt today. I’m stopping this.”',[.005,.525,.485,.47]]]}
  ];
  // Load the six newly illustrated pages when their binary artwork is installed.
  const titles=['Home at dawn','The alarm','The swordsmen','Nestor','No one left behind','Stand your ground'];
  const newReady=Promise.all(titles.map((title,i)=>{const key='nestor-page-'+(i+1),im=new Image();im.src='comic-nestor/page-'+(i+1)+'.webp?v=1';art[key]=im;return im.decode();})).then(()=>true,()=>false);
  const ready=Promise.all([originalReady.then(()=>true,()=>false),newReady]).then(([original,updated])=>{
    if(updated){pages.splice(0,pages.length,...titles.map((title,i)=>({title,panels:[['nestor-page-'+(i+1),title,i===1?'WORKER: “Amina, Nestor is cloning Zinga beneath the terminal. Bento is protecting him. Please help us get the passengers out!”':i===3?'CLASSIFIED REVELATION: Nestor, capoeirista and rogue scientist, has created an army of Zinga clones. The real Zinga is not attacking Amina.':i===5?'AMINA: “Those are copies, not Zinga. I must stop the clones, Nestor and Bento. Your experiment ends here.”':'']]})));return true;}
    if(!original)throw Error('Prologue artwork unavailable');return true;
  });
  const palette={forest:[53,125,84],slate:[79,130,194],command:[151,55,87]};
  const wrap={forest:[38,90,63],slate:[45,65,111],command:[101,45,65]};
  const cap=n=>Math.max(0,Math.min(1,n));
  function inPoly(x,y,p){
    let inside=false;
    for(let i=0,j=p.length-1;i<p.length;j=i++){
      const [xi,yi]=p[i],[xj,yj]=p[j];
      if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))inside=!inside;
    }
    return inside;
  }
  const regions={
    zinga:{
      shirt:[[.315,.244],[.414,.215],[.535,.221],[.62,.255],[.654,.332],[.602,.421],[.424,.414],[.351,.379],[.376,.312]],
      hair:[[.39,.08],[.55,.083],[.579,.128],[.557,.197],[.445,.205],[.394,.167]]
    },
    celina:{
      shirt:[[.345,.329],[.39,.285],[.455,.27],[.51,.318],[.558,.276],[.613,.292],[.65,.395],[.609,.414],[.61,.556],[.391,.56],[.385,.411],[.347,.405]],
      hair:[[.416,.157],[.443,.132],[.486,.118],[.544,.125],[.58,.16],[.578,.205],[.551,.199],[.538,.172],[.505,.161],[.476,.177],[.457,.202],[.47,.23],[.438,.247],[.414,.228],[.415,.204]],
      mask:[[.452,.209],[.477,.217],[.51,.218],[.543,.211],[.56,.203],[.561,.226],[.545,.248],[.514,.259],[.483,.253],[.461,.237]]
    }
  };
  function portrait(outfit){
    const base=TerminalWardrobe.baseFor(outfit);
    return {base,key:base,crop:base==='celina'?[.305,.125,.39,.35]:[.252,.103,.49,.34]};
  }
  function recolor(data,width,height,crop,base,outfit){
    const region=regions[base];
    for(let y=0;y<height;y++)for(let x=0;x<width;x++){
      const sx=crop[0]+x/width*crop[2],sy=crop[1]+y/height*crop[3],i=(y*width+x)*4;
      if(data[i+3]<20)continue;
      const r=data[i],g=data[i+1],b=data[i+2],lum=.299*r+.587*g+.114*b;
      let target=null,weight=0;
      if(base==='celina'&&inPoly(sx,sy,region.mask)){
        if(r>60&&r>g+6){target=[lum*.19+12,lum*.22+15,lum*.25+18];weight=.96;}
      }else if(inPoly(sx,sy,region.hair)){
        if(base==='zinga'){
          weight=cap((r/(g+1)-2.0)/1.5)*cap((r/(b+1)-1.8)/1.8);
          target=wrap[outfit].map(n=>n*Math.max(.2,lum/105));
        }else{
          weight=cap((42-Math.max(r,g,b)+Math.min(r,g,b))/35)*cap((r-48)/55);
          target=[lum*.28+10,lum*.22+8,lum*.18+8];
        }
      }else if(inPoly(sx,sy,region.shirt)){
        if(base==='zinga')weight=cap((g/(r||1)-.60)/.23)*cap((.64-b/(g||1))/.28)*cap((r-65)/55);
        else weight=cap((g/(r||1)-.64)/.23)*cap((b/(r||1)-.38)/.36)*cap((r-48)/65);
        target=palette[outfit].map(n=>n*Math.max(.12,lum/170));
      }
      if(target)for(let k=0;k<3;k++)data[i+k]=Math.round(255*cap((data[i+k]*(1-weight)+target[k]*weight)/255));
    }
  }
  const cache=new Map();
  function illustration(panel){
    const key=panel[0],isPortrait=Object.hasOwn(palette,key),look=isPortrait?portrait(key):null;
    const src=art[look?.key||key],crop=look?.crop||panel[3]||[0,0,1,1];
    const cacheKey=[key,...crop,look?.base||''].join(':');
    if(!cache.has(cacheKey)){
      const canvas=document.createElement('canvas');
      const sw=src.naturalWidth*crop[2],sh=src.naturalHeight*crop[3],scale=Math.min(1,900/Math.max(sw,sh));
      canvas.width=Math.max(1,Math.round(sw*scale));canvas.height=Math.max(1,Math.round(sh*scale));
      const g=canvas.getContext('2d',{willReadFrequently:isPortrait});
      g.drawImage(src,src.naturalWidth*crop[0],src.naturalHeight*crop[1],sw,sh,0,0,canvas.width,canvas.height);
      if(isPortrait){const pixels=g.getImageData(0,0,canvas.width,canvas.height);recolor(pixels.data,canvas.width,canvas.height,crop,look.base,key);g.putImageData(pixels,0,0);}
      cache.set(cacheKey,canvas.toDataURL('image/webp',.94));
    }
    const im=new Image();im.className='prologue-illustration';im.alt=panel[1];im.src=cache.get(cacheKey);return im;
  }
  return Object.freeze({pages,illustration,ready});
})();
