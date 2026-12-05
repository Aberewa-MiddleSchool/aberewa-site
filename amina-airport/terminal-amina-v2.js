'use strict';
// Terminal 3 Amina v3: every animation is from one coordinated black-and-red set.
// Atomic loading: never fall back to the visually incompatible legacy Amina.
window.TerminalAminaV2=(()=>{
  const CELL=384;
  const specifications={
    movement:{name:'movement.webp',columns:4,rows:3},
    forward:{name:'forward-air.webp',columns:4,rows:1},
    rising:{name:'rising-air.webp',columns:4,rows:1},
    spinning:{name:'spinning-air.webp',columns:4,rows:1},
    combat:{name:'combat.webp',columns:4,rows:3}
  };
  const images={};
  const coordinates=(i,cols)=>[(i%cols)*CELL,Math.floor(i/cols)*CELL,CELL,CELL,192,370];
  function clip(source,indices,properties={}){
    return {...properties,image:images[source],
      rects:indices.map(index=>coordinates(index,specifications[source].columns))};
  }
  const ready=Promise.all(Object.entries(specifications).map(async ([key,spec])=>{
    const img=new Image();
    img.src='amina-art-v2/'+spec.name+'?v=3-complete-set';
    await img.decode();
    if(img.naturalWidth!==CELL*spec.columns||img.naturalHeight!==CELL*spec.rows)
      throw new Error('Invalid Amina atlas dimensions: '+key);
    images[key]=img;
  })).then(()=>{
    const output={
      idle:clip('movement',[0]),
      crouch:clip('movement',[3]),
      walk:clip('movement',[4,5,6,7,4,5,6,7]),
      jump:clip('movement',[8,9,10,11]),
      'forward-air':clip('forward',[0,1,2,3],{contact:2,reach:246,duration:.42}),
      'rising-air':clip('rising',[0,1,2,3],{contact:2,reach:226,duration:.44}),
      'spinning-air':clip('spinning',[0,1,2,3],{contact:2,reach:255,duration:.50}),
      hit:clip('combat',[8,8,9,10]),
      fall:clip('combat',[8,9,10,11])
    };
    const forward=['straight','low','down-a','lb-straight','rb-straight','hop-kick'];
    const high=['high','vertical','hook','turning','down-y','lb-high','rb-high','au-batido','compasso'];
    for(const [names,indices] of [[forward,[0,1,2,3]],[high,[4,5,6,7]]]){
      for(const name of names){
        const original=terminalAminaFrames[name]||{};
        output[name]=clip('combat',indices,{
          contact:2,reach:original.reach||230,
          duration:original.duration||.36,
          travel:original.travel||0
        });
      }
    }
    const missing=Object.keys(terminalAminaFrames).filter(name=>!output[name]);
    if(missing.length)throw new Error('Missing coordinated Amina sprites: '+missing.join(', '));
    return output;
  });
  return Object.freeze({ready});
})();
