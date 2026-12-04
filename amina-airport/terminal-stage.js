'use strict';

const TerminalStage = (() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  function draw(ctx, elapsed, status) {
    ctx.save();
    try {
      drawBoard(ctx, status);
      if (reducedMotion.matches) return;
      // Distant ramp traffic is confined to the window, never the combat lane.
      ctx.save();
      ctx.beginPath();
      ctx.rect(485,176,554,166);
      ctx.clip();
      const phase=elapsed%32;
      // One ground-services cart crosses the aircraft stand slowly.
      const cartX=490+(phase/32)*560;
      ctx.fillStyle='#50626a';
      ctx.fillRect(cartX,294,68,20);
      ctx.fillStyle='#9bb2b8';
      ctx.fillRect(cartX+40,279,27,16);
      ctx.fillStyle='#172830';
      ctx.beginPath();
      ctx.arc(cartX+12,316,6,0,Math.PI*2);
      ctx.arc(cartX+55,316,6,0,Math.PI*2);
      ctx.fill();
      // Ground crew walk near the parked plane, with subtle reflective vests.
      for(let i=0;i<3;i++){
        const x=542+i*152+Math.sin(elapsed*.62+i)*25;
        const y=304+i%2*8, stride=Math.sin(elapsed*5+i)*3;
        ctx.strokeStyle='#263b47';ctx.lineWidth=4;
        ctx.beginPath();ctx.moveTo(x,y-13);ctx.lineTo(x,y+1);
        ctx.moveTo(x,y+1);ctx.lineTo(x-5+stride,y+12);
        ctx.moveTo(x,y+1);ctx.lineTo(x+5-stride,y+12);ctx.stroke();
        ctx.fillStyle='#e7ba62';ctx.fillRect(x-5,y-14,10,8);
        ctx.fillStyle='#b8b8a7';ctx.beginPath();ctx.arc(x,y-20,5,0,Math.PI*2);ctx.fill();
      }
      // Service vehicle warning beacon flashes gently.
      ctx.fillStyle='#f9c76c';ctx.globalAlpha=.45+.4*(Math.sin(elapsed*5)>0?1:0);
      ctx.fillRect(cartX+46,276,7,3);
      ctx.globalAlpha=1;ctx.restore();
      // Small runway lights sit behind the window and stay above the fight lane.
      ctx.fillStyle = '#ffc281';
      for (const [index,x,y] of [[0,31,342],[1,296,285],[2,486,322],[3,1119,345]]) {
        ctx.globalAlpha = .34+.36*(.5+.5*Math.sin(elapsed*2+index*1.6));
        ctx.fillRect(x,y,3,2);
      }
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(341,387);
      ctx.lineTo(1022,387);
      ctx.lineTo(1045,426);
      ctx.lineTo(326,426);
      ctx.closePath();
      ctx.clip();
      for (let index=0;index<3;index++) {
        const x = 322+(elapsed*31+index*226)%730;
        drawBag(ctx,x,416,['#394b50','#4d3d3c','#343b4d'][index]);
      }
    } finally {
      ctx.restore();
    }
  }

  function drawBoard(ctx, status) {
    const x=232, y=86;
    ctx.fillStyle = '#0b1923';
    ctx.fillRect(x,y,232,63);
    ctx.strokeStyle = '#685f48';
    ctx.strokeRect(x+.5,y+.5,231,62);
    ctx.fillStyle = '#dcd2a4';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 12px system-ui';
    ctx.fillText('TERMINAL 3   /   GATES 30–36',x+13,y+18);
    ctx.font = 'bold 15px system-ui';
    ctx.fillStyle = status==='CLEARED' ? '#b7e3c1' : '#ffc478';
    ctx.fillText(status==='CLEARED'?'CONCOURSE SECURE':status==='ALERT'?'TERMINAL RESTRICTED':'FOLLOW STAFF →',x+13,y+43);
  }

  function drawBag(ctx,x,y,color) {
    ctx.fillStyle = '#0a141a80';
    ctx.beginPath();
    ctx.ellipse(x+19,y+2,23,3,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#10171c';
    ctx.fillRect(x+13,y-22,13,4);
    ctx.fillRect(x+4,y-2,5,4);
    ctx.fillRect(x+30,y-2,5,4);
    ctx.beginPath();
    if(ctx.roundRect)ctx.roundRect(x,y-19,39,18,4);
    else ctx.rect(x,y-19,39,18);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#b7a47a55';
    ctx.stroke();
    ctx.fillStyle = '#0a141a6b';
    ctx.fillRect(x+8,y-18,3,16);
    ctx.fillRect(x+25,y-18,3,16);
    ctx.fillStyle = '#b29669';
    ctx.fillRect(x+28,y-15,5,3);
  }

  return Object.freeze({draw});
})();
