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
['True or false',['math-checkpoint']],
['Save your work and continue',['assessment-name','export-review','export-status','career-save','read-epilogue','review-next']]
];
const header=document.createElement('div');header.id='t3-slide-header';header.innerHTML='<p id="t3-slide-count" aria-live="polite"></p><h3 id="t3-slide-heading" tabindex="-1"></h3><p>One step at a time. Move on when you are ready.</p>';
review.prepend(header);
const nav=document.createElement('div');nav.id='t3-slide-nav';nav.innerHTML='<button id="t3-back" type="button">Previous</button><button id="t3-forward" type="button">Next step</button>';review.append(nav);
let index=0,active=false,lastTitle='',scheduled=false;const original=new Map();let pages=[];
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
 if(focus)get('t3-slide-heading').focus({preventScroll:true});
 const overlay=get('overlay');if(overlay)overlay.scrollTop=0;
}
function move(n){if(!active)return;const next=Math.max(0,Math.min(pages.length-1,index+n));if(next!==index){index=next;paint(true);}}
get('t3-back').onclick=()=>move(-1);get('t3-forward').onclick=()=>move(1);
function refresh(){if(review.hidden){active=false;return;}const title=get('review-title').textContent;if(title!==lastTitle){lastTitle=title;index=0;}active=true;paint(false);}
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
