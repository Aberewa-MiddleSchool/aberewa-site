'use strict';

const byId = id => document.getElementById(id);
const field = byId('field');
const ctx = field.getContext('2d');
const W = field.width;
const H = field.height;
const FLOOR = 575;
const SCALE = .79;
const STEP = 1 / 120;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const comics=TerminalPrologue.pages;
let readingEpilogue=false;
let prologueComplete=false;

const standingChains = [
  ['straight','high','compasso'], ['low','straight','hop-kick'],
  ['high','vertical','au-batido'], ['vertical','low','compasso'],
  ['lb-straight','au-batido','lb-high'], ['rb-straight','hop-kick','rb-high']
];
const crouchingChains = [
  ['down-a','hook','compasso'], ['hook','turning','low'],
  ['turning','down-y','au-batido'], ['down-y','down-a','hop-kick'],
  ['hook','compasso','down-a'], ['turning','au-batido','down-y']
];
const flameChain = ['low', 'high'];
const flameRecharge = 6;
const flameFeet = [[143, -194], [166, -239]];
const durations = { straight:.29, low:.31, high:.39, vertical:.42, 'down-a':.31, hook:.36, turning:.41, 'down-y':.37 };
const comboButtons = ['a','b','x','y','lb','rb'];
const attackActions = ['flame','lb','rb','a','b','x','y'];
const pickupReach = 90;
const keys = new Map(Object.entries({
  ArrowLeft:'left', ArrowRight:'right', ArrowDown:'down', KeyZ:'a', KeyX:'b', KeyC:'x', KeyV:'y',
  KeyQ:'lb', KeyE:'rb', KeyF:'flame', Space:'jump', ArrowUp:'jump', Enter:'confirm', Escape:'pause'
}));
const heldKeys = new Set();
const touches = new Map();
const touchMedia=typeof window.matchMedia==='function'?window.matchMedia('(any-pointer: coarse)'):{matches:false};
let touchPreference='auto';
try{const saved=localStorage.getItem('amina-terminal3-touch-v1');if(saved==='on'||saved==='off')touchPreference=saved;}catch{}
function touchEnabled(){return touchPreference==='on'||(touchPreference==='auto'&&(touchMedia.matches||navigator.maxTouchPoints>0));}
function syncTouchControls(){
  const enabled=touchEnabled();
  byId('touch').hidden=state!=='play'||!enabled;
  const button=byId('touch-toggle');if(!button)return;button.setAttribute('aria-pressed',String(enabled));button.textContent=enabled?'Touch: On':'Touch: Off';
  if(!enabled){touches.clear();for(const b of byId('touch').querySelectorAll('[data-hold]'))b.classList.remove('held');}
}
function clearHeldInput(){heldKeys.clear();touches.clear();pressed.clear();for(const b of byId('touch').querySelectorAll('[data-hold]'))b.classList.remove('held');}
const pressed = new Set();
let pad = new Set();
let state = 'title';
let page = 0;
let ready = false;
let run;
let best = 0;
const CAREER_KEY = 'amina-terminal3-career-v1';
function attackFrame(name){return frames[name];}
function attackDuration(name,player){
  return (attackFrame(name).duration||durations[name]||.33)*(player.rush>0?.78:1);
}
function bossRole(name){return {label:'BOSS',hp:name==='easy'?72:90,damage:18,speed:148,range:116,reach:145,windup:.52,recovery:.32,cooldown:1.05,reward:75};}
function canSpawnWaveMob(queued,activeCount,clock,limit){return queued>0&&clock<=0&&(queued===1?activeCount===0:activeCount<limit);}
function syncBossHud(){
  const panel=byId('boss-panel');
  const boss=state==='play'&&run?.enemies?.find(m=>m.boss&&m.hp>0);
  panel.hidden=!boss;
  if(boss){panel.querySelector('strong').textContent=boss.bossName.toUpperCase()+' · BOSS';const bar=byId('boss-health');bar.max=boss.maxHp;bar.value=boss.hp;const value=byId('boss-health-value'),label=Math.ceil(boss.hp)+' / '+boss.maxHp;if(value.textContent!==label)value.textContent=label;}
}

const DIFFICULTY_KEY='amina-terminal3-difficulty-v1';
const DIFFICULTIES=Object.freeze({
  easy:Object.freeze({label:'Easy',damage:.75,speed:.8,attackTime:1.25,limit:1}),
  normal:Object.freeze({label:'Normal',damage:1,speed:1,attackTime:1,limit:2})
});
const validDifficulty=name=>name==='easy'||name==='normal';
let preferredDifficulty='normal';
try{const saved=localStorage.getItem(DIFFICULTY_KEY);if(validDifficulty(saved))preferredDifficulty=saved;}catch{}
const waveDifficulty=()=>validDifficulty(run?.waveStats?.difficulty)?run.waveStats.difficulty:preferredDifficulty;
function difficultyRole(role,name){
  const d=DIFFICULTIES[validDifficulty(name)?name:'normal'];
  return {...role,damage:role.damage*d.damage,speed:role.speed*d.speed,
    windup:role.windup*d.attackTime,recovery:role.recovery*d.attackTime,cooldown:role.cooldown*d.attackTime};
}
function enemyLimit(name,wave){
  return Math.min(DIFFICULTIES[validDifficulty(name)?name:'normal'].limit,wave<=2?1:2);
}
function syncDifficultyControls(){
  for(const btn of document.querySelectorAll('[data-difficulty]')){
    btn.setAttribute('aria-pressed',String(btn.dataset.difficulty===preferredDifficulty));
  }
  const active=run?.waveStats&&!run.waveStats.recorded;
  const next=DIFFICULTIES[preferredDifficulty].label;
  const current=DIFFICULTIES[waveDifficulty()].label;
  const hint=active?'Current wave: '+current+' · Next wave: '+next:'Next wave: '+next;
  for(const el of document.querySelectorAll('[data-difficulty-status]'))el.textContent=hint;
  const badge=byId('wave-difficulty');
  if(badge)badge.textContent=active?current:'';
}
function chooseDifficulty(name){
  if(!validDifficulty(name)||(state!=='title'&&state!=='paused'))return false;
  preferredDifficulty=name;
  try{localStorage.setItem(DIFFICULTY_KEY,name);}catch{}
  syncDifficultyControls();
  return true;
}

const SAMPLE_SECONDS = 5;
const BASE_SPEED=173, SPEED_FACTOR=1.5;
const waveSpeed=w=>BASE_SPEED*(w?.speedAt!=null?SPEED_FACTOR:1);
const speedElapsed=w=>w?.speedAt!=null?Math.max(0,w.elapsed-w.speedAt):0;
function awardSpeed(w,marked){
  if(!marked||w.speedAt!=null)return false;
  w.speedAt=w.elapsed;return true;
}
function speedSegments(elapsed,boostAt){
  const t=Math.max(0,elapsed);
  const active=Number.isFinite(boostAt)&&boostAt>=0&&boostAt<=t;
  return active?[[0,BASE_SPEED],[boostAt,BASE_SPEED],[boostAt,BASE_SPEED*SPEED_FACTOR],[t,BASE_SPEED*SPEED_FACTOR]]:[[0,BASE_SPEED],[t,BASE_SPEED]];
}
function paintSpeedGraph(canvas,elapsed,boostAt){
  const g=canvas.getContext('2d');
  if(!g)return;
  const width=canvas.width,height=canvas.height;
  const left=43,right=width-12,top=10,bottom=height-22;
  const xmax=Math.max(5,Math.ceil(elapsed/5)*5);
  const x=t=>left+(right-left)*t/xmax;
  const y=v=>bottom-(bottom-top)*v/300;
  g.clearRect(0,0,width,height);
  g.font='11px system-ui';g.textAlign='right';g.textBaseline='middle';
  for(const v of [0,173,259.5]){
    g.strokeStyle='#ffffff36';g.lineWidth=1;g.beginPath();g.moveTo(left,y(v));g.lineTo(right,y(v));g.stroke();
    g.fillStyle='#fff2da';g.fillText(String(v),left-4,y(v));
  }
  g.strokeStyle='#d3d7d0a0';g.beginPath();g.moveTo(left,top);g.lineTo(left,bottom);g.lineTo(right,bottom);g.stroke();
  g.textAlign='center';g.textBaseline='top';g.fillStyle='#fff2da';
  g.fillText('0',left,bottom+4);g.fillText(xmax+' s',right-10,bottom+4);
  const pts=speedSegments(elapsed,boostAt);
  g.strokeStyle='#8fe8c4';g.lineWidth=2.5;g.beginPath();
  pts.forEach(([t,v],i)=>i===0?g.moveTo(x(t),y(v)):g.lineTo(x(t),y(v)));g.stroke();
  const [t,v]=pts[pts.length-1];g.fillStyle='#8fe8c4';g.beginPath();g.arc(x(t),y(v),3,0,Math.PI*2);g.fill();
}
function updateSpeedPanel(){
  const w=run?.waveStats;
  if(!w||!Number.isFinite(w.elapsed))return;
  const label=w.speedAt!=null?'BOOST '+decimal(speedElapsed(w))+' s · until wave ends':'Earn speed from FAST +';
  const timer=byId('speed-timer');
  if(timer.textContent!==label)timer.textContent=label;
  const value=byId('speed-value'),speed=String(waveSpeed(w))+' px/s';
  if(value.textContent!==speed)value.textContent=speed;
  const bucket=Math.floor(w.elapsed*4);
  if(w.speedGraphBucket!==bucket||w.speedGraphAt!==w.speedAt){
    paintSpeedGraph(byId('speed-graph'),w.elapsed,w.speedAt);
    w.speedGraphBucket=bucket;w.speedGraphAt=w.speedAt;
  }
}

