'use strict';

const rodaInkPortraits = (() => {
  const root=new URL('../anime/faces/',document.currentScript.src);
  const assets=new Map([0,1,4,5,6,10,16,17,19,20,21,24,30,31,32,33,35,41,42].map(id=>{
    const image=new Image();
    image.src=new URL(id+'.webp',root).href;
    return [id,image];
  }));
  const ready=Promise.allSettled([...assets.values()].map(image=>image.decode()));
  function portrait(id) {
    const image=assets.get(id);
    return image?.naturalWidth ? image : undefined;
  }
  function drawFace(canvas,image,cx,cy,fraction=.69) {
    if(!image?.naturalWidth)return false;
    const ratio=canvas.width/canvas.height;
    const width=Math.min(image.naturalWidth*fraction,image.naturalHeight*ratio);
    const height=width/ratio;
    const x=Math.max(0,Math.min(image.naturalWidth-width,image.naturalWidth*cx-width/2));
    const y=Math.max(0,Math.min(image.naturalHeight-height,image.naturalHeight*cy-height/2));
    const context=canvas.getContext('2d');
    context.clearRect(0,0,canvas.width,canvas.height);
    context.drawImage(image,x,y,width,height,0,0,canvas.width,canvas.height);
    return true;
  }
  function face(canvas,id) {
    return drawFace(canvas,portrait(id),.5,.5,1);
  }
  return {ready,portrait,face,drawFace};
})();
