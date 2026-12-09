'use strict';

const rodaAlternateOutfits = (() => {
  const root = new URL('.', document.currentScript.src);
  function image(file) {
    const art = new Image();
    art.src = new URL(file, root);
    return art;
  }
  const skins = {
    4:{base:'BELÉM', alternate:'PINK RANGER', atlas:image('lua-pink-combat-ink.webp'), portrait:image('lua-pink-portrait-ink.webp')},
    5:{base:'PINK & BLACK RANGER', fixed:true, portrait:image('iara-lua-pink-black-portrait.webp')},
  };
  const rangerColors = ['ORANGE & WHITE', 'ORANGE & BLACK', 'PURPLE & BLACK', 'PURPLE & WHITE'];
  for (const [index, color] of rangerColors.entries()) {
    const id = 30 + index;
    skins[id] = {
      base:'ORIGINAL', alternate:color,
      fullAtlas:image('../roda-iniciantes/ranger-' + id + '-ink.webp'),
      portrait:image('../roda-iniciantes/ranger-' + id + '-portrait-ink.webp')
    };
  }
  const selectedIds = new Set();
  const ready = Promise.allSettled(Object.values(skins).flatMap(skin=>[skin.atlas,skin.fullAtlas,skin.portrait].filter(Boolean).map(image=>image.decode())));
  const loaded = image => !!image?.naturalWidth;
  const available = id => {
    const skin = skins[id];
    return !!skin && [skin.atlas, skin.fullAtlas, skin.portrait].filter(Boolean).every(loaded);
  };
  const fullAtlas = (id,alternate) => alternate && available(id) ? skins[id].fullAtlas : undefined;
  const fixed = id => skins[id]?.fixed===true;
  const selected = id => selectedIds.has(id)&&available(id);
  function toggle(id) {
    if (fixed(id)||!available(id)) return false;
    if (selectedIds.has(id)) selectedIds.delete(id);
    else selectedIds.add(id);
    return true;
  }
  function label(id) {
    return selected(id)?skins[id].alternate:skins[id].base;
  }
  function portrait(id,alternate) {
    return (fixed(id)||alternate)&&available(id)?skins[id].portrait:undefined;
  }
  function face(canvas,id) {
    const img=portrait(id,selected(id));
    if (!img) return false;
    const context=canvas.getContext('2d');
    const width=img.naturalWidth;
    const height=Math.min(img.naturalHeight,width*canvas.height/canvas.width);
    context.clearRect(0,0,canvas.width,canvas.height);
    context.drawImage(img,0,Math.min(img.naturalHeight-height,img.naturalHeight*.14),width,height,0,0,canvas.width,canvas.height);
    return true;
  }
  const filename=new WeakMap();
  function draw(context,id,render) {
    if (!available(id)||!skins[id].atlas) return render();
    const nativeDraw=context.drawImage;
    context.drawImage=function (image,...coords) {
      if (coords.length===8&&image.src) {
        if (!filename.has(image)) filename.set(image,new URL(image.src).pathname.split('/').at(-1).replace(/-ink\.webp$/, '.webp').replace(/-ink\.webp$/, '.webp').replace(/-ink\.webp$/, '.webp').replace(/-ink\.webp$/, '.webp'));
        const rect=rodaAlternateFrames[id]?.[filename.get(image)+':'+coords.slice(0,4).join(',')];
        if (rect) {
          const {atlas, atlasScale=1}=skins[id];
          const [x,y,w,h]=rect;
          const place=coords.slice(4);
          nativeDraw.call(this,atlas,x*atlasScale,y*atlasScale,w*atlasScale,h*atlasScale,...place);
          return;
        }
      }
      return nativeDraw.call(this,image,...coords);
    };
    try {render();} finally {context.drawImage=nativeDraw;}
  }
  return {ready,available,fixed,selected,toggle,label,portrait,face,draw,fullAtlas};
})();