const zeroCareer = () => ({wave:0, wins:0, losses:0, hits:0, received:0, kicks:0, blocks:0, cleared:0, egp:0});
let careerCheckpoint = null;
try {
  const saved = JSON.parse(localStorage.getItem(CAREER_KEY) || 'null');
  if (saved && Object.keys(zeroCareer()).every(k => Number.isSafeInteger(saved.totals?.[k]) && saved.totals[k] >= 0) &&
      saved.totals.wave === saved.totals.wins + saved.totals.losses &&
      saved.review && Array.isArray(saved.review.samples) && saved.review.wave === saved.totals.wave) careerCheckpoint = saved;
} catch {}
const decimal = value => Number(value).toFixed(2);
const sampleTime = time => Math.round(time * 100) / 100;
const signed = value => (value > 0 ? '+' : '') + decimal(value);
function snapshot() {
  const w = run.waveStats;
  return {t:sampleTime(w.elapsed), hits:w.hits, received:w.received, kicks:w.kicks,
    blocks:w.blocks, cleared:run.cleared-w.startCleared, egp:run.egp-w.startEgp,
    hp:Math.round(run.player.hp*100)/100,speed:waveSpeed(w)};
}
function addSample() {
  const w = run.waveStats;
  const point = snapshot();
  const last = w.samples[w.samples.length-1];
  if (last && last.t === point.t) w.samples[w.samples.length-1] = point;
  else w.samples.push(point);
}
function intervalRate(a,b,key) {
  const dt = b.t-a.t;
  return dt > 0 ? (b[key]-a[key])/dt : null;
}
function liveStats(force=false) {
  if (!run?.waveStats) return;
  const w = run.waveStats, totals = run.totals;
  const stamp=Math.floor(w.elapsed*10);
  if(!force&&w.lastHudStamp===stamp)return;
  w.lastHudStamp=stamp;
  const row = {'stat-clock':decimal(w.elapsed)+' s','stat-hits':w.hits,'stat-received':w.received,
    'stat-kicks':w.kicks,'stat-blocks':w.blocks,'stat-wins':totals.wins,'stat-losses':totals.losses,
    'stat-rate':w.elapsed>0 ? decimal(w.hits/w.elapsed) : '0.00'};
  for (const [id,value] of Object.entries(row)) {
    const el=byId(id), str=String(value);
    if (el.textContent !== str) el.textContent=str;
  }
  updateSpeedPanel();
  TerminalEarnings.live(run,snapshot());
  syncBossHud();
}
function persistCareer(review) {
  careerCheckpoint = {totals:{...run.totals},review,history:run.history};
  try {
    localStorage.setItem(CAREER_KEY,JSON.stringify(careerCheckpoint));
    byId('career-save').textContent='Career saved in this browser.';
  } catch { byId('career-save').textContent='Career retained for this session; browser storage unavailable.'; }
}
function reviewWave(outcome) {
  if (state !== 'play' || run.waveStats.recorded) return;
  const w = run.waveStats;
  w.recorded = true;
  addSample();
  const totals=run.totals;
  totals.wave=run.wave;
  totals[outcome === 'win' ? 'wins' : 'losses']++;
  for (const k of ['hits','received','kicks','blocks']) totals[k]+=w[k];
  totals.cleared=run.cleared;
  totals.egp=run.egp;
  const review={wave:run.wave,outcome,samples:w.samples.map(s=>({...s})),speedAt:w.speedAt==null?null:sampleTime(w.speedAt),speedTracked:true,difficulty:waveDifficulty(),bossName:w.bossName||'Nestor',bossReached:!!w.bossReached,bossDefeated:!!w.bossDefeated};
  if(review.wave%10===0) review.question=TerminalAssessment.question(review);
  run.review=review;
  run.history.push(review);
  best=Math.max(best,run.wave);
  try { localStorage.setItem('amina-terminal3-best',String(best)); } catch {}
  persistCareer(review);
  renderReview(review);
}
function renderReview(review) {
  const data=review.samples, first=data[0], last=data[data.length-1], total=run.totals;
  const duration=last.t-first.t;
  const rise=last.hits-first.hits;
  const slope=intervalRate(first,last,'hits');
  const healthRate=intervalRate(first,last,'hp');
  byId('review-title').textContent='Wave '+review.wave+' · '+(review.outcome==='win'?'WIN':'LOSS')+(validDifficulty(review.difficulty)?' · '+DIFFICULTIES[review.difficulty].label:'');
  byId('review-summary').textContent='Career: '+total.wins+' wins · '+total.losses+' losses · '+total.cleared+' opponents defeated · '+total.egp+' EGP. Progress and earnings are kept.';
  byId('review-totals').textContent='This wave: '+last.hits+' hits landed · '+last.received+' hits received · '+last.kicks+' kicks attempted · '+last.blocks+' blocks · '+last.cleared+' opponents defeated · '+last.egp+' EGP.';
  byId('review-slope').textContent='Rise = '+last.hits+' − '+first.hits+' = '+rise+' hits. Run = '+decimal(last.t)+' − '+decimal(first.t)+' = '+decimal(duration)+' seconds. Slope = rise ÷ run = '+(slope===null?'undefined (zero elapsed time)':rise+' ÷ '+decimal(duration)+' = '+decimal(slope)+' hits per second')+'.';
  byId('review-health').textContent='Health rate of change = ('+decimal(last.hp)+' − '+decimal(first.hp)+') ÷ '+decimal(duration)+' = '+(healthRate===null?'undefined':signed(healthRate)+' health percentage points per second')+'. Health pickups are included; recovery between waves is excluded.';
  byId('review-explanation').textContent='Time is x (run); cumulative landed hits are y (rise). A positive slope means hits accumulated, zero means no new hits. Each interval below has its own rate; the overall slope uses the first and final points. A negative health rate means net health loss. Rates are averages, not constant speeds.';
  const rows=data.map((s,i)=>{
    const prev=data[i-1], rate=prev?intervalRate(prev,s,'hits'):null;
    const tr=document.createElement('tr');
    for(const value of [decimal(s.t),s.hits,s.received,s.kicks,s.blocks,s.cleared,s.egp,decimal(s.hp),prev?s.hits-prev.hits:'—',prev?decimal(s.t-prev.t):'—',rate===null?'—':decimal(rate),Number.isFinite(s.speed)?String(s.speed):'—']){
      const td=document.createElement('td');td.textContent=String(value);tr.append(td);
    }
    return tr;
  });
  byId('review-rows').replaceChildren(...rows);
  const bossReview=byId('review-boss');bossReview.hidden=typeof review.bossReached!=='boolean';
  byId('read-epilogue').hidden=!epilogueUnlocked();
  bossReview.textContent=review.bossDefeated?(review.bossName||'Nestor')+' defeated · 75 EGP earned.':review.bossReached?'Final boss encounter · not defeated.':'Wave ended before the final boss appeared.';
  const speedReview=byId('speed-review');
  speedReview.hidden=!review.speedTracked;
  if(review.speedTracked){
    paintSpeedGraph(byId('review-speed-graph'),last.t,review.speedAt);
    byId('review-speed-summary').textContent=review.speedAt==null?'No boost earned. Movement speed stayed at 173 px/s.':'Boost earned at '+decimal(review.speedAt)+' s. Speed increased from 173 to 259.5 px/s (+50%) for '+decimal(Math.max(0,last.t-review.speedAt))+' s, until this wave ended. The horizontal segments have slope zero; the vertical jump marks the reward.';
  }
  byId('review-next').textContent='Continue to wave '+(review.wave+1)+' · A / Enter';
  setScreen('review');
  TerminalEarnings.lesson(run,review,()=>renderCheckpoint(review));
  TerminalEarnings.quadraticLesson(review,()=>{persistCareer(review);renderCheckpoint(review);});
  persistCareer(review);
  renderCheckpoint(review);
}
function renderCheckpoint(review){
  const q=review.question, panel=byId('math-checkpoint'), pending=q&&q.response===undefined;
  panel.hidden=!q;
  byId('review-next').disabled=!!pending||TerminalEarnings.isBusy()||!!(review.quadratic&&review.quadratic.response===undefined);
  byId('read-epilogue').disabled=byId('review-next').disabled;
  if(q){
    byId('checkpoint-question').textContent=q.statement;
    byId('checkpoint-data').textContent=q.data;
    byId('checkpoint-true').disabled=!pending;
    byId('checkpoint-false').disabled=!pending;
    byId('checkpoint-feedback').textContent=pending?'Choose True (A / Z) or False (B / X).':(q.response===q.correct?'Correct. ':'Incorrect. ')+'Answer: '+(q.correct?'True. ':'False. ')+q.explanation;
  }
  if(!TerminalEarnings.isBusy())byId(pending?'checkpoint-true':'review-next').focus({preventScroll:true});
}
function answerCheckpoint(response){
  if(state!=='review')return;
  const q=run.review?.question;
  if(!q||q.response!==undefined)return;
  q.response=response;
  persistCareer(run.review);
  renderCheckpoint(run.review);
}
function exportAssessment(){
  if(!run)return;
  const history=run.history.slice();
  if(run.waveStats&&!run.waveStats.recorded){
    const w=run.waveStats, samples=w.samples.slice(), point=snapshot();
    if(samples.at(-1)?.t===point.t)samples[samples.length-1]=point;else samples.push(point);
    history.push({wave:run.wave,outcome:'in progress',difficulty:waveDifficulty(),samples,speedAt:w.speedAt});
  }
  const name=byId('assessment-name').value.trim();
  try{TerminalAssessment.download(name,{...run.totals,egp:run.egp},history);byId('export-status').textContent='Word report prepared.';}
  catch(e){byId('export-status').textContent='Could not save report: '+e.message;}
}
function continueCareer() {
  if (state === 'review' && !window.Terminal3Slides?.isFinal()) return;
  if (state !== 'review' || (run.review?.quadratic&&run.review.quadratic.response===undefined) || TerminalEarnings.isBusy() || (run.review?.question && run.review.question.response===undefined)) return;
  setScreen('play');
  nextWave();
}

try { best = Number(localStorage.getItem('amina-terminal3-best')) || 0; } catch {}
const ui = Object.fromEntries(['hud','health','wave','egp','cleared','flame-status','overlay','title','story','message','begin','touch','notice','audio'].map(id => [id, byId(id)]));

