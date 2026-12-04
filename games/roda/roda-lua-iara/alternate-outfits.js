'use strict';

const rodaAlternateOutfits = (() => {
  const root = new URL('.', document.currentScript.src);
  function image(file) {
    const art = new Image();
    art.src = new URL(file, root);
    return art;
  }
  const skins = {
    4:{base:'BELÉM', alternate:'PINK RANGER', atlas:image('lua-pink-combat.webp'), portrait:image('lua-pink-portrait.webp')},
    5:{base:'PINK & BLACK RANGER', fixed:true, atlas:image('iara-ranger-combat.webp'), atlasScale:2, portrait:image('iara-lua-pink-black-portrait.webp')},
  };
  const selectedIds = new Set();
  const ready = Promise.allSettled(Object.values(skins).flatMap(skin=>[skin.atlas.decode(),skin.portrait.decode()]));
  const loaded = image => !!image?.naturalWidth;
  const available = id => loaded(skins[id]?.atlas)&&loaded(skins[id]?.portrait);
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
  const iaraKickFeet = {
    19:[.92,.40],22:[.91,.88],28:[.9,.12],35:[.9,.14],
    43:[.92,.34],51:[.85,.10],52:[.15,.12]
  };
  function glowKick(context,rect,source,energy) {
    const [rx,ry]=rect;
    const [fx,fy]=iaraKickFeet[rx/256+ry/256*8]??[.87,.62];
    const [x,y,w,h]=source;
    const cx=x+fx*w,cy=y+fy*h;
    const radius=Math.min(53,Math.max(34,h*.14));
    const light=context.createRadialGradient(cx,cy,1,cx,cy,radius);
    light.addColorStop(0,'#fff2fa');
    light.addColorStop(.22,'#ffa9dbda');
    light.addColorStop(.63,'#ff298c91');
    light.addColorStop(1,'#ff117b00');
    context.save();
    context.globalAlpha=energy;
    context.globalCompositeOperation='screen';
    context.fillStyle=light;
    context.fillRect(cx-radius,cy-radius,2*radius,2*radius);
    context.restore();
  }
  function draw(context,id,render,kickGlow=0) {
    if (!available(id)) return render();
    const nativeDraw=context.drawImage;
    context.drawImage=function (image,...coords) {
      if (coords.length===8&&image.src) {
        if (!filename.has(image)) filename.set(image,new URL(image.src).pathname.split('/').at(-1));
        const rect=rodaAlternateFrames[id][filename.get(image)+':'+coords.slice(0,4).join(',')];
        if (rect) {
          const {atlas, atlasScale=1}=skins[id];
          const [x,y,w,h]=rect;
          const place=coords.slice(4);
          nativeDraw.call(this,atlas,x*atlasScale,y*atlasScale,w*atlasScale,h*atlasScale,...place);
          if(id===5&&kickGlow>0)glowKick(this,rect,place,kickGlow);
          return;
        }
      }
      return nativeDraw.call(this,image,...coords);
    };
    try {render();} finally {context.drawImage=nativeDraw;}
  }
  return {ready,available,fixed,selected,toggle,label,portrait,face,draw};
})();
