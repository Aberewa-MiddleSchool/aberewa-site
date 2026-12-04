'use strict';
/* Accessible one-screen math review, scoped to Terminal 3 only. */
window.Terminal3Slides=(()=>{
const get=id=>document.getElementById(id),review=get('wave-review');if(!review)return {handleAction:()=>false,isFinal:()=>true};
const spec=[
['Wave results',['review-title','review-summary','review-totals','review-boss']],
['Slope: rise and run',['review-slope','review-health','review-explanation']],
['Movement speed graph',['speed-review']],
['Earnings graph and animation',['earnings-lesson']],
['Quadratic graph and question',['quadratic-lesson']],
['Geometry: worked solution',['geometry-lesson']],
['True or false',['math-checkpoint']],
['Save your work and continue',['assessment-name','export-review','export-status','career-save','read-epilogue','review-next']]
];
const header=document.createElement('div');header.id='t3-slide-header';header.innerHTML='<p id="t3-slide-count" aria-live="polite"></p><h3 id="t3-slide-heading" tabindex="-1"></h3><p>One step at a time. Move on when you are ready.</p>';
review.prepend(header);
const nav=document.createElement('div');nav.id='t3-slide-nav';nav.innerHTML='<button id="t3-back" type="button">Previous</button><button id="t3-forward" type="button">Next step</button>';review.append(nav);
let index=0,active=false,lastTitle='',scheduled=false;const original=new Map();let pages=[];
let stepTimer=0,stepNumber=0,stepPhrases=[],currentSlide='';
const tutorial=document.createElement('div');tutorial.id='t3-math-animation';tutorial.setAttribute('aria-live','polite');tutorial.innerHTML='<div id="t3-animation-progress"></div><p id="t3-animation-text"></p><div class="t3-animation-controls"><button type="button" id="t3-animation-back">Back one step</button><button type="button" id="t3-animation-next">Show next step</button><button type="button" id="t3-animation-replay">Replay steps</button></div>';review.append(tutorial);
function cancelSteps(){clearTimeout(stepTimer);stepTimer=0;}
function showStep(n){if(!stepPhrases.length)return;stepNumber=Math.min(Math.max(n,0),stepPhrases.length-1);get('t3-animation-progress').textContent='Working step '+(stepNumber+1)+' of '+stepPhrases.length;get('t3-animation-text').textContent=stepPhrases[stepNumber];get('t3-animation-back').disabled=stepNumber===0;get('t3-animation-next').disabled=stepNumber===stepPhrases.length-1;}
function autoStep(){cancelSteps();if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;stepTimer=setTimeout(function advance(){if(!active||review.hidden||!stepPhrases.length)return;if(stepNumber+1<stepPhrases.length){showStep(stepNumber+1);stepTimer=setTimeout(advance,2200);}},2500);}
function scriptFor(title){const val=id=>get(id)?.textContent?.trim()||'';if(title==='Slope: rise and run')return ['Find the two measurements: time goes on the horizontal axis, and the recorded outcome goes on the vertical axis.','RUN means the difference in time. Subtract the first time from the last time.','RISE means the change in the measured value. Subtract the starting value from the ending value.','Write slope = rise ÷ run. Divide only when the run is not zero.',val('review-slope'),val('review-health'),val('review-explanation')].filter(Boolean);if(title==='Movement speed graph')return ['Read the horizontal axis: seconds elapsed during the wave.','Read the vertical axis: movement speed in pixels per second.','Follow the plotted line from left to right. A higher point means greater movement speed.',val('review-speed-summary')].filter(Boolean);if(title==='Quadratic graph and question')return ['Start with the recorded hits and the stated quadratic model. The parabola is an illustrative model, not a measurement of performance.','Look for the x² term. A negative coefficient means the parabola opens downward.','Watch the curve draw. The highest point of a downward-opening parabola is its vertex.','Find the axis of symmetry and the x-coordinate of the vertex.','Substitute the vertex x-coordinate into the formula to find the maximum value.','Now choose A, B, or C. The feedback will explain the calculation.'];if(title==='Earnings graph and animation')return ['Look at the saved points on the earnings graph. Time is on the horizontal axis; earnings are on the vertical axis.','Find the starting point P1 and ending point P2.','RUN: subtract the starting time from the ending time. Watch the horizontal line.','RISE: subtract the starting earnings from the ending earnings. Watch the vertical line.','Write the formula: slope = rise ÷ run.','Substitute the recorded values into the formula.','Divide to find average earnings per second. Replay the graph to see each part again.'];if(title==='Geometry: worked solution')return [];if(title==='True or false')return ['Read the statement before selecting an answer.','Compare the statement with the recorded numbers shown on the slide.','Choose True or False, then read the feedback.'];return [];}
function startSlide(title){cancelSteps();currentSlide=title;stepPhrases=scriptFor(title);tutorial.hidden=!stepPhrases.length;if(stepPhrases.length){showStep(0);autoStep();}if(title==='Earnings graph and animation'&&!get('earnings-lesson')?.hidden){get('lesson-replay')?.click();}if(title==='Quadratic graph and question'&&!get('quadratic-lesson')?.hidden){get('quadratic-lesson')?.querySelector('button:last-of-type')?.click();}}
get('t3-animation-back').onclick=()=>{cancelSteps();showStep(stepNumber-1)};get('t3-animation-next').onclick=()=>{cancelSteps();showStep(stepNumber+1)};get('t3-animation-replay').onclick=()=>{showStep(0);autoStep();if(currentSlide==='Earnings graph and animation')get('lesson-replay')?.click();if(currentSlide==='Quadratic graph and question')get('quadratic-lesson')?.querySelector('button:last-of-type')?.click()};
const label=review.querySelector('label[for="assessment-name"]');
const slope=review.querySelector('.math-explanation');
function nodes(ids){let list=ids.map(get).filter(Boolean);if(ids.includes('assessment-name')&&label)list.unshift(label);if(ids.includes('review-slope')&&slope)list=[slope];return [...new Set(list)];}
function paint(focus){
 if(!active)return;pages=spec.map(([title,ids])=>({title,nodes:nodes(ids).filter(e=>!e.hidden)})).filter(p=>p.nodes.length);
 index=Math.min(index,pages.length-1);if(index<0)return;
 const selected=new Set(pages[index].nodes);
 for(const [,ids] of spec)for(const el of nodes(ids)){if(!original.has(el))original.set(el,el.style.display);el.style.display=selected.has(el)?original.get(el):'none';}
 const table=review.querySelector('.review-scroll');if(table)table.style.display='none';
 const steps=get('lesson-steps');if(steps)steps.style.display='none';
 get('t3-slide-count').textContent='Step '+(index+1)+' of '+pages.length;
 get('t3-slide-heading').textContent=pages[index].title;
 get('t3-back').disabled=index===0;get('t3-forward').hidden=index===pages.length-1;
 if(currentSlide!==pages[index].title)startSlide(pages[index].title);
 if(focus)get('t3-slide-heading').focus({preventScroll:true});
 const overlay=get('overlay');if(overlay)overlay.scrollTop=0;
}
function move(n){if(!active)return;const next=Math.max(0,Math.min(pages.length-1,index+n));if(next!==index){index=next;paint(true);}}
get('t3-back').onclick=()=>move(-1);get('t3-forward').onclick=()=>move(1);
function refresh(){if(review.hidden){active=false;currentSlide='';cancelSteps();return;}const title=get('review-title').textContent;if(title!==lastTitle){lastTitle=title;index=0;currentSlide='';}active=true;paint(false);}
function schedule(){if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;refresh();});}
const obs=new MutationObserver(changes=>{if(changes.some(m=>m.target===review||m.target===get('review-title')))schedule();});
obs.observe(review,{attributes:true,attributeFilter:['hidden'],childList:true});obs.observe(get('review-title'),{childList:true});
function handleAction(action){
 if(!active||review.hidden)return false;
 const title=pages[index]?.title||'';
 if(title==='True or false'&&['a','b'].includes(action)){get('checkpoint-'+(action==='a'?'true':'false'))?.click();return true;}
 if(title==='Quadratic graph and question'&&['a','b','x'].includes(action)){review.querySelectorAll('#quadratic-lesson div button')[['a','b','x'].indexOf(action)]?.click();return true;}
 if(['right','confirm','a'].includes(action)){if(index<pages.length-1){move(1);return true;}return false;}
 if(['left','b'].includes(action)){move(-1);return true;}
 return false;
}
refresh();return {handleAction,isFinal:()=>!active||index>=pages.length-1};
})();