function image(src) {
  const asset = new Image();
  asset.src = src;
  return asset;
}
const backdrop = image('arrival-hall.webp');
// Preserve the original TFW swordsman artwork; only enter the random pool when all sheets decode.
const SWORD_CLIPS=Object.freeze({idle:4,run:4,attack:6,hit:12,knockdown:6});
const swordArt=Object.fromEntries(Object.keys(SWORD_CLIPS).map(k=>[k,image('swordsman/'+k+'.webp')]));
let swordReady=false;
function swordRole(){return {label:'SWORDSMAN',hp:58,damage:18,speed:151,range:125,reach:170,windup:.54,recovery:.40,cooldown:.95,reward:40,hitStun:.28,hitCooldown:.28,pushFactor:.85};}
function randomSword(eligible,left,quota,random=Math.random){return eligible&&left>0&&quota>0&&random()<Math.min(1,quota/left);}
const swordAssetsReady=Promise.all(Object.entries(swordArt).map(([key,asset])=>asset.decode().then(()=>{if(asset.naturalWidth<1792||asset.naturalHeight<Math.ceil(SWORD_CLIPS[key]/4)*384)throw Error('Incomplete '+key+' swordsman atlas');}))).then(()=>{swordReady=true;const el=byId('sword-availability');if(el)el.hidden=false;}).catch(()=>{swordReady=false;});
function swordPose(mob,time){
  let clip='idle',frame=Math.floor(time*5)%SWORD_CLIPS.idle;
  if(mob.hp<=0){clip='knockdown';frame=Math.min(5,Math.floor(clamp((MOB_KO-mob.fade)/.74,0,1)*6));}
  else if(mob.stun>0){clip='hit';frame=Math.min(11,Math.floor(clamp(1-mob.stun/(mob.stunTotal||MOB_STUN),0,1)*12));}
  else if(mob.windup>0){clip='attack';frame=Math.min(2,Math.floor(clamp(1-mob.windup/mob.windupTotal,0,1)*3));}
  else if(mob.recovery>0){clip='attack';frame=Math.min(5,3+Math.floor(clamp(1-mob.recovery/mob.role.recovery,0,1)*3));}
  else if(mob.moving){clip='run';frame=Math.floor(mob.steps/24)%4;}
  return {rect:[frame%4*448,Math.floor(frame/4)*384,448,384,224,360],size:.86,hero:false,sword:swordArt[clip]};
}
const MOB_STUN = .36;
const MOB_KO = 1.10;
const MOB_RECOVERY = .30;
const TerminalMobVariants = (() => {
  const roles = Object.freeze([
    Object.freeze({label:'BALANCED',hp:31,damage:11,speed:120,range:95,reach:120,windup:.70,recovery:.30,cooldown:1.35,reward:20}),
    Object.freeze({label:'FAST',hp:38,damage:13,speed:205,range:90,reach:115,windup:.32,recovery:.18,cooldown:.62,reward:20,hitStun:.20,hitCooldown:.18,pushFactor:1}),
    Object.freeze({label:'STRONG',hp:65,damage:20,speed:111,range:116,reach:145,windup:.56,recovery:.30,cooldown:.86,reward:35,hitStun:.26,hitCooldown:.24,pushFactor:.65})
  ]);
  function pick(run,random=Math.random) {
    if(!run.mobRoleBag?.length)run.mobRoleBag=[0,1,2];
    const bag=run.mobRoleBag;
    return roles[bag.splice(Math.floor(random()*bag.length),1)[0]];
  }
  return Object.freeze({roles,pick});
})();

const nestorArt={bento:image('boss-art/bento.webp'),combat:image('boss-art/nestor.webp'),roll:image('boss-art/rolls.webp'),reaction:image('boss-art/reactions.webp')};
const nestorReactions=[[70,379,200,325],[413,418,212,282],[738,461,296,236],[1171,581,432,119],[1758,492,310,208]];
const bentoReactions=[[70,24,200,318],[414,63,211,275],[738,106,297,229],[1174,225,430,114],[1758,143,309,196]];
function nestorPose(mob,time){
  const id=mob.bossName==='Bento'?11:13, reactions=id===11?bentoReactions:nestorReactions;
  let source=id===11?nestorArt.bento:nestorArt.combat,box=terminalBossFrames[id][0],size=300/terminalBossFrames[id][1][3];
  if(mob.hp<=0){source=nestorArt.reaction;box=reactions[Math.min(3,1+Math.floor((MOB_KO-mob.fade)*5))];size=300/reactions[0][3];}
  else if(mob.stun>0){source=nestorArt.reaction;box=reactions[1];size=300/reactions[0][3];}
  else if(mob.windup>0){box=terminalBossFrames[id][mob.windup/mob.windupTotal>.43?3:(mob.attackPose==='high'?6:4)];}
  else if(mob.recovery>0){box=terminalBossFrames[id][mob.recovery/mob.role.recovery>.55?(mob.attackPose==='high'?6:4):3];}
  else if(mob.guardTime>0){box=terminalBossFrames[id][3];}
  else if(mob.moving){box=terminalBossFrames[id][0];} // Approach on foot instead of roll animation.
  else{box=terminalBossFrames[id][0];}
  const [x,y,w,h]=box;
  return {source,rect:[x,y,w,h,w/2,h],size};
}
const aminaArt=Object.fromEntries([...new Set(Object.values(terminalAminaFrames).map(frame=>frame.file))]
  .map(file=>[file,image('amina-art/'+file)]));
const frames=Object.fromEntries(Object.entries(terminalAminaFrames).map(([name,frame])=>
  [name,{...frame,image:aminaArt[frame.file]}]));
// Prologue illustrations are independent of all combat assets.
const audioFile = name => name + '.mp3';
const music = new Audio(audioFile('stage-music'));
const uploadedSongs=['01 Alphabet of Angles.mp3','02 Arc.mp3','03 Bisector.mp3','04 Circle.mp3','05 Distance.mp3','06 Equilateral.mp3','07 Formula.mp3','08 Gradient.mp3','10 Isosceles.mp3','11 Junction.mp3','12 Kite.mp3','13 Length.mp3','14 Midpoint.mp3','15 Normal.mp3','16 Origin.mp3','17 Perimeter.mp3','19 Radius.mp3','20 Sector.mp3'];
let songIndex=-1,usingUpload=false,trackFailed=false;
const trackUrl=name=>'music/'+encodeURIComponent(name);
let currentBeat=0, beatStarted=false;
function selectWaveBeat(){
  if(!beatStarted)beatStarted=true;
  try{
    songIndex=(songIndex+1)%uploadedSongs.length;
    music.pause();music.src=trackUrl(uploadedSongs[songIndex]);usingUpload=true;trackFailed=false;
    music.loop=false;music.volume=.28;musicBlocked=false;
    syncMusic();
  }catch(error){console.warn('Track switch unavailable',error);fallbackBeat();}
}
music.loop = true;
music.volume = .28;
function fallbackBeat(){
  const next=CairoBeats.choose(currentBeat);
  currentBeat=next;usingUpload=false;trackFailed=true;
  music.pause();music.src=CairoBeats.source(next);music.loop=true;music.volume=.29;
  syncMusic();
}
music.addEventListener('error',()=>{if(usingUpload&&!trackFailed)fallbackBeat();});
music.addEventListener('ended',()=>{if(usingUpload&&state==='play')selectWaveBeat();});
music.preload = 'auto';
let audioEnabled = true;
let musicBlocked = false;
let audioContext;
let effectsMix;
let noiseBuffer;
let combatDuckTimer;
const combatSamples = {};

function paintAudio() {
  const unlocked = audioEnabled && audioContext?.state === 'running' && !musicBlocked;
  ui.audio.textContent = unlocked ? 'Mute audio' : 'Enable audio';
  ui.audio.setAttribute('aria-pressed', String(unlocked));
  byId('audio-status').hidden = !audioEnabled || !musicBlocked || state !== 'play';
}

function wakeSound() {
  if (!audioEnabled || navigator.userActivation?.hasBeenActive === false) return;
  const AudioAPI = window.AudioContext || window.webkitAudioContext;
  if (!AudioAPI) return;
  if (!audioContext) {
    audioContext = new AudioAPI();
    effectsMix = audioContext.createGain();
    effectsMix.connect(audioContext.destination);
    noiseBuffer = audioContext.createBuffer(1, Math.ceil(audioContext.sampleRate * .18), audioContext.sampleRate);
    for (const name of ['strike', 'fall']) {
      fetch(audioFile(name))
        .then(response => {
          if (!response.ok) throw new Error('Could not load ' + name);
          return response.arrayBuffer();
        })
        .then(bytes => audioContext.decodeAudioData(bytes))
        .then(buffer => { combatSamples[name] = buffer; })
        .catch(error => console.warn(error));
    }
    const samples = noiseBuffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    audioContext.onstatechange = paintAudio;
  }
  effectsMix.gain.value = 1;
  if (audioContext.state !== 'running') audioContext.resume().catch(paintAudio);
  paintAudio();
}

function sound(pitches, type = 'triangle', gain = .17) {
  if (!audioEnabled || audioContext?.state !== 'running') return;
  pitches.forEach((pitch, i) => {
    const at = audioContext.currentTime + i * .09;
    const tone = audioContext.createOscillator();
    const envelope = audioContext.createGain();
    tone.type = type;
    tone.frequency.setValueAtTime(pitch, at);
    tone.frequency.exponentialRampToValueAtTime(pitch * .68, at + .10);
    envelope.gain.setValueAtTime(gain, at);
    envelope.gain.exponentialRampToValueAtTime(.001, at + .15);
    tone.connect(envelope).connect(effectsMix);
    tone.start(at);
    tone.stop(at + .16);
  });
}

function playCombatSample(name, gain, delay = 0) {
  if (!audioEnabled || audioContext?.state !== 'running' || !combatSamples[name]) return false;
  const source = audioContext.createBufferSource();
  const volume = audioContext.createGain();
  source.buffer = combatSamples[name];
  volume.gain.value = gain;
  source.connect(volume).connect(effectsMix);
  source.start(audioContext.currentTime + delay);
  return true;
}

function combatSound(impact) {
  if(impact&&usingUpload&&!music.paused){music.volume=.14;clearTimeout(combatDuckTimer);combatDuckTimer=setTimeout(()=>{music.volume=.28;},500);}
  if (impact && playCombatSample('strike', .82)) return;
  if (!audioEnabled || audioContext?.state !== 'running') return;
  const at = audioContext.currentTime;
  const length = impact ? .09 : .17;
  const noise = audioContext.createBufferSource();
  const filter = audioContext.createBiquadFilter();
  const envelope = audioContext.createGain();
  noise.buffer = noiseBuffer;
  filter.type = 'bandpass';
  filter.Q.value = impact ? .65 : .9;
  filter.frequency.setValueAtTime(impact ? 1250 : 2150, at);
  filter.frequency.exponentialRampToValueAtTime(impact ? 270 : 650, at + length);
  envelope.gain.setValueAtTime(.001, at);
  envelope.gain.exponentialRampToValueAtTime(impact ? .48 : .24, at + .012);
  envelope.gain.exponentialRampToValueAtTime(.001, at + length);
  noise.connect(filter).connect(envelope).connect(effectsMix);
  noise.start(at);
  noise.stop(at + length);
  if (impact) sound([116], 'triangle', .28);
}

