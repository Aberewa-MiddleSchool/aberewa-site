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
  function quadratic(review){
    const first=review.samples[0],last=review.samples.at(-1),h=Math.max(0,last.hits-first.hits),a=Math.max(1,h),c=first.hits;
    return {a,c,h,vertex:c+4*a,formula:'f(x) = −'+a+'x² + '+4*a+'x + '+c};
  }
  function quadraticLesson(review,callback){
    const old=$('quadratic-lesson');if(old)old.remove();
    if(review.wave%6!==0)return;
    const d=quadratic(review),section=document.createElement('section');section.id='quadratic-lesson';section.className='speed-review';
    section.innerHTML='<h3>Quadratic functions · combat-data model</h3><p></p><canvas width="600" height="300" style="width:100%;max-width:600px" aria-label="Downward-opening parabola"></canvas><p></p><div></div><p role="status"></p><button type="button">Replay parabola</button>';
    $('earnings-lesson').after(section);
    const [intro,question,feedback]=section.querySelectorAll('p'),canvas=section.querySelector('canvas'),g=canvas.getContext('2d'),choices=section.querySelector('div'),replayButton=section.querySelector('button');
    intro.textContent='Recorded landed hits: '+d.h+'. Model coefficient a = −max(1, hits). '+d.formula+'. x is a hypothetical practice interval, not recorded time. This model illustrates a parabola, not measured combat performance. Vertex form: f(x) = −'+d.a+'(x − 2)² + '+d.vertex+'. Axis of symmetry: x = 2; opens downward because a is negative.';
    if(!review.quadratic){const options=[d.vertex,d.c,d.c+3*d.a];for(let i=options.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[options[i],options[j]]=[options[j],options[i]];}review.quadratic={formula:d.formula,hits:d.h,options,correct:options.indexOf(d.vertex),explanation:'Substitute x = 2: −'+d.a+' × 4 + '+4*d.a+' × 2 + '+d.c+' = '+d.vertex+'. The vertex is (2, '+d.vertex+').'};}
    const q=review.quadratic;question.textContent='What is the maximum value of f(x)?';
    function refresh(){for(const b of choices.children)b.disabled=q.response!==undefined;feedback.textContent=q.response===undefined?'Choose A, B or C.':(q.response===q.correct?'Correct. ':'Incorrect. ')+q.explanation;}
    q.options.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.textContent='ABC'[i]+'. '+v;b.onclick=()=>{if(q.response!==undefined)return;q.response=i;refresh();callback?.();};choices.append(b);});
    function draw(p){if(!g)return;const X=x=>50+125*x,Y=y=>260-220*(y-d.c)/(4*d.a);g.clearRect(0,0,600,300);g.strokeStyle='#cbd5e1';g.fillStyle='#fff';g.font='14px system-ui';g.beginPath();g.moveTo(50,20);g.lineTo(50,260);g.lineTo(560,260);g.stroke();for(let i=0;i<=4;i++){g.fillText(String(i),X(i)-4,280);g.fillText(String(d.c+i*d.a),3,Y(d.c+i*d.a));}g.strokeStyle='#f6ce75';g.lineWidth=3;g.beginPath();for(let i=0;i<=Math.floor(100*p);i++){const x=i/25,y=d.c+d.a*x*(4-x);if(i===0)g.moveTo(X(x),Y(y));else g.lineTo(X(x),Y(y));}g.stroke();if(p>=1){g.setLineDash([5,5]);g.beginPath();g.moveTo(X(2),20);g.lineTo(X(2),260);g.stroke();g.setLineDash([]);g.fillText('Vertex (2, '+d.vertex+')',X(2)+8,32);}}
    let token=0;function animate(){const id=++token;let start=null;function tick(t){if(id!==token||!section.isConnected)return;if(start===null)start=t;const p=Math.min(1,(t-start)/2200);draw(p);if(p<1)requestAnimationFrame(tick);}if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)draw(1);else requestAnimationFrame(tick);}
    replayButton.onclick=animate;refresh();animate();
  }

  // One Geometry question accompanies every sixth-wave Algebra I quadratic question.
  // Values are fictional measurements derived from a recorded gameplay count, not measured shapes.
  function geometryLesson(review,callback){
    const prior=$('geometry-lesson');if(prior)prior.remove();
    const hits=Math.max(0,Number(review.samples?.at(-1)?.hits||0)-Number(review.samples?.[0]?.hits||0));
    const n=Math.min(12,3+(hits%8));
    const six=review.wave%6===0;
    const type=six?(Math.floor(review.wave/6)-1)%3:review.wave%2;
    let title,steps,answer,options;
    if(six&&type===0){title='Triangle angle sum';const a=35+n,b=65;answer=180-a-b;steps=['A triangle has three interior angles totaling 180°.','Angle A = '+a+'° and angle B = '+b+'°.','Write A + B + C = 180°.','Substitute: '+a+' + '+b+' + C = 180°.','Combine: '+(a+b)+' + C = 180°.','Subtract '+(a+b)+' from both sides. C = '+answer+'°.'];options=[answer,answer+10,answer-10];}
    else if(six&&type===1){title='Rectangle area';const w=n+2,h=n;answer=w*h;steps=['Area counts the square units inside a rectangle.','Length = '+w+' units and width = '+h+' units.','Use A = length × width.','Substitute A = '+w+' × '+h+'.','Multiply: A = '+answer+' square units.'];options=[answer,2*(w+h),answer+w];}
    else if(six&&type===2){title='Complementary angles';const a=30+n;answer=90-a;steps=['Complementary angles add to 90°.','One angle measures '+a+'°.','Write '+a+'° + x = 90°.','Subtract '+a+'° from both sides.','The missing angle is '+answer+'°.'];options=[answer,180-a,a];}
    else if(type===0){title='Geometry: rectangle perimeter';const w=n+2,h=n;answer=2*(w+h);steps=['Perimeter measures the distance around a shape.','Look at a rectangle with sides '+w+' and '+h+' units.','Write P = 2 × length + 2 × width.','Substitute: P = 2 × '+w+' + 2 × '+h+'.','Add the four sides: P = '+answer+' units.'];}
    else{title='Geometry: square area';answer=n*n;steps=['Area measures the space inside a shape in square units.','A square has four equal sides. Each side is '+n+' units.','Write A = side × side.','Substitute: A = '+n+' × '+n+'.','Multiply: A = '+answer+' square units.'];}
    const section=document.createElement('section');section.id='geometry-lesson';section.className='speed-review';
    const heading=document.createElement('h3');heading.textContent='Grade 9 Geometry · '+title;
    const note=document.createElement('p');note.textContent='Practice figure: side lengths and angles are fictional classroom examples based on the recorded hit count ('+hits+'), not measurements of the fighters.';
    const diagram=document.createElement('canvas');diagram.width=480;diagram.height=220;diagram.setAttribute('aria-label','Geometry diagram: '+title);
    const instruction=document.createElement('p');instruction.id='geometry-instruction';instruction.setAttribute('role','status');
    const progress=document.createElement('p');progress.id='geometry-progress';
    const actions=document.createElement('div');actions.className='t3-geometry-controls';
    const previous=document.createElement('button'),next=document.createElement('button'),replayButton=document.createElement('button');
    previous.textContent='Previous working step';next.textContent='Next working step';replayButton.textContent='Replay geometry';
    actions.append(previous,next,replayButton);section.append(heading,note,diagram,progress,instruction,actions);
    if(six){const question=document.createElement('p');question.textContent='Choose the correct answer:';section.append(question);const choices=document.createElement('div');choices.id='geometry-choices';section.append(choices);const feedback=document.createElement('p');feedback.id='geometry-feedback';feedback.setAttribute('role','status');section.append(feedback);
      if(!review.geometry||review.geometry.type!==type){const rotated=options.slice();const offset=review.wave%3;review.geometry={type,options:rotated.slice(offset).concat(rotated.slice(0,offset)),correct:0};review.geometry.correct=review.geometry.options.indexOf(answer);}
      const q=review.geometry;
      q.options.forEach((v,i)=>{const b=document.createElement('button');b.type='button';b.textContent='ABC'[i]+'. '+v;b.onclick=()=>{if(q.response!==undefined)return;q.response=i;update();callback?.();};choices.append(b);});
      function update(){[...choices.children].forEach(b=>b.disabled=q.response!==undefined);feedback.textContent=q.response===undefined?'Select A, B, or C after reviewing the steps.':(q.response===q.correct?'Correct. ':'Try again next time. ')+steps.at(-1);}
      update();
    }
    $('earnings-lesson').after(section);
    const ctx=diagram.getContext('2d');
    function draw(step){if(!ctx)return;ctx.clearRect(0,0,480,220);ctx.strokeStyle='#f6ce75';ctx.lineWidth=5;ctx.font='bold 20px sans-serif';ctx.fillStyle='#fff2da';
      if(title.includes('angle')||title.includes('Triangle')){ctx.beginPath();if(title.includes('Triangle')){ctx.moveTo(85,170);ctx.lineTo(240,30);ctx.lineTo(385,170);ctx.closePath();}else{ctx.moveTo(80,175);ctx.lineTo(395,175);ctx.moveTo(235,175);ctx.lineTo(335,50);}ctx.stroke();if(step>=1){ctx.fillText(title.includes('Triangle')?(35+n)+'°':'90°',100,155);ctx.fillText(title.includes('Triangle')?'65°':(30+n)+'°',325,155);}if(step>=steps.length-1)ctx.fillText(answer+'°',214,120);}
      else{ctx.strokeRect(120,28,230,155);if(step>=1){ctx.fillText(String(n),90,108);ctx.fillText(String(title.includes('Rectangle area')?n+2:title.includes('perimeter')?n+2:n),230,208);}if(step>=steps.length-1)ctx.fillText(String(answer)+(title.includes('perimeter')?' units':' square units'),168,112);}
    }
    let at=0,timer=0;
    function show(i){at=Math.min(steps.length-1,Math.max(0,i));progress.textContent='Working step '+(at+1)+' of '+steps.length;instruction.textContent=steps[at];previous.disabled=at===0;next.disabled=at===steps.length-1;draw(at);}
    function cancel(){clearTimeout(timer);}
    function play(){cancel();show(0);if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;timer=setTimeout(function tick(){if(!section.isConnected)return;if(at<steps.length-1){show(at+1);timer=setTimeout(tick,2200);}},2200);}
    previous.onclick=()=>{cancel();show(at-1);};next.onclick=()=>{cancel();show(at+1);};replayButton.onclick=play;play();
    return section;
  }
  return {live,lesson,stop,series,isBusy,explanation,reportData,quadraticLesson,geometryLesson};
})();
