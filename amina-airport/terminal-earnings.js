'use strict';
const TerminalEarnings=(()=>{
  const $=id=>document.getElementById(id);
  const fmt=n=>Number(n).toFixed(2),round=n=>Math.round(n*100)/100,money=n=>Number(n).toLocaleString('en-EG');
  let animation=0,generation=0,lastStamp='',lessonData=null,busy=false,onChange=null;
  function stop(){generation++;if(animation)cancelAnimationFrame(animation);animation=0;busy=false;}
  function isBusy(){return busy;}
  function series(reviews,balance){
    const map=new Map();
    for(const r of reviews||[]){
      if(!Number.isInteger(r?.wave)||r.wave<1||!Array.isArray(r.samples))continue;
      const samples=r.samples.filter(p=>Number.isFinite(p?.t)&&Number.isFinite(p?.egp)&&p.t>=0).slice().sort((a,b)=>a.t-b.t);
      if(samples.length)map.set(r.wave,{...r,samples});
    }
    const ordered=[...map.values()].sort((a,b)=>a.wave-b.wave);
    const gain=r=>r.samples.at(-1).egp-r.samples[0].egp;
    let y=balance-ordered.reduce((n,r)=>n+gain(r),0),t=0;
    const points=[],start=y;
    function push(x,y){const p={x:round(x),y},last=points.at(-1);if(!last||last.x!==p.x||last.y!==p.y)points.push(p);}
    push(0,y);
    for(const r of ordered){
      const first=r.samples[0];
      for(const p of r.samples)push(t+p.t-first.t,y+p.egp-first.egp);
      t+=r.samples.at(-1).t-first.t;y+=gain(r);
    }
    return {points,t:round(t),start,end:y,ordered};
  }
  function explanation(d){
    const rise=d.end-d.start;
    return [
      'Plot the actual recorded points. The horizontal axis is active combat time (seconds); the vertical axis is total accumulated money (EGP).',
      'Identify the two endpoints: P1 = (0.00, '+money(d.start)+') and P2 = ('+fmt(d.t)+', '+money(d.end)+').',
      'Run = x2 − x1 = '+fmt(d.t)+' − 0.00 = '+fmt(d.t)+' seconds.',
      'Rise = y2 − y1 = '+money(d.end)+' − '+money(d.start)+' = '+money(rise)+' EGP.',
      'Write the slope formula: m = (y2 − y1) / (x2 − x1) = rise / run.',
      'Substitute: m = ('+money(d.end)+' − '+money(d.start)+') / ('+fmt(d.t)+' − 0.00) = '+money(rise)+' / '+fmt(d.t)+'.',
      d.t>0?'Divide: m = '+money(rise)+' ÷ '+fmt(d.t)+' ≈ '+fmt(rise/d.t)+' EGP per second. '+(rise===0?'No additional money was earned during this interval.':'Amina earned an average of '+fmt(rise/d.t)+' EGP per active second. Flat graph segments mean no new earnings.'):'The run is zero, so division by zero is undefined. There is no numerical slope.'
    ];
  }
  function paint(canvas,data,phase=6,progress=1,large=false){
    if(!canvas)return;const g=canvas.getContext('2d');if(!g)return;
    const w=canvas.width,h=canvas.height,l=large?64:34,r=w-(large?22:9),top=large?24:9,b=h-(large?38:20);
    g.clearRect(0,0,w,h);g.lineJoin='round';g.lineCap='round';g.textBaseline='middle';
    const maxX=Math.max(1,data.t),minY=Math.min(...data.points.map(p=>p.y)),maxY=Math.max(minY+1,...data.points.map(p=>p.y));
    const X=x=>l+(r-l)*x/maxX,Y=y=>b-(b-top)*(y-minY)/(maxY-minY);
    g.font=(large?'12':'9')+'px system-ui';g.lineWidth=1;g.textAlign='right';
    const ticks=large?4:2;
    for(let i=0;i<=ticks;i++){const y=minY+(maxY-minY)*i/ticks;g.strokeStyle='#ffffff24';g.beginPath();g.moveTo(l,Y(y));g.lineTo(r,Y(y));g.stroke();g.fillStyle='#fff2da';g.fillText(money(Math.round(y)),l-4,Y(y));}
    g.strokeStyle='#d7e3ddbb';g.beginPath();g.moveTo(l,top);g.lineTo(l,b);g.lineTo(r,b);g.stroke();
    g.textAlign='center';g.fillStyle='#fff2da';for(let i=0;i<=ticks;i++){const x=maxX*i/ticks;g.fillText(large?fmt(x):Math.round(x)+'s',X(x),b+11);}
    if(large){g.font='bold 12px system-ui';g.fillText('Active combat time (seconds)',(l+r)/2,h-8);g.textAlign='left';g.fillText('EGP',4,12);}
    const count=large&&phase===0?Math.max(1,Math.ceil(data.points.length*progress)):data.points.length;
    const shown=data.points.slice(0,count);g.strokeStyle='#f6ce75';g.lineWidth=large?2.8:1.7;g.beginPath();
    let prev=shown[0];g.moveTo(X(prev.x),Y(prev.y));for(const p of shown.slice(1)){g.lineTo(X(p.x),Y(prev.y));g.lineTo(X(p.x),Y(p.y));prev=p;}g.stroke();
    if(large&&count<=150){g.fillStyle='#fff0bf';for(const p of shown){g.beginPath();g.arc(X(p.x),Y(p.y),2,0,Math.PI*2);g.fill();}}
    g.fillStyle='#f6ce75';g.beginPath();g.arc(X(prev.x),Y(prev.y),large?4:3,0,Math.PI*2);g.fill();
    if(!large||phase<1)return;
    const a={x:0,y:data.start},z={x:data.t,y:data.end},ax=X(a.x),ay=Y(a.y),zx=X(z.x),zy=Y(z.y);
    function line(x,y,ex,ey,color){g.strokeStyle=color;g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(ex,ey);g.stroke();}
    g.font='bold 12px system-ui';
    if(phase>=2){const f=phase===2?progress:1;line(ax,ay,ax+(zx-ax)*f,ay,'#8dccff');g.textAlign='center';g.fillStyle='#a4dcff';g.fillText('RUN = '+fmt(data.t)+' s',(ax+zx)/2,Math.max(top+10,ay-12));}
    if(phase>=3){const f=phase===3?progress:1;line(zx,ay,zx,ay+(zy-ay)*f,'#8fddb8');g.textAlign='right';g.fillStyle='#8fddb8';g.fillText('RISE = '+money(z.y-a.y)+' EGP',zx-7,Math.max(top+10,(ay+zy)/2));}
    if(phase>=4&&data.t>0){g.setLineDash([6,5]);line(ax,ay,zx,zy,'#fff0c9');g.setLineDash([]);}
    for(const [x,y,label,align] of [[ax,ay,'P1','left'],[zx,zy,'P2','right']]){g.fillStyle='#fff0bf';g.beginPath();g.arc(x,y,4.5,0,Math.PI*2);g.fill();g.textAlign=align;g.fillText(label,x+(align==='left'?5:-5),Math.max(10,y-13));}
  }
  function live(run,point){
    const wave=run.waveStats;if(!wave||wave.recorded||!Array.isArray(wave.samples))return;
    const stamp=run.wave+':'+Math.floor(wave.elapsed*4)+':'+run.egp;if(lastStamp===stamp)return;lastStamp=stamp;
    const samples=wave.samples.slice();if(samples.at(-1)?.t===point.t)samples[samples.length-1]=point;else samples.push(point);
    // Keep the overlay bounded on Android. The money values are career totals.
    const history=run.history.filter(r=>r.wave<run.wave).slice(-9),data=series([...history,{wave:run.wave,samples}],run.egp);
    paint($('money-graph'),data,6,1,false);
    $('money-graph').setAttribute('aria-label','Career earnings, recent recorded waves: '+money(data.start)+' to '+money(data.end)+' EGP over '+fmt(data.t)+' active seconds.');
    const note=$('money-caption');if(note)note.textContent='Recent '+data.ordered.length+' wave'+(data.ordered.length===1?'':'s')+' · EGP vs time';
  }
  function replay(){
    stop();if(!lessonData)return;
    const d=lessonData,list=$('lesson-steps'),button=$('lesson-replay'),steps=explanation(d);
    list.replaceChildren();button.disabled=true;busy=true;onChange?.();
    const sequence=generation,durations=[1300,1100,1400,1400,1200,1600,1700];
    let start=null,shown=-1;
    function reveal(phase){while(shown<phase&&shown+1<steps.length){const li=document.createElement('li');li.textContent=steps[++shown];list.append(li);$('lesson-step').textContent=steps[shown];}}
    function finish(){reveal(steps.length-1);paint($('lesson-graph'),d,6,1,true);button.disabled=false;animation=0;busy=false;onChange?.();}
    function tick(now){
      if(sequence!==generation)return;
      if(start===null)start=now;
      let elapsed=now-start,phase=0;while(phase<steps.length&&elapsed>=durations[phase]){elapsed-=durations[phase];phase++;}
      if(phase>=steps.length){finish();return;}
      reveal(phase);paint($('lesson-graph'),d,phase,Math.min(1,elapsed/durations[phase]),true);
      animation=requestAnimationFrame(tick);
    }
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){finish();return;}
    animation=requestAnimationFrame(tick);
  }
  function lesson(run,review,callback){
    stop();onChange=callback||null;const el=$('earnings-lesson');el.hidden=review.wave%5!==0;
    if(el.hidden){lessonData=null;return;}
    const selected=run.history.filter(r=>r.wave>review.wave-5&&r.wave<=review.wave);
    lessonData=series(selected,run.totals.egp);
    const complete=lessonData.ordered.length===5&&lessonData.ordered.every((r,i)=>r.wave===review.wave-4+i);
    $('lesson-coverage').textContent=complete?'Waves '+(review.wave-4)+'–'+review.wave+' · actual data, including every reward; breaks and reviews excluded.':'Only '+lessonData.ordered.length+' saved wave(s) available. Missing historical records are not invented.';
    $('lesson-replay').onclick=replay;replay();
  }
  function reportData(history,total,wave){
    const later=series(history.filter(r=>r.wave>wave),total);
    return series(history.filter(r=>r.wave>wave-5&&r.wave<=wave),later.start);
  }
  return {live,lesson,stop,series,isBusy,explanation,reportData};
})();