function syncMusic() {
  if (!audioEnabled || state !== 'play') {
    music.pause();
    paintAudio();
    return;
  }
  if (!music.paused) return;
  music.play().then(() => {
    musicBlocked = false;
    paintAudio();
  }).catch(error => {
    if (error.name === 'AbortError' || !audioEnabled || state !== 'play') return;
    musicBlocked = true;
    paintAudio();
  });
}

ui.audio.onclick = () => {
  if (audioEnabled && audioContext?.state === 'running' && !musicBlocked) {
    audioEnabled = false;
    effectsMix.gain.value = 0;
  } else {
    audioEnabled = true;
    wakeSound();
    if (audioContext?.state === 'running') sound([460,620]);
    else audioContext?.resume().then(() => sound([460,620])).catch(paintAudio);
  }
  syncMusic();
  paintAudio();
};

const fullscreen = byId('fullscreen');
const cabinet = byId('cabinet');
if (typeof cabinet.requestFullscreen === 'function' && document.fullscreenEnabled) {
  fullscreen.hidden = false;
  fullscreen.onclick = () => {
    const change = document.fullscreenElement ? document.exitFullscreen() : cabinet.requestFullscreen();
    change.catch(() => {});
  };
  document.addEventListener('fullscreenchange', () => {
    fullscreen.textContent = document.fullscreenElement === cabinet ? 'Exit fullscreen' : 'Fullscreen';
  });
}

function setScreen(next) {
  state = next;
  ui.overlay.hidden = next === 'play';
  ui.title.hidden = next !== 'title';
  ui.story.hidden = next !== 'story';
  ui.message.hidden = next !== 'paused';
  byId('wave-review').hidden = next !== 'review';
  byId('live-stats').hidden = next !== 'play';
  byId('speed-panel').hidden = next !== 'play';
  byId('money-panel').hidden = next !== 'play';
  if(next!=='review')TerminalEarnings.stop();
  ui.hud.hidden = next === 'title' || next === 'story';
  syncTouchControls();
  ui.notice.hidden = true;
  syncDifficultyControls();
  syncBossHud();
  clearHeldInput();
  if(next==='play'&&!touchEnabled())field.focus({preventScroll:true});
  syncMusic();
}

function epilogueUnlocked() {
  return ['Nestor','Bento'].every(name=>run?.history.some(review=>review.bossName===name&&review.bossDefeated));
}
function showStory(index) {
  page=clamp(index,0,comics.length-1);
  const chapter=readingEpilogue?TerminalPrologue.epilogue:comics[page];
  const section=readingEpilogue?comics.length+1:page+1;
  byId('story-count').textContent='COMIC · Section '+section+' / '+(comics.length+1);
  byId('story-title').textContent=chapter.title;
  const panel=document.createElement('figure');
  panel.append(TerminalPrologue.illustration(chapter));
  byId('panels').replaceChildren(panel);
  byId('back').hidden=readingEpilogue;
  byId('next').textContent=readingEpilogue?'Back to wave results':page===comics.length-1?(run||careerCheckpoint?'Resume career':'Enter the terminal'):'Next section';
  setScreen('story');
  byId('next').focus({preventScroll:true});
}
function advance() {
  if(state!=='story')return;
  wakeSound();
  if(readingEpilogue)return closeEpilogue();
  if(page<comics.length-1){showStory(page+1);return;}
  prologueComplete=true;
  start();
}
function closeEpilogue() {
  readingEpilogue=false;
  setScreen('review');
  renderCheckpoint(run.review);
}
function openEpilogue() {
  const button=byId('read-epilogue');
  if(state!=='review'||button.hidden||button.disabled)return;
  readingEpilogue=true;
  showStory(0);
}
function goBack() {
  if(readingEpilogue)return closeEpilogue();
  if (state === 'story' && page > 0) showStory(page - 1);
  else {
    setScreen('title');
    ui.begin.focus();
  }
}

