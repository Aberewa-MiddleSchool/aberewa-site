'use strict';

const rodaInkPortraits = (() => {
  const root=new URL('.',document.currentScript.src);
  const ids=[0,1,2,4,5,6,10,14,16,17,19,20,21,24,30,31,32,33,35,36,37,39];
  const assets=new Map(ids.map(id=>{
    const card=new Image();
    card.src=new URL('card-'+id+'.jpg',root).href;
    return [id,card];
  }));
  const ready=Promise.allSettled([...assets.values()].map(card=>card.decode()));

  function portrait(id) {
    const image=assets.get(id);
    return image?.naturalWidth ? image : undefined;
  }

  function face(canvas,id) {
    const image=portrait(id);
    if(!image)return false;
    const width=480;
    const height=Math.round(width*canvas.height/canvas.width);
    const midY=230;
    const context=canvas.getContext('2d');
    context.clearRect(0,0,canvas.width,canvas.height);
    context.drawImage(image,30,Math.max(54,midY-height/2),width,height,0,0,canvas.width,canvas.height);
    return true;
  }
  return {ready,portrait,face};
})();
