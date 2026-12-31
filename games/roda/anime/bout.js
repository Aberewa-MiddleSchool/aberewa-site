'use strict';
// HUD in the 1280 x 660 playing field. The meters fill from their player's corner.
const rodaBout=(()=>{
  function shape(points,fill){
    ctx.beginPath();
    for(let i=0;i<points.length;i+=2)ctx.lineTo(points[i],points[i+1]);
    ctx.closePath();
    ctx.fillStyle=fill;
    ctx.fill();
  }
  function side(p,i){
    const right=i===1, accent=right?'#75d5ff':'#ffae57', ink='#151026';
    const anchor=right?1120:160, align=right?'right':'left';
    const label=mode===cinzaRewards.versus?'PLAYER '+(i+1):arcadeAutoplay?'CPU · WATCH STORY':right?'CPU · '+difficulty.toUpperCase():'PLAYER 1';
    ctx.save();
    if(right){ctx.translate(W,0);ctx.scale(-1,1)}
    shape([20,24,552,24,526,107,20,107],ink);
    shape([19,20,564,20,562,25,19,25],accent);
    shape([146,76,539,76,530,99,146,99],'#713348');
    const length=392*Math.max(0,Math.min(1,p.hp/p.maxHp));
    if(length>0){
      shape([146,76,146+length,76,146+Math.max(0,length-8),99,146,99],p.hp>30?'#ffbf47':'#ff4f35');
      rect(146,76,length,5,p.hp>30?'#ffe894':'#ffae70');
    }
    const face=rodaInkPortraits.portrait(p.id);
    if(face){
      ctx.save();
      shape([21,26,155,26,135,105,21,105],accent);
      ctx.clip();
      ctx.drawImage(face,22,26,130,82);
      ctx.restore();
    }
    // Numeric wins stay legible even at 15–15.
    shape([468,28,545,28,531,72,455,72],'#322545');
    ctx.restore();
    text(roster[p.id][0].toUpperCase(),anchor,55,26,'#fff1d4',align);
    text(label,anchor,70,13,accent,align);
    text(wins[i]+' / '+winsNeeded(),right?781:499,58,22,accent,'center');
    const x=right?860:24;
    ctx.save();
    ctx.shadowColor='#0d0a1d';ctx.shadowBlur=3;ctx.shadowOffsetY=2;
    text(p.moveText,right?1255:25,582,17,'#fff3d7',align);
    if(!iniciantes.has(p.id)&&p.id!==PRISMA_ID&&p.id!==CINZA_ID&&!isProtagonist(p.id)){
      const m=390*Math.max(0,Math.min(1,p.meter/100));
      rect(x,596,396,16,ink);
      rect(right?x+393-m:x+3,599,m,10,accent);
      text('AXÉ '+Math.floor(p.meter)+' / 100',right?1255:25,630,14,'#fff3d7',align);
    }
    ctx.restore();
  }
  function draw(){
    ctx.save();
    players.forEach(side);
    shape([554,21,726,21,704,107,576,107],'#160f27');
    shape([554,21,726,21,724,26,556,26],'#f55836');
    text(String(Math.ceil(timer)),640,79,58,'#ffdd89','center');
    text(round===1&&roundLimit===1?'ONE ROUND':'RD '+round+' · FIRST TO '+winsNeeded(),640,98,14,'#ffebce','center');
    ctx.shadowColor='#140d20';ctx.shadowBlur=5;ctx.shadowOffsetY=2;
    if(mode==='solo'||mode===CPU_VERSUS){
      text('SCORE '+arcadeScore.total.toLocaleString(),640,129,18,'#ffe69f','center');
      if(scoreToast&&tick<scoreToast.until)text(scoreToast.text,640,159,19,'#ffecb4','center');
    }
    text(stageNames[activeStage],640,641,16,'#fff5e3','center');
    ctx.restore();
  }
  return {draw};
})();