function start() {
  if(!prologueComplete){showStory(0);return;}
  if (run) {
    if (run.waveStats?.recorded && run.review) { renderReview(run.review); return; }
    setScreen('play'); syncHud(); liveStats(); return;
  }
  const totals={...zeroCareer(),...(careerCheckpoint?.totals||{})};
  run = {
    wave:totals.wave, cleared:totals.cleared, egp:totals.egp, totals, history:Array.isArray(careerCheckpoint?.history)?careerCheckpoint.history.slice():careerCheckpoint?.review?[careerCheckpoint.review]:[], enemies:[], drops:[], effects:[], queued:0, spawnClock:0,
    breakClock:0, noticeClock:0, side:1, remaining:0, time:0,
    player:{x:W/2, face:1, hp:100, steps:0, attack:null, stagger:0, finish:0, guard:0, rush:0, flame:0, walking:false, crouched:false, jumpHeight:0, jumpVelocity:0}
  };
  wakeSound();
  try { music.currentTime = 0; } catch {}
  if(careerCheckpoint?.review){
    run.review=run.history.find(r=>r.wave===totals.wave)||careerCheckpoint.review;
    if(run.review.wave%10===0&&!run.review.question)run.review.question=TerminalAssessment.question(run.review);
    if(!run.history.some(r=>r.wave===run.review.wave))run.history.push(run.review);
    persistCareer(run.review);
    run.waveStats={recorded:true,elapsed:0,hits:0,received:0,kicks:0,blocks:0};
    byId('career-save').textContent='Restored saved career checkpoint.';
    syncHud();
    renderReview(run.review);
    return;
  }
  setScreen('play');
  nextWave();
}
function banner(label, duration = 1.8) {
  ui.notice.textContent = label;
  ui.notice.hidden = false;
  run.noticeClock = duration;
}
// Occasional surprise arcade hazards. Offset drops leave room to dodge.
const BOMB_FALL=.42, BOMB_RADIUS=225, BOMB_FLASH=.55;
function bombLandingX(x,width,random=Math.random){
  // Larger and faster arcade blast; preserve an escape route near screen edges.
  const escape=BASE_SPEED*BOMB_FALL*.60;
  const options=[-1,1].filter(d=>(d<0?x:width-x)>=BOMB_RADIUS-escape&&(d<0?width-60-x:x-60)>=escape);
  if(!options.length){const d=x<width/2?1:-1;return clamp(x+d*(BOMB_RADIUS+8),0,width);}
  const direction=options[Math.floor(random()*options.length)];
  return clamp(x+direction*(BOMB_RADIUS-escape*(.55+random()*.4)),0,width);
}
function makeBombWave(wave,random=Math.random){
  return wave>1&&random()<.25?{left:2+Math.floor(random()*2),clock:5+random()*3,bomb:null}:null;
}
function explosionSound(){
  if(!audioEnabled||audioContext?.state!=='running')return;
  const at=audioContext.currentTime, duration=.65;
  const buffer=audioContext.createBuffer(1,Math.ceil(audioContext.sampleRate*duration),audioContext.sampleRate);
  const data=buffer.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  const noise=audioContext.createBufferSource(),filter=audioContext.createBiquadFilter(),gain=audioContext.createGain();
  noise.buffer=buffer;filter.type='lowpass';
  filter.frequency.setValueAtTime(1800,at);filter.frequency.exponentialRampToValueAtTime(160,at+duration);
  gain.gain.setValueAtTime(.5,at);gain.gain.exponentialRampToValueAtTime(.001,at+duration);
  noise.connect(filter).connect(gain).connect(effectsMix);
  noise.start(at);noise.stop(at+duration);
  sound([75],'sine',.27);
}
function updateBombs(dt){
  const hazard=run.bombHazard,p=run.player;
  if(!hazard)return;
  if(hazard.bomb){
    const b=hazard.bomb;b.age+=dt;
    if(!b.exploded&&b.age>=BOMB_FALL){
      b.exploded=true;explosionSound();
      if(Math.abs(p.x-b.x)<=BOMB_RADIUS&&p.hp>0){
        if(p.guard>0){
          run.waveStats.blocks++;
          spark(p.x,FLOOR-165,'#a7f3ff');
        }else{
          p.hp=Math.max(0,p.hp-(waveDifficulty()==='easy'?8:12));
          run.waveStats.received++;p.stagger=.34;p.attack=null;p.walking=false;p.crouched=false;
          spark(p.x,FLOOR-165,'#ff624f');
          if(p.hp===0)playCombatSample('fall',.9,.24);
        }
        syncHud();liveStats();
      }
    }
    if(b.age>=BOMB_FALL+BOMB_FLASH){
      hazard.bomb=null;hazard.clock=6+Math.random()*5;
    }
    return;
  }
  if(hazard.left<=0)return;
  hazard.clock-=dt;
  if(hazard.clock<=0){
    hazard.left--;
    hazard.bomb={x:bombLandingX(p.x,W),age:0,exploded:false};
  }
}
function drawBombs(){
  const b=run.bombHazard?.bomb;
  if(!b)return;
  ctx.save();
  if(!b.exploded){
    const progress=Math.min(1,b.age/BOMB_FALL);
    const y=-35+(FLOOR+35)*progress;
    ctx.fillStyle='#282b35';ctx.strokeStyle='#ffb750';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(b.x,y,19,0,Math.PI*2);ctx.fill();ctx.stroke();
    ctx.fillStyle='#ffb750';ctx.fillRect(b.x-4,y-29,8,12);
  }else{
    const progress=Math.min(1,(b.age-BOMB_FALL)/BOMB_FLASH);
    ctx.globalAlpha=Math.max(0,1-progress);
    const radius=BOMB_RADIUS;
    const flash=ctx.createRadialGradient(b.x,FLOOR-32,2,b.x,FLOOR-32,radius);
    flash.addColorStop(0,'#fff5bd');flash.addColorStop(.38,'#ffb53c');flash.addColorStop(1,'#fa371500');
    ctx.fillStyle=flash;ctx.beginPath();ctx.arc(b.x,FLOOR-32,radius,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='#ffb750';ctx.lineWidth=4;
    ctx.beginPath();ctx.ellipse(b.x,FLOOR,radius,25+12*progress,0,0,Math.PI*2);ctx.stroke();
  }
  ctx.restore();
}

function nextWave() {
  run.wave++;
  selectWaveBeat();
  run.bombHazard=makeBombWave(run.wave);
  run.enemies=[];run.drops=[];run.effects=[];run.breakClock=0;
  Object.assign(run.player,{x:W/2,hp:100,attack:null,stagger:0,finish:0,guard:0,rush:0,flame:0,walking:false,crouched:false,jumpHeight:0,jumpVelocity:0});
  clearHeldInput();
  run.waveStats={elapsed:0,nextSample:SAMPLE_SECONDS,hits:0,received:0,kicks:0,blocks:0,
    startCleared:run.cleared,startEgp:run.egp,samples:[],recorded:false,speedAt:null,fastCount:0,speedSamplePending:false,difficulty:preferredDifficulty,bossReached:false,bossDefeated:false};
  syncDifficultyControls();
  addSample();
  // Reserve the last queue slot for a solo boss encounter before wave review.
  run.queued = 4 + Math.min(4, Math.floor((run.wave - 1) / 2));
  run.remaining = run.queued;
  // Keep a clone in every wave and reserve one slot for a hired capoeirista.
  const regularOpponents=run.queued-1;
  run.waveStats.capoeiristaSlot=TerminalCapoeiristas.available?Math.floor(Math.random()*regularOpponents)+1:0;
  run.waveStats.swordRemaining=Math.min(Math.ceil(regularOpponents*2/3),regularOpponents-1-Number(run.waveStats.capoeiristaSlot>0));
  run.spawnClock = 1.25;
  banner('Wave ' + run.wave);
  syncHud();liveStats();
  sound([380, 520, 660]);
}

function syncHud() {
  ui.health.value = run.player.hp;
  syncFlame();
  ui.wave.textContent = String(run.wave).padStart(2, '0');
  syncDifficultyControls();syncBossHud();
  ui.cleared.textContent = run.cleared;
  ui.egp.textContent = run.egp.toLocaleString('en-EG') + ' EGP';
}

function pause() {
  if (state === 'paused') {
    wakeSound();
    setScreen('play');
    return;
  }
  if (state !== 'play') return;
  setScreen('paused');
  byId('message-tag').textContent = 'Terminal 3';
  byId('message-title').textContent = 'Paused';
  byId('message-body').textContent = 'Wave ' + run.wave + ' · ' + run.egp + ' EGP';
  byId('retry').textContent = 'Resume';
  byId('retry').focus();
}

function finish() {
  reviewWave('loss');
}

ui.begin.onclick = () => { if(!ready||state!=='title')return;wakeSound();prologueComplete=false;showStory(0); };
byId('back').onclick = goBack;
byId('next').onclick = advance;
byId('pause').onclick = pause;
byId('retry').onclick = () => state === 'paused' ? pause() : start();
byId('review-next').onclick = continueCareer;
byId('read-epilogue').onclick = openEpilogue;
byId('checkpoint-true').onclick=()=>answerCheckpoint(true);
byId('checkpoint-false').onclick=()=>answerCheckpoint(false);
byId('export-live').onclick=exportAssessment;
byId('export-review').onclick=exportAssessment;
byId('export-paused').onclick=exportAssessment;
byId('menu').onclick = goBack;
for(const btn of document.querySelectorAll('[data-difficulty]'))btn.onclick=()=>chooseDifficulty(btn.dataset.difficulty);
syncDifficultyControls();
field.tabIndex = -1;
byId('touch-toggle').onclick=()=>{touchPreference=touchEnabled()?'off':'on';try{localStorage.setItem('amina-terminal3-touch-v1',touchPreference);}catch{}syncTouchControls();};
if(touchMedia.addEventListener)touchMedia.addEventListener('change',syncTouchControls);else touchMedia.addListener?.(syncTouchControls);
syncTouchControls();
window.addEventListener('blur',clearHeldInput);
// Capture release events even when Android cancels a pointer or a finger leaves a button.
function releaseTouchPointer(event){const action=touches.get(event.pointerId);if(!action)return;touches.delete(event.pointerId);if(!Array.from(touches.values()).includes(action)){for(const b of byId('touch').querySelectorAll('[data-hold]'))if(b.dataset.hold===action)b.classList.remove('held');}}
window.addEventListener('pointerup',releaseTouchPointer,true);
window.addEventListener('pointercancel',releaseTouchPointer,true);
window.addEventListener('pagehide',clearHeldInput);
document.addEventListener('visibilitychange', () => { if(document.hidden){clearHeldInput();if(state==='play')pause();} });

function press(action) {
  if(state==='review' && window.Terminal3Slides?.handleAction(action)) return;
  if(state==='review' && !window.Terminal3Slides?.isFinal()) return;
  if(state==='review'&&run.review?.question&&run.review.question.response===undefined){
    if(action==='a')return answerCheckpoint(true);
    if(action==='b')return answerCheckpoint(false);
    return;
  }
  if(state==='review'&&run.review?.quadratic&&run.review.quadratic.response===undefined){const i=['a','b','x'].indexOf(action);if(i>=0)document.querySelectorAll('#quadratic-lesson div button')[i]?.click();return;}
  if(state==='review'&&action==='b')return openEpilogue();
  if((state==='title'||state==='paused')&&(action==='left'||action==='right'))return chooseDifficulty(action==='left'?'easy':'normal');
  if (action === 'pause') return state === 'story' ? goBack() : pause();
  if (action === 'confirm' || action === 'a') {
    if (state === 'title' && ready) return ui.begin.click();
    if (state === 'story') return advance();
    if (state === 'paused') return byId('retry').click();
    if (state === 'review') return continueCareer();
  }
  if (state === 'play') {
    if (action === 'jump') {
      const p=run?.player;
      if(p&&p.hp>0&&p.stagger<=0&&p.jumpHeight<=0&&p.jumpVelocity<=0){p.jumpVelocity=660;p.jumpHeight=1;p.crouched=false;}
      return;
    }
    if (audioEnabled && (musicBlocked || audioContext?.state !== 'running')) {
      wakeSound();
      if (navigator.userActivation?.hasBeenActive !== false) syncMusic();
    }
    pressed.add(action);
  }
}
window.addEventListener('keydown', event => {
  if(event.target.matches?.('input,textarea,select'))return;
  const action = keys.get(event.code);
  if (!action || (action === 'confirm' && event.target.closest?.('button'))) return;
  event.preventDefault();
  heldKeys.add(action);
  if (!event.repeat) press(action);
});
window.addEventListener('keyup', event => heldKeys.delete(keys.get(event.code)));
for (const button of ui.touch.querySelectorAll('[data-hold]')) {
  const action=button.dataset.hold;
  button.addEventListener('pointerdown', event => {
    if(state!=='play'||(event.pointerType==='mouse'&&event.button!==0))return;
    event.preventDefault();
    try{button.setPointerCapture(event.pointerId);}catch{}
    touches.set(event.pointerId,action);
    button.classList.add('held');
    press(action);
  });
  const release=event=>{touches.delete(event.pointerId);if(!Array.from(touches.values()).includes(action))button.classList.remove('held');};
  for (const type of ['pointerup','pointercancel','lostpointercapture'])button.addEventListener(type,release);
  button.addEventListener('click',event=>{if(event.detail===0&&state==='play')press(action);});
  button.addEventListener('contextmenu',event=>event.preventDefault());
}

function readPad() {
  const current = new Set();
  let controller;
  try{const connected=Array.from(navigator.getGamepads?.()||[]).filter(p=>p&&p.connected!==false);controller=connected.find(p=>p.mapping==='standard')||connected[0];}catch{}
  if (controller) {
    ['a','b','x','y','lb','rb'].forEach((action, i) => { if (controller.buttons?.[i]?.pressed) current.add(action); });
    if (controller.buttons?.[7]?.pressed || controller.buttons?.[7]?.value > .55) current.add('flame');
    if (controller.buttons?.[9]?.pressed) current.add('pause');
    if (controller.buttons?.[12]?.pressed || controller.axes?.[1] < -.55) current.add('jump');
    if (controller.buttons?.[13]?.pressed || controller.axes?.[1] > .55) current.add('down');
    if (controller.buttons?.[14]?.pressed || controller.axes?.[0] < -.45) current.add('left');
    if (controller.buttons?.[15]?.pressed || controller.axes?.[0] > .45) current.add('right');
  }
  const previous = pad;
  pad = current;
  for (const action of current) if (!previous.has(action)) {const before=state;press(action);if(state!==before)break;}
}

function isHeld(action) {
  return heldKeys.has(action) || pad.has(action) || Array.from(touches.values()).includes(action);
}

function beginAttack(action, direction, player) {
  const flaming = action === 'flame';
  const airborne=player.jumpHeight>0;
  const shoulder=action==='lb'||action==='rb';
  const chain=airborne?['hop-kick']:flaming?flameChain:(player.crouched?crouchingChains:standingChains)[comboButtons.indexOf(action)];
  if(!chain||(flaming&&player.flame>0))return;
  if(flaming){
    player.flame=flameRecharge;
    syncFlame();
  }
  if(direction)player.face=direction;
  const dualSide=flaming&&isHeld('down'); // Down + RT: one spinning kick hits both sides.
  player.attack={chain:airborne?['hop-kick']:dualSide?['compasso']:chain,index:0,age:0,hit:false,flaming:flaming&&!dualSide&&!airborne,dualSide:dualSide&&!airborne,damage:airborne?12:dualSide?12:flaming?18:shoulder?8:6};
  player.crouched = false;
  player.walking = false;
  combatSound(false);
}

function syncFlame() {
  const remaining = Math.ceil(run.player.flame);
  const label = remaining ? remaining + 's' : 'Ready';
  if (ui['flame-status'].textContent !== label) ui['flame-status'].textContent = label;
}

function stepAttack(dt) {
  const p = run.player;
  const a = p.attack;
  const name = a.chain[a.index];
  const frame=attackFrame(name);
  const duration=attackDuration(name,p);
  const priorAge=a.age;
  a.age+=dt;
  if(frame.travel){
    const progress=age=>clamp((age/duration-.14)/.49,0,1);
    let stride=frame.travel*(progress(a.age)-progress(priorAge));
    for(const mob of run.enemies){
      const ahead=(mob.x-p.x)*p.face;
      if(mob.hp>0&&ahead>=0)stride=Math.min(stride,Math.max(0,ahead-36));
    }
    p.x=clamp(p.x+p.face*stride,60,W-60);
  }
  if (!a.hit && a.age >= duration * frame.contact / frame.rects.length) {
    a.hit = true;
    run.waveStats.kicks++;
    let connected = false;
    for (const mob of run.enemies) {
      const distance = (mob.x - p.x) * p.face;
      const inRange=a.dualSide?Math.abs(mob.x-p.x)<=(frame.reach+11)*SCALE:(distance>=-16&&distance<=(frame.reach+11)*SCALE);
      if (mob.hp <= 0 || !inRange) continue;
      if(blockIncomingStrike(mob,p))continue;
      run.waveStats.hits++;
      mob.guardTime=0;mob.counterWindow=0;mob.countering=false;
      mob.hp -= a.damage;
      // Tougher roles recover faster, while Easy mode preserves a wider opening.
      const recoveryScale=DIFFICULTIES[waveDifficulty()].attackTime;
      mob.stunTotal=mob.role.hitStun==null?MOB_STUN:Math.min(MOB_STUN,mob.role.hitStun*recoveryScale);
      mob.stun=mob.stunTotal;
      mob.windup = 0;
      mob.recovery = 0;
      mob.cooldown = mob.role.hitCooldown==null?.42:Math.min(.42,mob.role.hitCooldown*recoveryScale);
      const push = (a.flaming ? [10, 30][a.index] : a.index===a.chain.length-1 ? 17 : 0)*(mob.role.pushFactor??1);
      mob.x = clamp(mob.x + (a.dualSide?(Math.sign(mob.x-p.x)||p.face):p.face) * push, 55, W - 55);
      spark(mob.x, FLOOR - 165, a.flaming ? '#ff780f' : '#ffcc7e');
      connected = true;
      if (mob.hp <= 0) ko(mob);
    }
    if (connected) combatSound(true);
    liveStats();
  }
  if (a.age >= duration) {
    if (++a.index >= a.chain.length) p.attack = null;
    else {
      a.age = 0;
      a.hit = false;
      combatSound(false);
    }
  }
}

function spark(x, y, color) {
  run.effects.push({x,y,color,time:.20});
}

function ko(mob) {
  mob.fade = MOB_KO;
  playCombatSample('fall', .8, .15);
  run.cleared++;
  run.remaining--;
  run.spawnClock = Math.max(run.spawnClock, 1.25);
  run.egp += mob.role.reward;
  addSample();
  if(mob.boss)run.waveStats.bossDefeated=true;
  if(awardSpeed(run.waveStats,mob.speedReward)){
    run.waveStats.speedSamplePending=true;
    banner('Speed +50% · until wave ends');
  }
  const roll = Math.random();
  if (roll < .36) {
    const kind = roll < .17 ? 'drink' : roll < .27 ? 'guard' : 'rush';
    run.drops.push({x:clamp(mob.x, 60, W - 60), kind, life:25});
  }
  syncHud();liveStats(true);
}

function spawn() {
  const side = run.side;
  run.side *= -1;
  const boss=run.queued===1;
  const bossName=boss?(run.wave%2===0?'Bento':'Nestor'):null;
  const capoeirista=!boss&&run.queued-1===run.waveStats.capoeiristaSlot?TerminalCapoeiristas.pick(run,Math.random):null;
  const swordSlots=run.queued-1-Number(run.waveStats.capoeiristaSlot>0&&run.waveStats.capoeiristaSlot<=run.queued-1);
  const sword=!boss&&!capoeirista&&randomSword(swordReady,swordSlots,run.waveStats.swordRemaining);
  if(sword)run.waveStats.swordRemaining--;
  const baseRole=boss?bossRole(waveDifficulty()):sword?swordRole():TerminalMobVariants.pick(run);
  const wardrobe=sword||boss||capoeirista?null:TerminalWardrobe.pick(run,false);
  if(!sword&&!boss&&!capoeirista&&!wardrobe)throw Error('No valid replacement enemy atlas');
  const role=difficultyRole(baseRole,waveDifficulty());
  if(capoeirista)role.reach=152;
  if(wardrobe){role.reach=Math.max(role.reach,wardrobe.base==='celina'?175:170);}
  const hp = role.hp;
  const speedReward=role.label==='FAST' && (++run.waveStats.fastCount%2===1);
  run.enemies.push({
    x:side === 1 ? W + 70 : -70, face:-side, kind:wardrobe?.base==='celina'?0:1, wardrobe, role, boss, bossName, sword, capoeirista, speedReward, hp, maxHp:hp, damage:role.damage * 1.0005 ** (run.wave - 1), steps:0,
    windup:0, windupTotal:0, recovery:0, fade:0, stun:0, cooldown:.50, moving:false, attackPose:'kick', attackCount:0,
    guardTime:0,guardCooldown:0,counterWindow:0,countering:false,guardAttack:null,guardIndex:-1,whiffAttack:null,whiffIndex:-1
  });
  run.queued--;
  if(boss){run.waveStats.bossReached=true;run.waveStats.bossName=bossName;banner((bossName==='Nestor'?'NESTOR · CLONE SCIENTIST':'BENTO · FINAL BOSS')+' · Wave '+run.wave,2.5);syncBossHud();sound([300,420,520]);}
  run.spawnClock = Math.max(2, 3 - (run.wave - 1) * .1);
}

function hurt(mob) {
  const p = run.player;
  if (p.hp <= 0 || p.stagger > 0) return;
  if (p.guard > 0) {
    run.waveStats.blocks++;liveStats();
    spark(p.x, FLOOR - 168, '#a7f3ff');
    sound([250], 'sine');
    return;
  }
  run.waveStats.received++;
  p.hp = Math.max(0, p.hp - mob.damage);
  p.stagger = .34;
  p.attack = null;
  p.walking = false;
  p.crouched = false;
  p.x = clamp(p.x + mob.face * 24, 60, W - 60);
  spark(p.x, FLOOR - 165, '#ff624f');
  combatSound(true);
  if (p.hp === 0) playCombatSample('fall', .9, .24);
  syncHud();liveStats();
}
// A defensive decision is made once per incoming strike, not per animation frame.
function defenseProfile(mob,difficulty){
  const role=mob.role.label;
  const guard=role==='BOSS'?.56:role==='STRONG'?.46:role==='SWORDSMAN'?.39:role==='FAST'?.35:.32;
  const counter=role==='BOSS'?.81:role==='FAST'?.76:role==='SWORDSMAN'?.68:role==='STRONG'?.60:.48;
  return difficulty==='easy'?{guard:guard*.48,counter:counter*.55,windupScale:.85}:{guard,counter,windupScale:.68};
}
function beginMobAttack(mob,counter=false){
  mob.attackPose=(mob.attackCount++ + mob.kind)%2===0?'kick':'high';
  mob.countering=counter;
  const profile=defenseProfile(mob,waveDifficulty());
  mob.windupTotal=counter?Math.max(waveDifficulty()==='easy'?.35:.24,mob.role.windup*profile.windupScale):mob.role.windup;
  mob.windup=mob.windupTotal;
  mob.counterWindow=0;
}
function mobCanAttack(mob,others){
  return !others.some(other=>other!==mob&&other.hp>0&&(other.windup>0||other.recovery>0));
}
function blockIncomingStrike(mob,player,random=Math.random){
  if(mob.guardTime<=0||mob.stun>0||mob.hp<=0)return false;
  if(player.attack?.dualSide)return false;
  if((player.x-mob.x)*mob.face < -12)return false;
  const profile=defenseProfile(mob,waveDifficulty());
  // Blocked attacks do not count as landed hits. Guard has a finite duration.
  if(random()<profile.counter)mob.counterWindow=1.0;
  spark(mob.x,FLOOR-165,'#9deaff');
  sound([285,190],'triangle',.11);
  return true;
}
function considerDefense(mob,p,distance,others,random=Math.random){
  const a=p.attack;
  if(!a||p.hp<=0)return false;
  const profile=defenseProfile(mob,waveDifficulty());
  const incoming=(mob.x-p.x)*p.face;
  const reach=(attackFrame(a.chain[a.index]).reach+11)*SCALE;
  if(!a.hit&&incoming>=-16&&incoming<=reach+20&&
     (mob.guardAttack!==a||mob.guardIndex!==a.index)){
    mob.guardAttack=a;mob.guardIndex=a.index;
    if(mob.guardCooldown<=0&&random()<profile.guard){
      mob.guardTime=waveDifficulty()==='easy'?.38:.46;
      mob.guardCooldown=waveDifficulty()==='easy'?2.1:1.4;
      mob.counterWindow=0;
      return true;
    }
  }
  // A missed or avoided strike creates a punish opportunity.
  if(a.hit&&distance<=mob.role.reach&&
     (mob.whiffAttack!==a||mob.whiffIndex!==a.index)){
    mob.whiffAttack=a;mob.whiffIndex=a.index;
    if(mob.cooldown<=.15&&mobCanAttack(mob,others)&&random()<profile.counter*.65){
      beginMobAttack(mob,true);
      return true;
    }
  }
  return false;
}

function moveMob(mob, dt, others) {
  const p = run.player;
  const direction = Math.sign(p.x - mob.x) || mob.face;
  const distance = Math.abs(p.x - mob.x);
  mob.moving = false;
  if (mob.hp <= 0) { mob.fade -= dt; return; }
  mob.guardCooldown=Math.max(0,mob.guardCooldown-dt);
  mob.counterWindow=Math.max(0,mob.counterWindow-dt);
  if(mob.guardTime>0){mob.guardTime=Math.max(0,mob.guardTime-dt);return;}
  if (mob.stun > 0) { mob.stun = Math.max(0, mob.stun - dt); return; }
  if (mob.recovery > 0) { mob.recovery = Math.max(0, mob.recovery - dt); return; }
  if (mob.windup > 0) {
    mob.windup -= dt;
    if (mob.windup <= 0) {
      mob.windup = 0;
      mob.recovery = mob.role.recovery;
      mob.cooldown = mob.role.cooldown;
      mob.countering=false;
      const forwardDistance = (p.x - mob.x) * mob.face;
      const reach=mob.role.reach;
      if (forwardDistance >= -12 && forwardDistance <= reach) hurt(mob);
      else combatSound(false);
    }
    return;
  }
  mob.face = direction;
  mob.cooldown -= dt;
  if(mob.counterWindow>0&&distance<=mob.role.reach&&mobCanAttack(mob,others)){
    beginMobAttack(mob,true);return;
  }
  if(considerDefense(mob,p,distance,others))return;
  const blocked = others.some(other => other !== mob && other.hp > 0 && (other.x - mob.x) * direction > 0 && (other.x - mob.x) * direction < 63);
  const range = mob.role.range;
  if ((distance > range || mob.x < 35 || mob.x > W - 35) && !blocked) {
    const step = Math.min(Math.max(distance - range, 35 - mob.x, mob.x - W + 35), mob.role.speed * dt);
    mob.x += direction * step;
    mob.steps += step;
    mob.moving = true;
  } else if (distance <= range && mob.cooldown <= 0 &&
             !others.some(other => other !== mob && other.hp > 0 && (other.windup > 0 || other.recovery > 0))) {
    beginMobAttack(mob);
  }
}

function collect(dt, attackPressed) {
  const p = run.player;
  const reach = pressed.has('down') ? Infinity : attackPressed || p.walking ? pickupReach : 0;
  let nearest = Infinity;
  let pickup;
  for (const drop of run.drops) {
    drop.life -= dt;
    if (drop.life <= 0 || (drop.kind === 'drink' && p.hp >= 100)) continue;
    const distance = Math.abs(p.x - drop.x);
    if (reach > 0 && distance <= reach && distance < nearest) {
      nearest = distance;
      pickup = drop;
    }
  }
  if (pickup) applyPickup(pickup, p);
  run.drops = run.drops.filter(drop => drop.life > 0);
}

function applyPickup(drop, player) {
  drop.life = 0;
  if (drop.kind === 'drink') player.hp = Math.min(100, player.hp + 30);
  if (drop.kind === 'guard') player.guard = 8;
  if (drop.kind === 'rush') player.rush = 9;
  banner({drink:'Drink · health restored', guard:'Guard · 8 seconds', rush:'Quick kicks · 9 seconds'}[drop.kind]);
  syncHud();
  sound([450, 620, 820], 'sine');
}

function update(dt) {
  if (state !== 'play') { pressed.clear(); return; }
  const p = run.player;
  run.time += dt;
  if (run.noticeClock > 0) {
    run.noticeClock -= dt;
    if (run.noticeClock <= 0) ui.notice.hidden = true;
  }
  if (p.hp <= 0) {
    run.bombHazard=null;
    p.finish += dt;
    if (p.finish >= .76) finish();
    pressed.clear();
    return;
  }
  if (!run.remaining) {
    run.bombHazard=null;
    run.breakClock += dt;
    run.enemies.forEach(mob=>{if(mob.hp<=0)mob.fade-=dt;});
    run.enemies=run.enemies.filter(mob=>mob.fade>0);
    run.effects=run.effects.filter(effect=>(effect.time-=dt)>0);
    if(run.breakClock>=MOB_KO) reviewWave('win');
    pressed.clear();
    return;
  }
  run.waveStats.elapsed+=dt;
  p.guard = Math.max(0, p.guard - dt);
  p.rush = Math.max(0, p.rush - dt);
  if (p.flame > 0) {
    p.flame = Math.max(0, p.flame - dt);
    syncFlame();
  }
  p.walking = false;
  if(p.jumpHeight>0||p.jumpVelocity>0){
    p.jumpHeight=Math.max(0,p.jumpHeight+p.jumpVelocity*dt);
    p.jumpVelocity-=1680*dt;
    if(p.jumpHeight===0)p.jumpVelocity=0;
  }
  const attackPressed = attackActions.some(key => pressed.has(key));
  if (p.stagger > 0) p.stagger -= dt;
  else if (p.attack) stepAttack(dt);
  else {
    const direction = Number(isHeld('right')) - Number(isHeld('left'));
    const action = attackActions.find(key => pressed.has(key) && (key !== 'flame' || p.flame === 0));
    p.crouched = isHeld('down') && !direction && p.jumpHeight<=0;
    if (action) beginAttack(action, direction, p);
    else if (direction) {
      const nextX = clamp(p.x + direction * waveSpeed(run.waveStats) * dt, 60, W - 60);
      if (p.face !== direction) p.steps = 0;
      p.face = direction;
      p.walking = nextX !== p.x;
      p.steps += Math.abs(nextX - p.x);
      p.x = nextX;
    }
  }
  updateBombs(dt);
  if(p.hp<=0){pressed.clear();return;}
  collect(dt, attackPressed);
  pressed.clear();
  const active = run.enemies.filter(mob => mob.hp > 0);
  run.spawnClock -= dt;
  if (canSpawnWaveMob(run.queued,active.length,run.spawnClock,enemyLimit(waveDifficulty(),run.wave))) spawn();
  run.enemies.forEach(mob => moveMob(mob, dt, active));
  run.enemies = run.enemies.filter(mob => mob.hp > 0 || mob.fade > 0);
  run.effects = run.effects.filter(effect => (effect.time -= dt) > 0);
  if(run.waveStats.speedSamplePending){addSample();run.waveStats.speedSamplePending=false;}
  if (run.waveStats.elapsed+1e-8 >= run.waveStats.nextSample) {
    addSample();
    run.waveStats.nextSample += SAMPLE_SECONDS;
  }
  if (!run.remaining && p.hp > 0) {
    run.bombHazard=null;
    banner('Wave cleared · Review incoming');
    sound([580, 730]);
  }
  liveStats();
}

function shadow(x, width, color = '#03060890') {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, FLOOR + 1, width, 12, 0, 0, Math.PI * 2);
  ctx.fill();
}

