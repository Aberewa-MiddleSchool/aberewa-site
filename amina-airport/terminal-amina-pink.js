'use strict';

const TerminalAminaPink = (() => {
  const root=new URL('./',document.currentScript.src);
  const movement = new Image();
  movement.src = new URL('amina-pink/movement.webp',root).href;
  const combat = new Image();
  combat.src = new URL('amina-pink/combat.webp',root).href;
  const width=480, height=368, pivotX=186, pivotY=350;
  const rect = i => [i%4*width,Math.floor(i/4)*height,width,height,pivotX,pivotY];
  const cells = (source,indices) => ({image:source,rects:indices.map(rect)});
  const move = (...indices) => cells(movement,indices);
  const strike = (indices,duration,reach,extra) => ({
    ...cells(combat,indices),duration,reach,contact:2,...extra
  });
  const frames = {
    idle:move(0), walk:move(0,1,2,3), crouch:move(2), hit:move(4), fall:move(4,5,5,6), land:move(7),
    'pink-hop':strike([0,1,2,3,0],.36,203,{lift:[0,18,34,10,0],travel:22,flameFoot:[167,-176]}),
    'pink-high-hop':strike([0,1,11,3,0],.43,215,{lift:[0,20,37,11,0],travel:18}),
    'pink-martelo':strike([4,4,5,6,6],.37,216),
    'pink-rasteira':strike([7,7,8,9,9],.34,219,{flameFoot:[172,-67]}),
    'pink-bencao':strike([4,4,10,6,6],.32,175)
  };
  const standing = [
    ['pink-martelo','pink-rasteira'], ['pink-hop','pink-bencao'],
    ['pink-bencao','pink-martelo'], ['pink-high-hop','pink-rasteira']
  ];
  const crouching = [
    ['pink-rasteira','pink-bencao'], ['pink-rasteira','pink-hop'],
    ['pink-rasteira','pink-martelo'], ['pink-bencao','pink-rasteira']
  ];
  const shoulders = [['pink-martelo','pink-rasteira'], ['pink-hop','pink-high-hop']];
  const flame = ['pink-rasteira','pink-hop'];
  let available=false;
  const ready = Promise.all([movement.decode(),combat.decode()]).then(()=>{
    available=movement.naturalWidth===width*4&&movement.naturalHeight===height*2&&
      combat.naturalWidth===width*4&&combat.naturalHeight===height*3;
    return available;
  }).catch(()=>false);

  return Object.freeze({frames,standing,crouching,shoulders,flame,ready,get available(){return available;}});
})();
