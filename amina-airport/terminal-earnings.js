'use strict';
const TerminalEarnings=(()=>{
  const $=id=>document.getElementById(id);
  let timer=null, lastStamp='', lessonData=null;
  const fmt=n=>Number(n).toFixed(2);
  const money=n=>Number(n).toLocaleString('en-EG');
  function stop(){if(timer!==null){clearInterval(timer);timer=null;}}
  function series(reviews,balance){
    const ordered=reviews.filter(r=>r&&Array.isArray(r.samples)&&r.samples.length&&r.samples.every(p=>Number.isFinite(p.t)&&Number.isFinite(p.egp))).sort((a,b)=>a.wave-b.wave);
    const gain=r=>r.samples.at(-1).egp-r.samples[0].egp;
    let y=balance-ordered.reduce((n,r)=>n+gain(r),0),t=0;
    const points=[{x:0,y}],start=y;
    for(const r of ordered){
      const first=r.samples[0];
      for(const p of r.samples){points.push({x:t+p.t-first.t,y:y+p.egp-first.egp});}
      t+=r.samples.at(-1).t-first.t;y+=gain(r);
    }
    return {points,t,start,end:y,ordered};
  }
  function paint(canvas,data,step=0,large=false){
    if(!canvas)return;
    const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    g.clearRect(0,0,w,h);
    const l=large?64:31,r=w-12,top=large?22:9,b=h-(large?34:19);
    const maxX=Math.max(1,data.t),minY=Math.min(...data.points.map(p=>p.y)),maxY=Math.max(minY+1,...data.points.map(p=>p.y));
    const X=x=>l+(r-l)*x/maxX,Y=y=>b-(b-top)*(y-minY)/(maxY-minY);
    g.strokeStyle='#cbd5d688';g.lineWidth=1;g.beginPath();g.moveTo(l,top);g.lineTo(l,b);g.lineTo(r,b);g.stroke();
    g.font=(large?'12':'9')+'px system-ui';g.fillStyle='#fff2da';g.textAlign='right';
    g.fillText(money(maxY),l-4,top+5);g.fillText(money(minY),l-4,b);
    g.textAlign='left';g.fillText('0',l,b+12);g.textAlign='right';g.fillText(fmt(data.t)+' s',r,b+12);
    if(large){g.textAlign='center';g.fillText('Active combat time (s)',w/2,h-4);g.textAlign='left';g.fillText('EGP',3,12);}
    g.strokeStyle='#f6ce75';g.lineWidth=large?2.5:1.5;g.beginPath();
    let prev=data.points[0];g.moveTo(X(prev.x),Y(prev.y));
    for(const p of data.points.slice(1)){g.lineTo(X(p.x),Y(prev.y));g.lineTo(X(p.x),Y(p.y));prev=p;}g.stroke();
    if(!large)return;
    const a={x:0,y:data.start},z={x:data.t,y:data.end};
    g.fillStyle='#f6ce75';for(const p of [a,z]){g.beginPath();g.arc(X(p.x),Y(p.y),4,0,Math.PI*2);g.fill();}
    if(step>=1){g.strokeStyle='#8fddb8';g.lineWidth=3;g.beginPath();g.moveTo(X(a.x),Y(a.y));g.lineTo(X(a.x),Y(z.y));g.stroke();g.textAlign='left';g.fillStyle='#8fddb8';g.fillText('rise = '+money(z.y-a.y)+' EGP',l+8,(Y(a.y)+Y(z.y))/2-5);}
    if(step>=2){g.strokeStyle='#8dccff';g.beginPath();g.moveTo(X(a.x),Y(z.y));g.lineTo(X(z.x),Y(z.y));g.stroke();g.fillStyle='#8dccff';g.textAlign='center';g.fillText('run = '+fmt(z.x)+' s',(l+X(z.x))/2,Math.max(13,Y(z.y)-8));}
  }
  function live(run,point){
    const wave=run.waveStats;
    if(!wave||wave.recorded)return;
    const stamp=run.wave+':'+Math.floor(wave.elapsed*4)+':'+run.egp;
    if(lastStamp===stamp)return;lastStamp=stamp;
    const samples=wave.samples.slice();if(samples.at(-1)?.t===point.t)samples[samples.length-1]=point;else samples.push(point);
    // A bounded rolling window keeps the overlay inexpensive on mobile.
    const history=run.history.filter(r=>r.wave<run.wave).slice(-9);
    const data=series([...history,{wave:run.wave,samples}],run.egp);
    paint($('money-graph'),data);
    $('money-graph').setAttribute('aria-label','Recorded earnings over '+fmt(data.t)+' seconds; '+money(data.start)+' to '+money(data.end)+' EGP. Recent recorded waves only.');
  }
  function replay(){
    stop();if(!lessonData)return;
    const d=lessonData,list=$('lesson-steps');list.replaceChildren();
    const rise=d.end-d.start;
    const steps=[
      'Choose two points: (0, '+money(d.start)+') and ('+fmt(d.t)+', '+money(d.end)+'). x is combat time in seconds; y is cumulative money in EGP.',
      'Rise = y₂ − y₁ = '+money(d.end)+' − '+money(d.start)+' = '+money(rise)+' EGP.',
      'Run = x₂ − x₁ = '+fmt(d.t)+' − 0.00 = '+fmt(d.t)+' seconds.',
      'Slope = (y₂ − y₁) ÷ (x₂ − x₁) = '+money(rise)+' ÷ '+fmt(d.t)+'.',
      d.t>0?'Slope = '+fmt(rise/d.t)+' EGP per second. This is the average earning rate; flat segments mean no new earnings.':'Slope is undefined because the recorded elapsed time is zero.'
    ];
    let i=0;
    const advance=()=>{if(i>=steps.length){stop();return;}const item=document.createElement('li');item.textContent=steps[i];list.append(item);$('lesson-step').textContent=steps[i];paint($('lesson-graph'),d,i,true);i++;if(i===steps.length)stop();};
    advance();
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){while(i<steps.length)advance();}
    else timer=setInterval(advance,2300);
  }
  function lesson(run,review){
    stop();const el=$('earnings-lesson');el.hidden=review.wave%5!==0;
    if(el.hidden)return;
    const selected=run.history.filter(r=>r.wave>review.wave-5&&r.wave<=review.wave);
    lessonData=series(selected,run.totals.egp);
    const complete=lessonData.ordered.length===5&&lessonData.ordered.every((r,i)=>r.wave===review.wave-4+i);
    $('lesson-coverage').textContent=complete?'Waves '+(review.wave-4)+'–'+review.wave+' · actual recorded data; breaks and reviews excluded.':'Only '+lessonData.ordered.length+' saved wave(s) available. Missing historical records are not invented.';
    $('lesson-replay').onclick=replay;
    replay();
  }
  return {live,lesson,stop,series};
})();