// Crop each original animation frame once. This avoids repeated large-atlas
// sampling on Android and retains a valid frame if a crop is temporarily unavailable.
const playerFrameCache=new Map(),renderWarnings=new Set();
let lastPlayerFrame=null;
function renderWarning(key,error){if(!renderWarnings.has(key)){renderWarnings.add(key);console.warn('Terminal 3 render fallback: '+key,error);}}
// Terminal 3-only reversible colorway; original Amina sprite atlases remain unchanged.
function recolorAminaFrame(pixels,width,height){
  // Amina-only sprite colorway: recolor *drawn* fabric while preserving transparent
  // background, exposed skin, face and hair. Applied to every cached animation crop.
  const data=pixels.data;
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const i=(y*width+x)*4,alpha=data[i+3];
    if(alpha<12)continue;
    const r=data[i],g=data[i+1],b=data[i+2],hi=Math.max(r,g,b),lo=Math.min(r,g,b);
    const brightness=(r*0.299+g*0.587+b*0.114),saturation=hi-lo;
    const fy=y/height;
    // Skin is a warm reddish/brown hue. Also protect skin highlights and dark hair.
    const warmSkin=r>g*1.10&&g>=b*1.06&&r-g>=8&&g-b>=3&&
      r>=33&&g>=20&&(r-g)<115;
    const nearBlack=brightness<26;
    const isFabric=!warmSkin&&!nearBlack;
    if(!isFabric)continue;
    // Include light, grey and vividly colored fabric, not just the old red material.
    if(fy>=0.52){
      // Opaque charcoal-black trouser fabric; small luminance changes retain folds.
      const shade=Math.round(Math.max(7,Math.min(37,brightness*0.24+5)));
      data[i]=shade;data[i+1]=shade+2;data[i+2]=shade+3;
      data[i+3]=alpha>=128?255:alpha;
    }else if(fy>=0.16 && (saturation>=16 || brightness>=54)){
      // High-contrast emerald top, retaining shading and anatomy.
      const shade=Math.max(0.35,Math.min(1.37,brightness/116));
      data[i]=Math.round(9*shade);
      data[i+1]=Math.min(255,Math.round(184*shade));
      data[i+2]=Math.min(255,Math.round(78*shade));
      data[i+3]=alpha>=128?255:alpha;
    }
  }
  return pixels;
}
function cachePlayerCrop(key,source,rect){
  if(playerFrameCache.has(key))return playerFrameCache.get(key);
  const [sx,sy,w,h,px,py]=rect||[];
  if(!source?.naturalWidth||![sx,sy,w,h,px,py].every(Number.isFinite)||w<=0||h<=0||sx<0||sy<0||sx+w>source.naturalWidth||sy+h>source.naturalHeight)return null;
  const frame={source,sx,sy,w,h,px,py,image:null};
  try{
    const c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d',{willReadFrequently:true});
    if(g){g.drawImage(source,sx,sy,w,h,0,0,w,h);g.putImageData(recolorAminaFrame(g.getImageData(0,0,w,h),w,h),0,0);
      try{const pixels=g.getImageData(0,0,w,h).data;let visible=false;for(let i=3;i<pixels.length;i+=4){if(pixels[i]>24){visible=true;break;}}if(!visible){renderWarning(key,'transparent frame');return null;}}catch(error){renderWarning('alpha readback',error);}
      frame.image=c;
    }
  }catch(error){renderWarning(key,error);}
  playerFrameCache.set(key,frame);return frame;
}
function croppedPlayerFrame(name,index){
  const entry=frames[name];if(!entry?.rects?.length)return null;
  const i=clamp(Number.isFinite(index)?Math.floor(index):0,0,entry.rects.length-1);
  return cachePlayerCrop(name+':'+i,entry.image,entry.rects[i]);
}
function drawCachedPlayer(frame,x,face,size,lift=0){
  const idle=croppedPlayerFrame('idle',0);
  for(const f of new Set([frame,lastPlayerFrame,idle])){
    if(!f)continue;
    ctx.save();
    try{
      ctx.translate(x,FLOOR-(f===frame?lift:0));ctx.scale((face<0?-1:1)*size,size);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
      if(f.image){try{ctx.drawImage(f.image,-f.px,-f.py,f.w,f.h);lastPlayerFrame=f;return true;}catch(error){renderWarning('cached hero frame',error);}}
      ctx.drawImage(f.source,f.sx,f.sy,f.w,f.h,-f.px,-f.py,f.w,f.h);lastPlayerFrame=f;return true;
    }catch(error){renderWarning('Amina frame',error);}finally{ctx.restore();}
  }
  return false;
}
function drawFrame(name,index,x,face,size=SCALE,lift=0){
  let f=null;try{f=croppedPlayerFrame(name,index);}catch(error){renderWarning(name,error);}
  return drawCachedPlayer(f,x,face,size,lift);
}

