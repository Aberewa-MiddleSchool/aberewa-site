/* RODA campaign-two animation review bridge. Runs only inside the move studio iframe. */
(()=>{
'use strict';
if(window.parent===window||new URLSearchParams(location.search).get('animation-review')!=='1')return;
window.animationReview=()=>{};
const labels=['A','B','X','Y','LB','RB','LT','RT'];
function requireReady(){if(!loaded||!rosterBuilt)throw Error('RODA roster is still loading');}
function campaignIds(){return playableIds.filter(id=>id!==AMINA_ID&&!isProtagonist(id));}
function getOutfits(id){
 const list=[{value:'standard',label:'Standard'}];
 if((id===4||id===5)&&rodaFighterArt.canSelectAlternate(id))list.push({value:'ranger',label:id===4?'Pink Ranger':'Ranger Slayer'});
 if(id===HEATHER_ID)list.push({value:'white',label:'White uniform'});
 if(id===IDRIS_ID)list.push({value:'alternate',label:'Alternate'});
 if(id===COXA_ID&&typeof COXA_HIGGINS!=='undefined'&&coxaHiggins?.naturalWidth)list.push({value:'higgins',label:'Higgins Hurricanes'});
 return list;
}
function basePlayer(id,outfit='standard'){
 const p=fighter(id,640,1);Object.assign(p,{rollTime:0,rollDirection:1,attackCrouched:false,phase:-1,hit:false,confirmed:false,guardStun:false,cinzaHits:0,travelDirection:0,travelDistance:0,coxaColor:0,cinzaCostume:0,luaIaraAlternate:outfit==='ranger',idrisAlternate:outfit==='alternate',whiteUniform:outfit==='white'});
 if(id===COXA_ID&&outfit==='higgins')p.coxaColor=COXA_HIGGINS;
 return p;
}
function getMoves(id){
 requireReady();if(!campaignIds().includes(id))throw Error('Fighter not in Campaign Two');
 const result=[];
 const standing=characterMoves[id]||[];
 for(let slot=0;slot<8;slot++){
  if(!standing[slot])continue;
  for(const crouched of [false,true]){
   if(id===COXA_ID&&!coxaCanAttack(slot,crouched))continue;
   try{
    const p=basePlayer(id);p.attackCrouched=crouched;p.crouch=crouched;
    const m=moveFor(p,slot);
    if(!m||!Number.isFinite(m.start+m.active+m.end))continue;
    const normal=moveFor(basePlayer(id),slot);
    if(crouched&&m===normal)continue;
    result.push({key:'attack:'+slot+':'+Number(crouched),group:crouched?'Crouching attacks':'Standing attacks',label:(crouched?'Down + ':'')+(m.button||labels[slot]),name:m.name||labels[slot],duration:Math.max(1,Math.ceil(m.start+m.active+m.end))});
   }catch(e){console.warn('Review move unavailable',id,slot,crouched,e);}
  }
 }
 result.push({key:'ginga',group:'Movement',label:'Stationary ginga',name:'Stationary ginga',duration:84},
 {key:'guard',group:'Movement',label:'Guard',name:'Guard',duration:36},
 {key:'crouch',group:'Movement',label:'Crouch',name:'Crouch / esquiva',duration:36},
 {key:'lowguard',group:'Movement',label:'Low guard',name:'Low guard',duration:36},
 {key:'forward',group:'Movement',label:id===CONSTANCA_ID?'Forward bat flight':'Forward roll',name:id===CONSTANCA_ID?'Forward bat flight':'Forward roll',duration:26},
 {key:'backward',group:'Movement',label:id===CONSTANCA_ID?'Backward bat flight':'Backward roll',name:id===CONSTANCA_ID?'Backward bat flight':'Backward roll',duration:26},
 {key:'jump',group:'Movement',label:'Jump',name:'Jump',duration:42},
 {key:'hit:high',group:'Reactions',label:'High hit',name:'High hit reaction',duration:26},
 {key:'hit:mid',group:'Reactions',label:'Mid hit',name:'Mid hit reaction',duration:26},
 {key:'hit:low',group:'Reactions',label:'Low hit',name:'Low hit reaction',duration:26},
 {key:'knockdown',group:'Reactions',label:'Knockdown',name:'Knockdown and recovery',duration:48},
 {key:'ko',group:'Reactions',label:'KO / defeat',name:'Defeat pose',duration:42});
 return result;
}
function draw(id,key,frame,outfit,target){
 requireReady();if(!campaignIds().includes(id))throw Error('Fighter not in Campaign Two');
 const p=basePlayer(id,outfit),t=Math.max(0,Math.floor(frame));p.ginga=t;p.hitAt=0;
 if(key.startsWith('attack:')){
  const parts=key.split(':');p.attack=Number(parts[1]);p.attackCrouched=parts[2]==='1';p.crouch=p.attackCrouched;p.at=t;
  const m=moveFor(p,p.attack);if(!m)throw Error('Attack not available');
  if(p.at>=m.start+m.active+m.end)p.attack=null;
 }else if(key==='guard'||key==='lowguard'){p.block=true;p.crouch=key==='lowguard';}
 else if(key==='crouch')p.crouch=true;
 else if(key==='forward'||key==='backward'){
  const d=key==='forward'?1:-1;p.x+=d*(Math.min(t,24)-12)*5;
  if(id===CONSTANCA_ID){p.vx=d*3;p.flew=true;}
  else{p.rollTime=Math.max(0,24-t);p.rollDirection=d;p.abimbolaRollFacing=1;p.mareRollFacing=1;p.meilinRollFacing=1;p.coxaRollFacing=1;}
 }else if(key==='jump'){
  if(t<4)p.takeoff=4-t;else if(t<36){p.y=Math.sin((t-4)/32*Math.PI)*85;p.vy=Math.cos((t-4)/32*Math.PI)*8;}else p.landing=Math.max(0,42-t);
 }else if(key.startsWith('hit:')){p.stun=Math.max(0,24-t);p.impactKind=key.split(':')[1];p.reaction=p.impactKind==='high'?4:p.impactKind==='low'?3:0;}
 else if(key==='knockdown')p.down=Math.max(0,46-t);
 else if(key==='ko'){p.hp=0;p.down=999;}
 const oldTick=tick,oldPlayers=players;
 // Reset the private iframe canvas between samples, including its origin-clean flag.
 canvas.width=canvas.width;let art=0;const native=ctx.drawImage;ctx.drawImage=function(...args){art++;return native.apply(this,args);};
 try{
  tick=t;const opponent=fighter(id===4?5:4,820,-1);players=[p,opponent];
  drawCombatant(p);
  if(!art)throw Error('No artwork drawn for this frame. The sprite may still be loading.');
  const g=target.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,target.width,target.height);g.fillStyle='#203630';g.fillRect(0,0,target.width,target.height);g.fillStyle='#172922';g.fillRect(0,target.height*.91,target.width,target.height*.09);
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  g.drawImage(canvas,240,16,800,632,0,0,target.width,target.height);
 }finally{ctx.drawImage=native;tick=oldTick;players=oldPlayers;}
}
window.RODAAnimationReview=Object.freeze({get ready(){return typeof loaded!=='undefined'&&loaded&&rosterBuilt;},roster(){requireReady();return campaignIds().map(id=>({id,name:roster[id][0],outfits:getOutfits(id)}));},moves:getMoves,draw});
})();