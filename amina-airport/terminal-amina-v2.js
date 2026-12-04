'use strict';
// Terminal 3 only: approved black-and-red Amina animation atlas loader.
// Every frame uses a consistent 384x384 transparent cell and a stable foot anchor.
// If any atlas fails, the existing battle sprites remain active.
window.TerminalAminaV2=(()=>{
  const CELL=384;
  const files={movement:[4,3],forward:[4,1],rising:[4,1],spinning:[4,1]};
  const names={movement:'movement.webp',forward:'forward-air.webp',rising:'rising-air.webp',spinning:'spinning-air.webp'};
  const images={};
  const rect=(index,columns)=>[(index%columns)*CELL,Math.floor(index/columns)*CELL,CELL,CELL,192,374];
  function clip(which,indices,extra={}){
    const [cols]=files[which];
    return {...extra,image:images[which],rects:indices.map(i=>rect(i,cols))};
  }
  const ready=Promise.all(Object.keys(files).map(async key=>{
    const img=new Image();
    img.src='amina-art-v2/'+names[key]+'?v=2';
    await img.decode();
    const [columns,rows]=files[key];
    if(img.naturalWidth!==columns*CELL||img.naturalHeight!==rows*CELL)throw Error('Amina '+key+' atlas has incorrect dimensions');
    images[key]=img;
  })).then(()=>({
    idle:clip('movement',[0,1,2]),
    crouch:clip('movement',[3]),
    walk:clip('movement',[4,5,6,7,4,5,6,7]),
    jump:clip('movement',[8,9,10,11]),
    'forward-air':clip('forward',[0,1,2,3],{contact:2,reach:246,duration:.42}),
    'rising-air':clip('rising',[0,1,2,3],{contact:2,reach:226,duration:.44}),
    'spinning-air':clip('spinning',[0,1,2,3],{contact:2,reach:255,duration:.50})
  })).catch(error=>{console.warn('Terminal 3: new Amina artwork could not load; using the original sprite atlas.',error);return null;});
  return Object.freeze({ready});
})();