function drawKickFlame(player, attack, duration) {
  const [x,y]=attackFrame(attack.chain[attack.index]).flameFoot||flameFeet[attack.index];
  const sweep = clamp((attack.age / duration - .5) * 4, 0, 1);
  ctx.save();
  ctx.translate(player.x + x * player.face, FLOOR + y);
  ctx.scale(player.face, 1);
  ctx.globalCompositeOperation = 'screen';
  ctx.globalAlpha = Math.sin((.16 + .68 * sweep) * Math.PI);
  const gradient = ctx.createRadialGradient(12, -7, 2, 12, -7, 86);
  gradient.addColorStop(0, '#e0ffe3');
  gradient.addColorStop(.18, '#7fff9e');
  gradient.addColorStop(.52, '#12d85d');
  gradient.addColorStop(1, '#00bc3900');
  ctx.fillStyle = gradient;
  ctx.fillRect(-76, -98, 178, 178);

  for (let i = 0; i < 5; i++) {
    const tail = 42 + i * 9;
    const drift = Math.sin(sweep * 8 + i * 2) * 8;
    const height = 12 + i * 11;
    ctx.fillStyle = ['#d9ffe0','#9cffa8','#49ee7f','#16c961','#08783d'][i];
    ctx.beginPath();
    ctx.moveTo(-tail, height * .8);
    ctx.bezierCurveTo(-15, height, 6, 17 - i * 4, 38 + drift, -10 - height);
    ctx.quadraticCurveTo(28, 10 + i * 2, 13, 15 + i * 4);
    ctx.quadraticCurveTo(-18, height * 1.6, -tail, height * .8);
    ctx.fill();
  }

  for (let i = 0; i < 9; i++) {
    const progress = (sweep + i * .18) % 1;
    ctx.globalAlpha = .82 * (1 - progress);
    ctx.fillStyle = i % 2 ? '#a1ffb4' : '#32e879';
    ctx.beginPath();
    ctx.arc(-28 + progress * 120, 16 - progress * (55 + i * 4), 2.6 * (1 - progress) + .8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawPlayer(p) {
  shadow(p.x, 63);
  if (p.guard > 0 || p.rush > 0) {
    ctx.strokeStyle = p.guard > 0 ? '#9deaff' : '#ffc168';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(p.x, FLOOR, 70, 13, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  if (p.hp <= 0) {
    drawFrame('fall', Math.min(3, Math.floor(p.finish * 8)), p.x, p.face);
  } else if (p.stagger > 0) {
    drawFrame('hit', Math.min(3, Math.floor((.34 - p.stagger) * 12)), p.x, p.face);
  } else if (p.attack) {
    const a = p.attack;
    const name = a.chain[a.index];
    const frame=attackFrame(name);
    const duration=attackDuration(name,p);
    const last=frame.rects.length-1;
    const step=clamp(Math.floor(a.age/duration*(last+1)),0,last);
    if(a.flaming&&step===frame.contact)drawKickFlame(p,a,duration);
    drawFrame(name,step,p.x,p.face,SCALE,p.jumpHeight>0?p.jumpHeight:(frame.lift?.[step]||0));
  } else if(p.jumpHeight>0){
    drawFrame('hop-kick',p.jumpVelocity>0?0:3,p.x,p.face,SCALE,p.jumpHeight);
  } else if(p.walking){
    drawFrame('walk',Math.floor(p.steps/16)%8,p.x,p.face);
  } else {
    drawFrame(p.crouched ? 'crouch' : 'idle', 0, p.x, p.face);
  }
}

function mobPose(mob,time) {
  if(mob.boss)return nestorPose(mob,time);
  if(mob.sword&&swordReady)return swordPose(mob,time);
  if(mob.capoeirista)return TerminalCapoeiristas.pose(mob,SCALE,MOB_KO);
  return mob.wardrobe?TerminalWardrobe.pose(mob,SCALE,MOB_KO):null;
}

function drawMob(mob) {
  const pose = mobPose(mob, run.time);
  if(!pose?.rect)return;
  const [sx, sy, w, h, pivotX, pivotY] = pose.rect;
  ctx.save();
  try{
  if (mob.hp <= 0) ctx.globalAlpha = clamp(mob.fade / .28, 0, 1);
  shadow(mob.x, mob.hp <= 0 ? 64 : 48);
  ctx.translate(mob.x, FLOOR);
  ctx.scale(mob.face * pose.size, pose.size);
  const source=pose.source||pose.sword;
  if(!source?.naturalWidth)return;
  let tinted=null;try{tinted=pose.celinaNpc?TerminalCelina.art(pose):pose.wardrobe?TerminalWardrobe.art(pose.sheet,pose.frame,pose.look.outfit,pose.look.base):null;}catch(error){renderWarning('enemy palette',error);}
  if(tinted)ctx.drawImage(tinted,-pivotX,-pivotY,w,h);
  else ctx.drawImage(source,sx,sy,w,h,-pivotX,-pivotY,w,h);
  }finally{ctx.restore();}
  if (mob.hp <= 0) return;
  ctx.fillStyle = '#111c20';
  ctx.fillRect(mob.x - 29, FLOOR - 268, 58, 6);
  ctx.fillStyle = mob.windup > 0 ? '#ff6857' : '#ffd089';
  ctx.fillRect(mob.x - 28, FLOOR - 267, 56 * clamp(mob.hp / mob.maxHp, 0, 1), 4);
  ctx.font = 'bold 11px system-ui';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#111c20';
  const label=mob.boss?mob.bossName.toUpperCase():mob.sword?mob.role.label:mob.capoeirista?mob.capoeirista.toUpperCase()+(mob.speedReward?' · FAST +':''):'CLONE · '+mob.role.label+(mob.speedReward?' +':'');
  const labelWidth=Math.max(74,ctx.measureText(label).width+12);
  ctx.fillRect(mob.x-labelWidth/2,FLOOR-290,labelWidth,16);
  ctx.fillStyle = mob.boss?'#ff8fc8':mob.role.label==='FAST'?'#9deaff':mob.role.label==='STRONG'?'#ffb175':'#fff2da';
  ctx.fillText(label,mob.x,FLOOR-278);
  if(mob.guardTime>0){
    ctx.save();ctx.strokeStyle='#9deaff';ctx.lineWidth=3;
    ctx.beginPath();ctx.ellipse(mob.x+mob.face*15,FLOOR-135,39,83,0,0,Math.PI*2);ctx.stroke();
    ctx.font='bold 14px system-ui';ctx.fillStyle='#bff5ff';ctx.fillText('BLOCK',mob.x,FLOOR-305);ctx.restore();
  }else if (mob.windup > 0) {
    ctx.fillStyle = '#ff8b76';
    ctx.font = mob.countering?'bold 14px system-ui':'bold 26px system-ui';
    ctx.fillText(mob.countering?'COUNTER':'!', mob.x, FLOOR - 300);
  }
}

function drawDrop(drop) {
  const colors = {drink:'#88ff9d', guard:'#9ceafa', rush:'#ffca78'};
  const symbols = {drink:'+', guard:'G', rush:'»'};
  const y = FLOOR - 18 - Math.sin(run.time * 6) * 4;
  ctx.save();
  ctx.globalAlpha = drop.life < 3 ? .45 + Math.abs(Math.sin(run.time * 12)) * .55 : 1;
  shadow(drop.x, 18);
  ctx.fillStyle = '#11252a';
  ctx.strokeStyle = colors[drop.kind];
  ctx.lineWidth = 3;
  ctx.beginPath();
  if(typeof ctx.roundRect==='function')ctx.roundRect(drop.x - 15, y - 14, 30, 28, 5);else ctx.rect(drop.x - 15, y - 14, 30, 28);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = colors[drop.kind];
  ctx.font = 'bold 20px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText(symbols[drop.kind], drop.x, y + 7);
  ctx.restore();
}

function draw() {
  ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.fillStyle = '#152a2f';
  ctx.fillRect(0, 0, W, H);
  if (backdrop.naturalWidth) {
    ctx.drawImage(backdrop,0,0,W,H);
    const status=run?.waveStats?.bossDefeated?'CLEARED':run?.waveStats?.bossReached?'ALERT':'EVACUATION';
    TerminalStage.draw(ctx,run?.time??0,status);
  }
  if (state === 'title' || state === 'story' || !run) {
    if(ready)drawFrame('idle',0,W*.76,1,1.29);
    return;
  }
  for(const drop of run.drops){try{drawDrop(drop);}catch(error){renderWarning('pickup',error);ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;}}
  for(const mob of run.enemies){try{drawMob(mob);}catch(error){renderWarning('enemy frame',error);ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}}
  // An enemy draw exception must never prevent Amina from being drawn.
  try{drawPlayer(run.player);}catch(error){renderWarning('player draw',error);ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';drawFrame('idle',0,run.player.x,run.player.face);}
  drawBombs();
  run.effects.forEach(effect => {
    ctx.strokeStyle = effect.color;
    ctx.lineWidth = 2.5;
    ctx.globalAlpha = effect.time / .20;
    const radius = 10 + (1 - ctx.globalAlpha) * 25;
    for (let i = 0; i < 7; i++) {
      const theta = i * Math.PI * 2 / 7;
      ctx.beginPath();
      ctx.moveTo(effect.x + Math.cos(theta) * radius, effect.y + Math.sin(theta) * radius);
      ctx.lineTo(effect.x + Math.cos(theta) * (radius + 16), effect.y + Math.sin(theta) * (radius + 16));
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
}

let last;
let accumulator = 0;
function frame(now) {
  readPad();
  accumulator += Math.max(0,Math.min(.08, (now - (last ?? now)) / 1000));
  last = now;
  while (accumulator >= STEP) {
    update(STEP);
    accumulator -= STEP;
  }
  try{draw();}catch(error){renderWarning('scene',error);ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

Promise.all([... [backdrop,...Object.values(nestorArt),...Object.values(aminaArt)].map(asset=>asset.decode()),TerminalWardrobe.ready.then(ok=>{if(!ok)throw Error('Replacement enemy art unavailable');}),swordAssetsReady,TerminalCapoeiristas.ready])
  .then(() => {
    ready = true;
    ui.begin.disabled = false;
    ui.begin.textContent = 'Read the mandatory prologue';
  })
  .catch(error => {
    console.error('Terminal 3 load failed',error);
    ui.begin.textContent = 'Campaign unavailable';
    byId('load-error').hidden = false;
  });
