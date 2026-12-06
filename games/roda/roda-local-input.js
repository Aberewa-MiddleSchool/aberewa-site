'use strict';

window.RODALocalInput=(()=>{
 const touch=document.getElementById('roda-touch');
 const toggle=document.getElementById('roda-touch-toggle');
 const cabinet=touch.closest('#cabinet');
 const start=touch.querySelector('[data-roda-control="9"]');
 const coarse=matchMedia('(any-pointer: coarse)');
 const keys=new Map(Object.entries({
  KeyA:0,KeyS:1,KeyD:2,KeyZ:3,KeyQ:4,KeyE:5,KeyR:6,KeyF:7,
  Enter:0,Escape:18,KeyM:10,ArrowUp:12,ArrowDown:13,ArrowLeft:14,ArrowRight:15,KeyG:17
 }));
 const menuScenes=new Set(['title','menu','select','pause','setup']);
 const backScenes=new Set(['select','openingfilm','house-comic','constanca-film','bendita-film','campaign-finale','garage-survival-result']);
 const heldKeys=new Map(),touches=new Map(),pressed=new Set();
 let touchPreference;
 let previousScene;
 let previousTouch;
 let previousStart;

 function held(index){
  return [...heldKeys.values(),...touches.values()].includes(index);
 }
 function press(index){
  if(!held(index))pressed.add(index);
 }
 function clear(){
  heldKeys.clear();touches.clear();pressed.clear();
  for(const button of touch.querySelectorAll('.held'))button.classList.remove('held');
 }
 function release(event){
  const index=touches.get(event.pointerId);
  touches.delete(event.pointerId);
  if(index!==undefined&&![...touches.values()].includes(index))touch.querySelector('[data-roda-control="'+index+'"]')?.classList.remove('held');
 }
 window.addEventListener('keydown',event=>{
  if(event.ctrlKey||event.altKey||event.metaKey||event.isComposing||
      event.target.closest?.('input, textarea, select, [contenteditable], a')||
      (event.code!=='Escape'&&event.target.closest?.('video')))return;
  const index=keys.get(event.code);
  if(index===undefined)return;
  if(!cabinet.contains(event.target)){
   const {top,bottom}=cabinet.getBoundingClientRect();
   if(bottom<=0||top>=innerHeight)return;
  }
  event.preventDefault();
  if(!event.repeat){
   press(index);
   heldKeys.set(event.code,index);
  }
 });
 window.addEventListener('keyup',event=>heldKeys.delete(event.code));
 window.addEventListener('blur',clear);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear();});

 for(const button of touch.querySelectorAll('[data-roda-control]')){
  const index=Number(button.dataset.rodaControl);
  button.addEventListener('pointerdown',event=>{
   if(event.button!==0)return;
   event.preventDefault();
   press(index);
   touches.set(event.pointerId,index);
   button.classList.add('held');
   button.setPointerCapture(event.pointerId);
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,release);
  button.addEventListener('click',event=>{if(event.detail===0)press(index);});
  button.addEventListener('contextmenu',event=>event.preventDefault());
 }
 toggle.addEventListener('click',()=>{touchPreference=!(touchPreference??coarse.matches);if(!touchPreference)clear();});

 function read(scene,versus){
  const enabled=(touchPreference??coarse.matches)&&!versus;
  if(previousTouch!==enabled){
   previousTouch=enabled;touch.hidden=!enabled;
   toggle.setAttribute('aria-pressed',String(enabled));
  }
  if(toggle.hidden!==versus)toggle.hidden=versus;
  const label=scene==='fight'||scene==='story'?'Pause':scene==='pause'?'Resume':'Start';
  if(previousStart!==label){previousStart=label;start.textContent=label;}
  if(previousScene!==scene){previousScene=scene;touch.dataset.scene=scene;}

  const down=new Set([...heldKeys.values(),...touches.values()]);
  const b=Array.from({length:19},(_,i)=>down.has(i));
  const edge=b.map((_,i)=>pressed.has(i));
  pressed.clear();
  if(versus)return null;
  if(edge[0] && heldKeys.has('Enter') && (scene==='fight'||scene==='pause')){edge[0]=false;edge[9]=true;}
  if(edge[18]){
   if(scene==='setup'){document.getElementById('setupcancel').click();return null;}
   if(backScenes.has(scene))edge[1]=true;
   else if(!menuScenes.has(scene)||scene==='pause')edge[9]=true;
  }
  const direction=menuScenes.has(scene)?edge:b.map((down,i)=>down||edge[i]);
  return {b,edge,guard:b[17]||edge[17],
   x:Number(direction[15])-Number(direction[14]),y:Number(direction[13])-Number(direction[12])};
 }

 function merge(pad,local){
  if(!pad)return local;
  return {
   b:local.b.map((down,i)=>down||!!pad.b?.[i]),
   edge:local.edge.map((down,i)=>down||!!pad.edge?.[i]),
   stickX:pad.stickX,x:local.x||pad.x,y:local.y||pad.y,guard:local.guard||pad.guard
  };
 }
 return Object.freeze({read,merge});
})();
