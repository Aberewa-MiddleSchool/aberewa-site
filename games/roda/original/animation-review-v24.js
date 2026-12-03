'use strict';
sound=false;
// Inspection uses production moves, update and renderers. The second figure
// is a scripted training dummy; no second controller is read.
let reviewPaused=false,reviewFrame=0,reviewLast=0,reviewAction='idle',reviewAttack=2,reviewLow=false,reviewSpeed=.5;
let reviewCpuState={x:0,y:0};
const reviewProductionAi=ai;
ai=function(p,opponent,dt){
 if(mode==='training'&&scene==='fight'&&p===players[1])return reviewCpuState;
 return reviewProductionAi(p,opponent,dt);
};
function reviewFighterValue(selector){
 const value=Number($(selector).value);
 return playableIds.includes(value)?value:0;
}
function reviewReset(){
 mode='training';arcadeAutoplay=false;trainingDummy=0;storyEnding=false;storyPrologue=false;
 chosen=[reviewFighterValue('#reviewfighter'),reviewFighterValue('#reviewopponent')];
 wins=[0,0];round=1;startRound();roundIntro=false;announceTime=0;endWait=0;matchOver=false;
 scene='fight';show(null);players[0].x=330;players[1].x=950;reviewFrame=0;reviewCpuState={x:0,y:0};
 timer=99;$('#reviewarena').value=String(activeStage);
 $('#sessionlabel').textContent='ANIMATION INSPECTION · '+stageNames[activeStage];
}
function selectReview(action,n=2,low=false){
 reviewAction=action;reviewAttack=n;reviewLow=low;reviewReset();reviewPaused=false;$('#reviewplay').textContent='PAUSE';
}
function reviewMoveIndex(p){return reviewAction==='new'?(p.id===4?0:2):reviewAttack;}
function reviewStatus(){
 $('#reviewstatus').textContent=`${profiles[players[0].id].name}: ${players[0].moveText} | ${profiles[players[1].id].name}: ${players[1].moveText} · frame ${reviewFrame} · ${stageNames[activeStage]}${reviewAction==='guard'?' · guarded HP '+players[0].hp+'/'+players[0].maxHp:''}`;
}
function reviewStep(){
 if(scene!=='fight')reviewReset();
 tick++;reviewFrame++;
 const state={x:0,y:0,edge:[]};reviewCpuState={x:0,y:0};
 // Hold the clock and restore health for short, unscored demonstrations.
 players.forEach(p=>p.hp=p.maxHp);timer=99;endWait=0;matchOver=false;
 if(reviewAction==='defeat'&&reviewFrame===1)players.forEach(p=>{p.hitAt=tick;p.down=999;});
 if(['attack','new'].includes(reviewAction)){
  state.y=reviewLow?1:0;reviewCpuState.y=state.y;
  if(reviewFrame===1){state.edge[reviewMoveIndex(players[0])]=true;beginAttack(players[1],reviewMoveIndex(players[1]),reviewLow);}
 }
 if(reviewAction==='advance'||reviewAction==='retreat'){
  const direction=(reviewAction==='advance'?1:-1)*(reviewFrame<45?1:0);
  state.x=players[0].dir*direction;reviewCpuState.x=players[1].dir*direction;
 }
 if(reviewAction==='jump'&&reviewFrame===1){state.y=-1;reviewCpuState.y=-1;}
 if(reviewAction==='guard'){
  players[0].x=520;players[1].x=655;
  state.x=-players[0].dir;state.y=reviewLow?1:0;reviewCpuState.y=state.y;
  if(reviewFrame===1)beginAttack(players[1],0,reviewLow);
 }
 update(1,[state]);
 timer=99;endWait=0;matchOver=false;wins=[0,0];announceTime=0;
 if(reviewAction==='defeat')players.forEach(p=>p.hp=0);
 reviewStatus();
 if(reviewAction==='guard'&&players[0].guardStun){reviewPaused=true;$('#reviewplay').textContent='PLAY';}
 if(reviewFrame>150&&reviewAction!=='idle')reviewReset();
}
var animationReview=function(now){
 if(scene==='story'||scene==='pause'){reviewLast=now;return;}
 if(scene!=='fight')reviewReset();
 if(!reviewLast)reviewLast=now;
 const steps=Math.min(4,Math.floor((now-reviewLast)/(16.667/reviewSpeed)));
 if(!reviewPaused)for(let i=0;i<steps;i++){reviewStep();if(reviewPaused)break;}
 if(steps)reviewLast=now;
 render(0);
};
$('#reviewplay').onclick=()=>{if(scene!=='fight')reviewReset();reviewPaused=!reviewPaused;$('#reviewplay').textContent=reviewPaused?'PLAY':'PAUSE';};
$('#reviewstep').onclick=()=>{reviewPaused=true;$('#reviewplay').textContent='PLAY';reviewStep();render(0);};
$('#reviewfighter').onchange=reviewReset;$('#reviewopponent').onchange=reviewReset;
$('#reviewidle').onclick=()=>selectReview('idle');$('#reviewjump').onclick=()=>selectReview('jump');
$$('[data-review-attack]').forEach(b=>b.onclick=()=>selectReview('attack',Number(b.dataset.reviewAttack)));
$('#reviewlow').onclick=()=>selectReview('attack',2,true);
$('#reviewguard').onclick=()=>selectReview('guard',0,false);$('#reviewlowguard').onclick=()=>selectReview('guard',0,true);
$('#reviewstage').onclick=()=>{stageChoice=(stageChoice+1)%stageNames.length;reviewReset();};
$('#reviewnew').onclick=()=>selectReview('new');
$('#reviewspeed').onclick=()=>{reviewSpeed=reviewSpeed===.5?1:.5;$('#reviewspeed').textContent=reviewSpeed===1?'SPEED: 1×':'SPEED: ½×';};
$('#reviewcontact').onclick=()=>{
 if(!['attack','new'].includes(reviewAction))reviewAction='new';
 reviewReset();
 const target=Math.max(...players.map(p=>characterMoves[p.id][reviewMoveIndex(p)].start))+2;
 for(let i=0;i<target;i++)reviewStep();
 reviewPaused=true;$('#reviewplay').textContent='PLAY';render(0);
};
$('#reviewadvance').onclick=()=>selectReview('advance');$('#reviewretreat').onclick=()=>selectReview('retreat');
$('#reviewarena').innerHTML=stageNames.map((name,i)=>`<option value="${i}">${i+1} · ${name}</option>`).join('');
$('#reviewarena').onchange=()=>{stageChoice=Number($('#reviewarena').value);reviewReset();};
$('#reviewaudio').onclick=()=>{sound=true;musicEnabled=true;musicSource='stage';initAudio();setStageMusic(activeStage);$('#reviewaudio').textContent='STAGE MUSIC ENABLED';};
$('#reviewdefeat').onclick=()=>selectReview('defeat');
$('#reviewending').onclick=()=>{reviewPaused=true;$('#reviewplay').textContent='PLAY';openComicEnding();};
for(let phase=0;phase<3;phase++){
 const button=document.createElement('button');button.textContent='STRIKE '+(phase+1);
 button.onclick=()=>{
  reviewAction='attack';reviewLow=false;reviewReset();reviewStep();
  for(const p of players){
   const move=moveFor(p,reviewAttack),phases=move.phases||[],index=Math.min(phase,Math.max(0,phases.length-1));
   p.at=move.start+phases.slice(0,index).reduce((total,item)=>total+item.frames,0)+2;
  }
  reviewPaused=true;$('#reviewplay').textContent='PLAY';reviewStatus();render(0);
 };
 $('#reviewpanel').append(button);
}
reviewReset();
