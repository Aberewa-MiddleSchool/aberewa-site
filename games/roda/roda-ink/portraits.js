'use strict';

const rodaInkPortraits = (() => {
  const root=new URL('.',document.currentScript.src);
  const ids=[0,1,2,4,5,6,10,14,16,17,19,20,21,24,30,31,32,33,35,36,37,39];
  const focus={
    0:[.51,.355],1:[.55,.344],2:[.44,.342],4:[.52,.351],5:[.56,.353],6:[.52,.351],10:[.57,.343],
    14:[.52,.342],16:[.52,.363],17:[.58,.321],19:[.59,.382],20:[.56,.339],21:[.59,.378],
    24:[.51,.359],30:[.53,.300],31:[.43,.329],32:[.56,.315],33:[.46,.327],35:[.51,.374],
    36:[.53,.320],37:[.50,.329],39:[.49,.270]
  };
  const assets=new Map(ids.map(id=>{
    const card=new Image();
    const file=new URL('card-'+id+'.jpg',root);
    if ([0,1,16].includes(id)) file.search='?v=anime-1';
    card.src=file.href;
    return [id,card];
  }));
  const ready=Promise.allSettled([...assets.values()].map(card=>card.decode()));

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
    const [x,y]=focus[id]||[.50,.35];
    return drawFace(canvas,portrait(id),x,y);
  }
  return {ready,portrait,face,drawFace};
})();
