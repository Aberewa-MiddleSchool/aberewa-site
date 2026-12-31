const HEATHER_GUARD_PIXELS=300;
const HEATHER_ID=16;
const heatherArt=new Image(),heatherWhiteArt=new Image();
heatherArt.src='../roda-ink/heather-combat.webp?v=anime-1';
heatherWhiteArt.src='../roda-ink/heather-white-combat.webp?v=anime-1';
function installHeather(){
 profiles[HEATHER_ID]={name:'Heather',home:'Oakland, California · now in Bahia',personality:'A Cordão de Ouro player who brings Oakland flair to Mestre Maré’s Bahia studio.',win:'Did you hear that, Mestre? I waited for the answer.',lose:'I practiced the finish. Tomorrow I’ll practice listening.',pitch:210};
 fighterTraits[HEATHER_ID]={height:174,build:1,speed:5.2,tempo:1,reach:1,power:1,style:'Acrobatic standing combinations',signature:'Two Shores',accent:'#f29569',variant:0};
 fighterPlans[HEATHER_ID]='Standing acrobatic pairs · LB and RB three-strike powers';
 const chains=[
  ['Oakland Arc',[9,11]],['Turn of the Tide',[13,10]],['Two-Coast Crescent',[10,15]],['Compass Turn',[12,9]],
  ['Bay Bridge Spiral',[9,14,10]],['Bahia Return',[11,12,15]]
 ];
 characterMoves[HEATHER_ID]=chains.map(([name,poses],slot)=>{
  const power=slot>=4;
  const phases=poses.map((pose,i)=>({pose,frames:13,damage:power?9:7,level:pose===13?'low':pose===15||pose===9?'high':'mid',range:205,travel:0,push:i===poses.length-1?3:0,knockdown:power&&i===poses.length-1}));
  return {...moves[slot],...phases[0],phases,name,signature:power?name:null,label:power?'THREE-STRIKE POWER':'TWO-STRIKE COMBINATION',rank:power?3:slot>=2?2:1,cost:power?35:0,start:8,active:poses.length*13,end:power?16:10,retreat:0};
 });
}
function heatherPose(p){
 if(p.hp<=0||p.down>0)return p.hp>0&&p.down<10?7:3;
 if(p.stun>0&&!p.guardStun)return 2;
 if(p.rollTime>0){
  const t=24-p.rollTime;
  const frames=p.rollDirection===p.dir?[1,5,6,7,1]:[1,7,6,5,1];
  return frames[t<4?0:t<9?1:t<16?2:t<21?3:4];
 }
 if(inJump(p))return p.y>0?4:1;
 if(p.attack!==null){
  const m=moveFor(p,p.attack),phase=attackPhase(m,p.at);
  if(p.at<m.start||p.at>=m.start+m.active)return 8;
  return phase.phaseFrame<8?phase.pose:8;
 }
 return p.crouch?1:0;
}
function drawHeather(p){
 const frame=heatherPose(p);
 const scale=HEATHER_GUARD_PIXELS/301*(frame===8||frame===15 ? 1.07 : 1);
 ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir*scale,scale);
 ctx.drawImage(p.whiteUniform?heatherWhiteArt:heatherArt,frame%6*448,Math.floor(frame/6)*352,
  448,352,-184,-320,448,352);
 ctx.restore();
}

const gingaV26={"0":{"src":"ginga-0-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320],[1920,0,320,320]],"referenceHeight":202},"1":{"src":"ginga-1-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320],[1920,0,320,320]],"referenceHeight":195},"3":{"src":"ginga-3-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320],[1920,0,320,320]],"referenceHeight":190},"4":{"src":"ginga-4-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320],[1920,0,320,320]],"referenceHeight":185},"5":{"src":"ginga-5-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":197},"6":{"src":"ginga-6-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":200},"8":{"src":"ginga-8-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":197},"10":{"src":"ginga-10-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":220},"11":{"src":"ginga-11-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":208},"12":{"src":"ginga-12-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":199},"13":{"src":"ginga-13-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":191},"14":{"src":"ginga-14-v26.webp","rects":[[0,0,320,320],[320,0,320,320],[640,0,320,320],[960,0,320,320],[1280,0,320,320],[1600,0,320,320]],"referenceHeight":163}};

const gingaImagesV26=Object.fromEntries(Object.entries(gingaV26).map(([id,d])=>{let i=new Image();i.src=d.src+([11,13].includes(Number(id))?"?v=3.4.2":"");return [id,i]}));
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const canvas=$('#game'),ctx=canvas.getContext('2d'),W=1280,H=660;
// Keep the game's logical playing field while drawing at the display resolution.
if (typeof ResizeObserver === 'function') {
 const fitCanvas = () => {
  const box = canvas.getBoundingClientRect();
  const scale = Math.min(2, Math.min(box.width / W, box.height / H) * (window.devicePixelRatio || 1));
  if (!(scale > 0)) return;
  const width = Math.round(W * scale), height = Math.round(H * scale);
  if (canvas.width !== width || canvas.height !== height) {
   canvas.width = width;
   canvas.height = height;
   ctx.setTransform(width / W, 0, 0, height / H, 0, 0);
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
 };
 new ResizeObserver(fitCanvas).observe(canvas);
 window.addEventListener('resize', fitCanvas);
 fitCanvas();
}
const roster=[['Dandara','The rhythm keeper'],['Jurema','Braided thunder'],['Celina','Forty years of Capoeira Angola'],,['Lua','Moonlit malícia'],['Iara','The flowing tide'],['Nala','Quiet lightning'],,,,['Ayana','The white braid'],,,,['Mestre Maré','Two-hit combinations • 15% per full combo • no power moves'],,['Heather','Oakland to Bahia'],['Coxa','Capoeira Angola novice'],,,['Dona Cinza','A última volta']];
// Sprite sheets and saved ranks use stable fighter IDs.
const iniciantes=window.RODAIniciantes;
const prisma=window.RODAPrisma, PRISMA_ID=prisma.id;
const nathan=window.RODANathan, NATHAN_ID=nathan.id;
const adewale=window.RODAAdewale, ADEWALE_ID=adewale.id;
const jordan=window.RODAJordan, JORDAN_ID=jordan.id;
const eyesland=window.RODAEyesland, EYESLAND_ID=eyesland.id;
const AMELIA_ID=amelia.id;
const groundedAtlasFighters=new Map([[NATHAN_ID,nathan],[ADEWALE_ID,adewale]]);
const sisters=window.RODASisters;
let sistersReady=false,sistersStorySeen=false;
const bendita=window.RODABendita, BENDITA_ID=bendita?.id??-1;
const switchableMovesets=new Map([[ADEWALE_ID,adewale],[BENDITA_ID,bendita]]);
const playerMovesetChoices=[new Map(),new Map()];
const femur=window.RODAFemur, FEMUR_ID=femur?.id??-1;
const iara=window.RODAIara, IARA_ID=iara.id;
const luaIaraStory=window.RODALuaIaraStory;
const localInput=window.RODALocalInput;
const playableIds=roster.flatMap((fighter,id)=>fighter?[id]:[]); // Freeze after the optional Coxa artwork preflight.
function nextFighter(id,offset){
 const ids=selectionRoster();
 return ids[(ids.indexOf(id)+offset+ids.length)%ids.length];
}
function selectionRoster(){
 if(mode===garageSurvival.mode)return playableIds.filter(id=>garageSurvival.eligible.has(id)).sort((a,b)=>a-b);
 const allowed=campaignTwo?playableIds.filter(id=>!isProtagonist(id) && !(mode===cinzaRewards.versus && pickStage===1 && chosen[0]===CINZA_ID && id===CINZA_ID)):
  playableIds.filter(id=>mode==='training'||mode===CPU_VERSUS||id!==CINZA_ID);
 // The visible card grid is created in roster ID order.
 const noNathanMirror=pickStage===1&&(mode===CPU_VERSUS||mode===cinzaRewards.versus)&&chosen[0]===NATHAN_ID;
 return allowed.filter(id=>!noNathanMirror||id!==NATHAN_ID).sort((a,b)=>a-b);
}
function isProtagonist(id){return id===11||id===13;}
const moves=[{name:'Bênção',label:'MID KICK 1',button:'A',pose:2,start:8,active:8,end:12,damage:7,range:172,level:'mid',rank:1,cost:0},{name:'Rasteira',label:'MID KICK 2',button:'B',pose:5,start:11,active:9,end:14,damage:8,range:184,level:'low',rank:1,cost:0},{name:'Meia-lua de frente',label:'HARD KICK 1',button:'X',pose:3,start:14,active:9,end:17,damage:13,range:198,level:'high',rank:2,cost:0},{name:'Meia-lua de costas',label:'HARD KICK 2',button:'Y',pose:7,start:16,active:10,end:18,damage:15,range:214,level:'high',rank:2,cost:0},{name:'Aú com chapa',label:'SPECIAL MOVE 1',button:'LB',pose:6,start:12,active:17,end:18,damage:19,range:221,level:'high',rank:3,cost:35},{name:'Giro da roda',label:'SPECIAL MOVE 2',button:'RB',pose:7,start:17,active:20,end:20,damage:23,range:245,level:'mid',rank:3,cost:50}];
moves.forEach(m=>{m.start=Math.max(5,m.start-3);m.end=Math.max(8,m.end-5)});
const bossMoves=moves.map((m,i)=>({...m,name:['Bênção forte','Chapa baixa','Meia-lua pesada','Compasso forte','Aú pesado','Giro do mestre'][i],label:['HARD KICK 3','HARD KICK 4','HARD KICK 1','HARD KICK 2','HARD SPECIAL 1','HARD SPECIAL 2'][i],damage:[12,12,15,17,21,25][i],start:m.start+2,end:m.end+5,attackClass:'hard'}));
buildFighterMoves(moves,bossMoves);
connectExclusiveSpecials();
connectEightFighters();
iara.install(fighterTraits,fighterPlans,characterMoves);
const juremaKit={
 "techniques": {
  "push": {
   "name": "Bênção",
   "key": "bencao",
   "level": "mid",
   "art": [
    26,
    27,
    28,
    29,
    30
   ]
  },
  "round": {
   "name": "Martelo",
   "key": "martelo",
   "level": "high",
   "art": [
    42,
    43,
    44,
    45,
    46
   ]
  },
  "crescent": {
   "name": "Meia-lua de frente",
   "key": "frente",
   "level": "high",
   "art": [
    18,
    19,
    20,
    21,
    22
   ]
  },
  "sweep": {
   "name": "Rasteira",
   "key": "rasteira",
   "level": "low",
   "art": [
    33,
    34,
    78,
    37,
    38
   ]
  },
  "reverse": {
   "name": "Reverse heel sweep",
   "key": "lowsweep",
   "level": "low",
   "art": [
    38,
    35,
    79,
    37,
    38
   ]
  },
  "split": {
   "name": "High split kick",
   "key": "frente",
   "level": "high",
   "art": [
    76,
    76,
    77,
    76,
    22
   ]
  },
  "invert": {
   "name": "Aú batido",
   "key": "au",
   "level": "high",
   "art": [
    72,
    73,
    74,
    74,
    73
   ]
  },
  "scissor": {
   "name": "Inverted heel kick",
   "key": "costas",
   "level": "high",
   "art": [
    73,
    74,
    75,
    73,
    72
   ]
  }
 },
 "chains": [
  [
   "push",
   "round"
  ],
  [
   "sweep",
   "reverse"
  ],
  [
   "crescent",
   "split"
  ],
  [
   "invert",
   "scissor"
  ],
  [
   "push",
   "crescent",
   "split",
   "sweep"
  ],
  [
   "sweep",
   "reverse",
   "invert",
   "scissor"
  ]
 ],
 "speed": 0.85,
 "phaseTicks": 19
};
function installJuremaCombos(){
 characterMoves[1]=characterMoves[1].map((base,slot)=>{
  const sequence=juremaKit.chains[slot];
  const budget=base.phases.reduce((sum,phase)=>sum+phase.damage,0);
  const phases=sequence.map((key,index)=>{
   const kick=juremaKit.techniques[key],finish=index===sequence.length-1;
   return {...techniqueBook[kick.key],...kick,rank:base.rank,frames:juremaKit.phaseTicks,
    travel:0,range:base.range,damage:budget/sequence.length,push:finish?3:0,
    knockdown:finish&&(slot>=4||kick.level==='low')};
  });
  const name=phases.map(phase=>phase.name).join(' → ');
  return {...base,name,signature:slot>=4?name:null,phases,active:phases.length*juremaKit.phaseTicks,
   start:Math.ceil(base.start/juremaKit.speed),end:Math.ceil(base.end/juremaKit.speed)};
 });
}
installJuremaCombos();
installHeather();
installCelina();
installCoxa();
cinza.install();
constanca.install();
roster[CONSTANCA_ID]=[profiles[CONSTANCA_ID].name,'The daywalking bride'];
playableIds.push(CONSTANCA_ID);
iniciantes.install({roster, profiles, fighterTraits, fighterPlans, characterMoves, moves, techniqueBook});
prisma.install({roster, profiles, fighterTraits, fighterPlans, characterMoves});
const moveFor=(p,n)=>p.id===EYESLAND_ID?eyesland.move(p,n):p.id===IARA_ID?iara.move(p,n):p.id===FEMUR_ID?femur.move(n,p.attackCrouched):p.id===BENDITA_ID?bendita.move(p,n):(p.id===endless?.id||p.id===garageSurvival.id)?characterMoves[p.id][n]:groundedAtlasFighters.has(p.id)?groundedAtlasFighters.get(p.id).move(p,n):p.id===PRISMA_ID?prisma.move(n,p.attackCrouched):p.id===CONSTANCA_ID?constanca.move(n,p.attackCrouched):iniciantes.has(p.id)?iniciantes.move(p,n):p.id===1?characterMoves[1][n]:p.id===CINZA_ID?characterMoves[CINZA_ID][n]:p.id===COXA_ID?(p.attackCrouched&&n===1?coxaLowMove:characterMoves[COXA_ID][n]):p.id===CELINA_ID?(p.attackCrouched&&n<6?celinaLowMoves[n]:characterMoves[p.id][n]):p.attackCrouched&&p.id!==HEATHER_ID&&p.id!==14&&!isProtagonist(p.id)?crouchingMove(characterMoves[p.id][n],n):characterMoves[p.id][n];
function crouchingMove(base,n){const key=n===1||n===4?'rasteira':n===3||n===5?'costas':'chapa';const tech=techniqueBook[key];const phases=[{...base.phases[0],...tech,visual:n===3||n===5?'lowback':'lowpush',level:'low',travel:0,frames:base.active,range:base.range*.9,damage:base.damage,knockdown:n>=2,push:3}];return {...base,...phases[0],phases,name:['Chapa baixa','Rasteira curta','Chapa baixa forte','Meia-lua baixa','Varredura','Contra-ataque baixo'][n],signature:n>=4?'BAIXA · '+base.signature:null,active:phases[0].frames,start:Math.max(4,base.start-1),crouching:true};}
const ROUND_SECONDS=99;
let campaignTwo=false;
const endless=typeof prismaEndless==='undefined'?null:prismaEndless;
const CPU_VERSUS='cpu-versus';
function activeSurvival(){return mode===garageSurvival.mode?garageSurvival:mode===endless?.mode?endless:null;}
const playModes=['cinza','watcharcade','training'];
if(document.querySelector('[data-mode="cpu-versus"]'))playModes.splice(2,0,CPU_VERSUS);
let roundLimit=5,suddenDeath=false,introDuration=0;
function winsNeeded(){return activeSurvival()?0:roundLimit===1?1:3}
function formatLabel(){return roundLimit===1?'ONE ROUND':'BEST OF FIVE'}
function setRounds(value=roundLimit){
 roundLimit=Number(value)===1?1:5;suddenDeath=false;
 $$('[data-rounds]').forEach(button=>{
  button.disabled=false;
  const selected=Number(button.dataset.rounds)===roundLimit;
  button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));
 });
}
function roundLabel(){return roundLimit===1?'ONE ROUND':`ROUND ${round} · FIRST TO ${winsNeeded()}`;}
function visualHeight(id){return id===4?1.12:fighterTraits[id].height/174;}

let arcadeOrder=[],arcadeIndex=0,matchWinner=-1,resumeScene='fight';
function arcadeOpponents(playerId){
 return playableIds.filter(id=>id!==CINZA_ID&&id!==CELINA_ID&&(id!==playerId||id===HEATHER_ID));
}
function buildCelinaArcadeOrder(player,rotate=true){
 // Coxa opens against Heather. Each story route keeps its designated finale.
 const final=cinza.finalOpponent(player);
 const opening=player===COXA_ID&&playableIds.includes(HEATHER_ID)?[HEATHER_ID]:[];
 const closing=[11,13].filter(id=>playableIds.includes(id)&&id!==player&&id!==final);
 const early=arcadeOpponents(player).filter(id=>id!==final&&!closing.includes(id)&&!opening.includes(id));
 const start=rotate?Math.floor(Math.random()*early.length):0;
 const regular=opening.concat(early.slice(start),early.slice(0,start),closing);
 const route=[];regular.forEach((id,i)=>{route.push(id);if(playableIds.includes(CELINA_ID)&&player!==CELINA_ID&&(i+1)%2===0)route.push(CELINA_ID);});
 route.push(final);return route;
}
function makeArcade(){
 sistersStorySeen=false;
 resetArcadeScore();
 arcadeOrder=campaignTwo?cinza.route(chosen[0],true):buildCelinaArcadeOrder(chosen[0]);
 beginNamedArcade();
 if(chosen[0]===COXA_ID&&namedArcadeRun){namedArcadeRun.currency='EUR';persistArcadeRun();}
 arcadeIndex=0;chosen[1]=arcadeOrder[0];
 arcadeStages.splice(0,arcadeStages.length,...arcadeOrder.map((id,index)=>id!==CINZA_ID&&id!==PRISMA_ID&&id!==NATHAN_ID&&index===arcadeOrder.length-1?DEFAULT_STAGE:homeStageFor(id)));
 if(rivalry(...chosen))arcadeStages[0]=homeStageFor(ADEWALE_ID);
 if(chosen[0]===BENDITA_ID)arcadeStages[0]=homeStageFor(BENDITA_ID);
 if(chosen[0]===AMELIA_ID)arcadeStages[0]=homeStageFor(AMELIA_ID);
}

const redesignImages=Object.fromEntries(Object.entries(redesignData).map(([id,d])=>{
 const im=new Image();im.src=d.src;return [id,im];
}));
// Optional artwork loads separately so the base roster remains playable on a slow connection.
// Atlas coordinates and the planted-foot anchor for each authored drawing.
const juremaFrames=[
 [2,2,171,302,122],[177,2,180,300,133],[361,2,158,225,109],[523,2,162,253,103],[689,2,215,289,160],[908,2,320,71,160],[1232,2,206,223,100],[1442,2,180,295,130],
 [2,308,215,302,159],[221,308,161,301,89],[386,308,225,284,174],[615,308,166,299,114],[785,308,191,244,113],[980,308,172,274,39],[1156,308,171,277,134],[1331,308,190,207,102],
 [2,614,130,302,78],[136,614,171,298,123],[311,614,164,298,68],[479,614,183,298,73],[666,614,236,298,84],[906,614,235,298,84],[1145,614,171,298,79],[1320,614,145,301,94],
 [2,920,150,302,56],[156,920,165,292,36],[325,920,155,294,64],[484,920,157,294,84],[645,920,225,302,84],[874,920,218,297,92],[1096,920,162,296,90],[1262,920,202,288,43],
 [2,1226,166,302,110],[172,1226,181,277,124],[357,1226,197,235,26],[558,1226,193,204,42],[755,1226,303,194,51],[1062,1226,278,200,46],[1344,1226,186,222,67],[1534,1226,181,282,123],
 [2,1532,193,299,141],[199,1532,179,298,136],[382,1532,174,298,80],[560,1532,221,298,114],[785,1532,265,300,115],[1054,1532,276,299,118],[1334,1532,182,300,95],[1520,1532,199,302,152],
 [2,1838,211,302,160],[217,1838,267,302,98],[488,1838,157,301,80],[649,1838,274,302,118],[927,1838,267,302,104],[1198,1838,313,226,57],[1515,1838,209,226,70],[1728,1838,211,301,161],
 [2,2144,196,302,142],[202,2144,234,301,51],[440,2144,152,301,79],[596,2144,231,301,110],[831,2144,251,300,117],[1086,2144,262,301,106],[1352,2144,159,300,84],[1515,2144,197,301,146],
 [2,2450,129,181,64],[135,2450,181,163,90],[320,2450,181,139,90],[505,2450,201,142,100],[710,2450,159,142,79],[873,2450,201,130,100],[1078,2450,209,178,104],[1291,2450,169,257,84],
 [2,2711,273,199,172],[279,2711,243,187,178],[526,2711,274,320,91],[804,2711,265,272,81],[1073,2711,153,275,59],[1230,2711,189,335,80],[1423,2711,231,169,51],[1658,2711,228,160,57]
];
const juremaHD=new Image();
juremaHD.onload=()=>{
 if(juremaFrames.some(([x,y,w,h])=>x+w>juremaHD.naturalWidth||y+h>juremaHD.naturalHeight))return;
 const d=redesignData[1],poses=juremaFrames.slice(0,64);
 d.rects=poses.map(frame=>frame.slice(0,4));
 d.anchors=poses.map(([x,y,w,h,foot])=>x+foot);
 d.referenceHeight=305;
 identityRowScale[1].fill(1);
 redesignImages[1]=juremaHD;
 const portrait=document.querySelector('.fightercard[aria-label="Jurema"] canvas');
 if(portrait)facePortrait(portrait,1);
};
juremaHD.src=COXA_ASSETS+'jurema-fresh-ink.webp';
const bossImage=mareAtlas;
const atlases=[1,2,3].map(n=>{let i=new Image();i.src=`fighters-${n}.webp`+(n===3?"?v=3.4.2":"");return i});
let arcadeAutoplay=false;let roundIntro=false;let loaded=false,scene='title',mode='solo',difficulty='easy',menuMode=0,pick=0,pickStage=0,chosen=[0,5],players=[],round=1,wins=[0,0],timer=99,tick=0,last=0,freeze=0,shake=0,announcement='',announceTime=0,endWait=0,matchOver=false,pauseFocus=0,prevPads={},inputs=[],particles=[],sound=true,audioCtx,beat=0,lastPads=[],trainingDummy=0,rosterBuilt=false;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function setMode(m){
 if(!playModes.includes(m))return;
 arcadeAutoplay=m==='watcharcade';campaignTwo=m==='cinza'||arcadeAutoplay;mode=campaignTwo?'solo':m;menuMode=playModes.indexOf(m);setRounds();cinzaRewards.paint();
 $('#choose').textContent=m===endless?.mode?'START PRISMA SURVIVAL':m==='coxa'?'START COXA MODE':m===CPU_VERSUS?'SET UP MATCH':'CHOOSE YOUR FIGHTER';
 $('.round-options').hidden=Boolean(activeSurvival());
 coxaMenuSync();
 $$('[data-mode]').forEach(b=>b.classList.toggle('selected',b.dataset.mode===m));
}
function setDifficulty(d){difficulty=d;$$('[data-diff]').forEach(b=>b.classList.toggle('selected',b.dataset.diff===d));}
$('#quit').textContent='RETURN TO MAIN MENU';$('#backmenu').textContent='RETURN TO MAIN MENU';
$$('[data-rounds]').forEach(b=>b.onclick=()=>setRounds(b.dataset.rounds));
$$('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));$$('[data-diff]').forEach(b=>b.onclick=()=>setDifficulty(b.dataset.diff));
function show(id){if(id)rodaAnnouncer.stop();['title','menu','select','pause','setup','story','ending','score','coxa-complete','campaign-finale','prisma-survival-result','garage-survival-result','cpu-match-result'].forEach(n=>$('#'+n)?.classList.toggle('hidden',n!==id))}
function connected(){
 try{return Array.from(navigator.getGamepads?.()||[]).filter(p=>p?.connected);}
 catch{return [];}
}
function choose(){if(!loaded){$('#padhelp').textContent='Loading fighter artwork…';return}if(mode===endless?.mode){beginPrismaSurvival();return}if(mode==='coxa'){beginCoxaRun();return}if(mode==='watcharcade'){mode='solo';arcadeAutoplay=true;}scene='select';pickStage=0;pick=selectionRoster().includes(chosen[0])?chosen[0]:selectionRoster()[0];show('select');updatePick()}
$('#choose').onclick=choose;$('#backmenu').onclick=()=>{if(backToCpuPlayer()||cancelPauseSelection())return;if(mode===cinzaRewards.versus)setMode('cinza');scene='menu';show('menu')};$('#confirm').onclick=confirmPick;
let pauseSelection=null;
let heatherWhiteSelected=false;
const outfitButton=document.createElement('button');
outfitButton.id='heather-outfit';outfitButton.type='button';outfitButton.hidden=true;
$('#confirm').parentElement?.insertBefore(outfitButton,$('#confirm'));
function toggleFighterOutfit(){
 if(rodaAlternateOutfits.toggle(pick)){updatePick();return;}
 if(pick===CINZA_ID){cinzaArt.cycleCostume();updatePick();return;}
 if(pick===COXA_ID){coxaCycleOutfit();updatePick();return;}
 if(pick!==HEATHER_ID)return;
 heatherWhiteSelected=!heatherWhiteSelected;
 updatePick();
}
outfitButton.onclick=toggleFighterOutfit;
function updatePick(){
 $('#amelia-comic-preview').hidden=pick!==AMELIA_ID;
 const alternate=rodaAlternateOutfits.available(pick)&&!rodaAlternateOutfits.fixed(pick);
 outfitButton.hidden=!alternate&&pick!==HEATHER_ID&&pick!==COXA_ID&&pick!==CINZA_ID;
 outfitButton.textContent=alternate?'Y · OUTFIT: '+rodaAlternateOutfits.label(pick):pick===CINZA_ID?'Y · OUTFIT: '+cinzaArt.outfitName.toUpperCase():pick===COXA_ID?'Y · OUTFIT: '+coxaOutfitName().toUpperCase()+' ('+(coxaUnlocked+1)+'/'+(COXA_COLORS.length+1)+' AVAILABLE)'+(coxaUnlocked<COXA_COLORS.length?' · ONE COLOR PER 20–0 RUN':''):'Y · OUTFIT: '+(heatherWhiteSelected?'ALL WHITE':'OAKLAND');
 if(pick===CINZA_ID)outfitButton.removeAttribute('aria-pressed');
 else outfitButton.setAttribute('aria-pressed',String(alternate?rodaAlternateOutfits.selected(pick):pick===COXA_ID?coxaSelected!==0:heatherWhiteSelected));
 if(alternate||pick===HEATHER_ID||pick===CINZA_ID||pick===COXA_ID){
  const preview=$(`#roster .fightercard[data-fighter-id="${pick}"] canvas`);
  if(preview)facePortrait(preview,pick);
 }
 $('#backmenu').textContent=mode===CPU_VERSUS&&pickStage===1?'BACK TO YOUR FIGHTER':pauseSelection?'BACK TO PAUSE':'RETURN TO MAIN MENU';
 document.getElementById('roda-player-name-wrap').style.display=mode==='solo'&&!arcadeAutoplay&&!pauseSelection?'flex':'none';
 $('#arenachoice').textContent=mode===garageSurvival.mode?stageNames[garageSurvival.stageIndex]:trainingArenaLocked()?stageNames[fanRoomStage]:mode==='solo'?(campaignTwo?'A ÚLTIMA VOLTA · ':'ARCADE · ')+(campaignTwo?cinza.route(pick,false):buildCelinaArcadeOrder(pick,false)).length+' BOUTS · OPPONENT HOME ARENAS':'STAGE '+(stageChoice+1)+'/'+stageNames.length+' · '+stageNames[stageChoice]+' · LT / RT TO CHANGE';
 $('#nextarena').hidden=mode==='solo'||mode===garageSurvival.mode||trainingArenaLocked();
 $('#picklabel').textContent=mode===CPU_VERSUS?(pickStage?'CHOOSE THE CPU FIGHTER':'CHOOSE YOUR FIGHTER'):mode===cinzaRewards.versus?'PLAYER '+(pickStage+1)+' · CHOOSE YOUR FIGHTER':arcadeAutoplay?'WATCH THE STORY MODE · SELECT A FIGHTER':'SELECT YOUR FIGHTER';
 $('#fightername').textContent=roster[pick][0].toUpperCase();$('#fighterstyle').textContent=pick===EYESLAND_ID?'BARE-KNUCKLE BOXING · STANDING & CROUCHING COMBOS':pick===PRISMA_ID?'MUTANTE DO BRASIL · '+'THREE-HIT COMBOS':iniciantes.has(pick)?'CAPOEIRA ANGOLA · THREE-HIT COMBOS':pick===BENDITA_ID?'CAPOEIRA ANGOLA · FOUR-HIT COMBOS':pick===IARA_ID?'CAPOEIRA ANGOLA · TWO-HIT COMBOS & AXÉ KICKS':groundedAtlasFighters.has(pick)?fighterPlans[pick]:characterRank(pick);
 const allowed=selectionRoster();
 $$('.fightercard').forEach((button,index)=>{
  const id=button.dataset.fighterId===undefined
   ? (button.dataset.femur ? window.RODAFemur?.id : playableIds[index])
   : Number(button.dataset.fighterId);
  button.hidden=!allowed.includes(id);
  button.style.display=button.hidden?'none':'';
  button.classList.toggle('active',id===pick);
 });
 $('#confirm').textContent=mode===CPU_VERSUS&&!pickStage?'A · CHOOSE OPPONENT':'A · ENTER THE RODA';
 const formatHint=$('#pick-format');
 if(formatHint)formatHint.textContent=mode===garageSurvival.mode
  ?'5 CHALLENGERS PER WAVE · +0.05× SPEED EACH WAVE'
  :iniciantes.has(pick)&&!connected().length
  ?'A S D Z Q E R F · attacks / ← → · rolls / ↓ + attack · low chains'
  :iniciantes.has(pick)?'D-pad ← → · rolls / LT & RT · attacks / ↓ + attack · low chains · '+formatLabel()
  :pick===EYESLAND_ID?'A · LUNGE PUNCH / B · UPPERCUT TO JAB / ↓ + A/B/X/Y · CROUCHING COMBOS'
  :pick===AMELIA_ID?'D-PAD ← / → · CARTWHEEL / LB · WHIP / VIEW · COMIC'
  :pick===JORDAN_ID?'D-pad toward · Front tuck / Away · Back tuck · A/B/LB front chains · X/Y/RB back chains'
  :groundedAtlasFighters.get(pick)?.traversal?.defaultMovement?'Toward · Front flip / Away · Backflip · Hold to repeat'
  :'LB · One round   /   RB · Best of five   ·   '+formatLabel();
}
function confirmPick(skipReveal=false){
 if(!['solo','training',CPU_VERSUS,cinzaRewards.versus,garageSurvival.mode].includes(mode)||!Number.isInteger(pick)||!selectionRoster().includes(pick))return;

 if(mode!==cinzaRewards.versus&&!localInput&&!connected().length&&!arcadeAutoplay){$('#picklabel').textContent='CONNECT A CONTROLLER · PRESS A BUTTON TO ACTIVATE';return;}
 if(!pauseSelection&&mode==='solo'&&!arcadeAutoplay&&!arcadeNameInput().value.trim()){$('#picklabel').textContent='ENTER YOUR NAME TO START STORY MODE';arcadeNameInput().focus();return;}
 if(mode===CPU_VERSUS){confirmCpuPick();return;}
 if(mode===garageSurvival.mode){if(pauseSelection)switchGarageFighter(pick);else beginGarageSurvival(pick);return;}
 if(skipReveal!==true&&!arcadeAutoplay&&(pick===CINZA_ID||pick===CONSTANCA_ID)&&window.RODACharacterReveal){
  const chosenFighter=pick;
  localMusic?.pause();
  window.RODAStageRhythms?.stop();
  scene='selection-film';
  show(null);
  RODACharacterReveal.play($('.screen'),()=>{
   pick=chosenFighter;scene='select';show('select');confirmPick(true);
  });
  return;
 }
 if(mode===cinzaRewards.versus){
  cinzaRewards.pickFighter();
  if(scene==='fight'||storyReturn==='nathan-comic')pauseSelection=null;
  return;
 }
 if(pauseSelection){
  pauseSelection=null;
  chosen[0]=pick;pickStage=0;
  if(mode==='solo'){
   if(!arcadeOrder.length||matchOver&&arcadeIndex===arcadeOrder.length-1)makeArcade();
   else{
    if(matchOver)arcadeIndex++;
    if(campaignTwo){
     const last=arcadeOrder.length-1;
     const final=cinza.finalOpponent(pick);
     if(arcadeOrder[last]!==final){
      arcadeOrder[last]=final;
      arcadeStages[last]=final===PRISMA_ID||final===NATHAN_ID?homeStageFor(final):DEFAULT_STAGE;
      if(namedArcadeRun?.route[last])namedArcadeRun.route[last].opponent=profiles[final].name;
     }
    }
    chosen[1]=arcadeOrder[arcadeIndex];
    if(namedArcadeRun?.route[arcadeIndex]){
     namedArcadeRun.route[arcadeIndex].fighter=profiles[pick].name;
     persistArcadeRun();
    }
   }
  }else if(chosen[1]===pick){
   chosen[1]=nextFighter(pick,5);
  }
  wins=[0,0];round=1;startRound();
  if(mode==='solo'&&scene==='fight'&&chosen.includes(EYESLAND_ID))openEyeslandComic();
  else if(mode==='solo'&&scene==='fight'&&chosen.includes(NATHAN_ID))openNathanComic();
  return;
 }

 chosen[0]=pick;pickStage=0;
 if(mode==='solo')makeArcade();else chosen[1]=nextFighter(chosen[0],5);
 wins=[0,0];round=1;setRounds();startRound();if(mode==='solo')openStory();
}
function fighter(id,x,dir){return{id,x,dir,y:0,vy:0,hp:id===14?110:100,maxHp:id===14?110:100,meter:100,attack:null,at:0,hit:false,stun:0,block:false,crouch:false,buffer:null,combo:0,comboTimer:0,flash:0,aiWait:60,moveText:'GINGA',walk:0,ginga:id*4.1,stepOffset:0,jumpHeld:false,jumpBuffer:0,takeoff:0,landing:0,vx:0,down:0,invuln:0,hitAt:-100,reaction:0,pushV:0,impactKind:'mid'}}
function beginPrismaSurvival(){
 endless.begin();
 chosen=[PRISMA_ID,endless.id];
 wins=[0,0];round=1;
 startRound();
}
$('#prisma-survival-retry')?.addEventListener('click',beginPrismaSurvival);
$('#prisma-survival-menu')?.addEventListener('click',returnToMenu);
function beginGarageSurvival(id=chosen[0]){
 garageSurvival.begin();
 chosen=[id,garageSurvival.id];
 setRounds(1);
 wins=[0,0];round=1;
 startRound();
}
function switchGarageFighter(id){
 const previous=players[0];
 if(id!==previous.id){
  const incoming=fighter(id,previous.x,previous.dir);
  for(const field of ['y','vy','meter','stun','down','pushV','guardStun','invuln','hitAt','impactKind','fallSoundAt','garagePace']){
   incoming[field]=previous[field];
  }
  incoming.hp=incoming.maxHp*previous.hp/previous.maxHp;
  players[0]=incoming;
  chosen[0]=id;
 }
 players[0].alternateOutfit=rodaAlternateOutfits.selected(id);
 pauseSelection=null;
 scene='fight';show(null);
}
$('#garage-survival-retry').onclick=()=>beginGarageSurvival();
$('#garage-survival-select').onclick=()=>choose();
$('#garage-survival-menu').onclick=returnToMenu;

function backToCpuPlayer(){
 if(mode!==CPU_VERSUS||pickStage!==1)return false;
 pickStage=0;pick=chosen[0];
 if(rodaAlternateOutfits.selected(pick)!==cpuOutfits[0])rodaAlternateOutfits.toggle(pick);
 updatePick();
 return true;
}
const cpuOutfits = [false,false];
function confirmCpuPick(){
 chosen[pickStage]=pick;
 cpuOutfits[pickStage]=rodaAlternateOutfits.selected(pick);
 if(pickStage===0){
  pickStage=1;
  pick=selectionRoster().includes(chosen[1])?chosen[1]:selectionRoster()[0];
  updatePick();
  return;
 }
 startCpuMatch();
}
function startCpuMatch(){
 resetArcadeScore();
 wins=[0,0];round=1;setRounds();
 startRound();
}

function startRound(newBout=round===1){
 if(chosen[0]===NATHAN_ID&&chosen[1]===NATHAN_ID){
  chosen[1]=playableIds.find(id=>id!==NATHAN_ID&&!isProtagonist(id));
  if(mode==='solo'){
   arcadeOrder[arcadeIndex]=chosen[1];
   arcadeStages[arcadeIndex]=homeStageFor(chosen[1]);
   if(namedArcadeRun?.route[arcadeIndex]){
    namedArcadeRun.route[arcadeIndex].opponent=profiles[chosen[1]].name;
    persistArcadeRun();
   }
  }
 }
 const survival=activeSurvival();
 setRounds();firstHitClaimed=false;roundRewarded=false;roundIntro=true;musicCommand('setVolume',[35]);
 if(typeof localMusic!=='undefined'&&localMusic)localMusic.volume=.32;
 $('#restart').textContent=survival?(mode===garageSurvival.mode?'RESTART GARAGE SURVIVAL':'RESTART PRISMA SURVIVAL'):mode==='coxa'?'RESTART COXA MODE':mode==='solo'?'RESTART STORY MODE':'RESTART MATCH';$('#resume').classList.remove('hidden');
 activeStage=survival?survival.stageIndex:trainingArenaLocked()?fanRoomStage:mode==='coxa'?(coxaRun?.arena??DEFAULT_STAGE):mode==='solo'?(arcadeStages[arcadeIndex]??DEFAULT_STAGE):stageChoice;
 if(!survival&&mode!==CPU_VERSUS&&!trainingArenaLocked()&&(arcadeStages[arcadeIndex]===undefined||mode!=='solo')&&stageChoice===DEFAULT_STAGE){
  if(chosen[0]===PRISMA_ID)activeStage=prismaStage;
  else if(iniciantes.has(chosen[0])||iniciantes.has(chosen[1]))activeStage=iniciantesStage;
  else if(chosen[1]===PRISMA_ID)activeStage=prismaStage;
  else if(fanRoom&&chosen.some(id=>fanRoom.arena.owners.includes(id)))activeStage=fanRoomStage;
 }
 if(activeStage<0||activeStage>=stageNames.length)activeStage=DEFAULT_STAGE;
 setStageMusic(activeStage);players=[fighter(chosen[0],390,1),fighter(chosen[1],890,-1)];
 players.forEach((player,index)=>{
  if(!arcadeAutoplay&&(index===0||mode===cinzaRewards.versus)){
   player.moveset=playerMovesetChoices[index].get(player.id)||0;
  }
 });
 if(survival)survival.setup(...players);
 $('#change-fighter').hidden=mode===endless?.mode||mode===CPU_VERSUS;
 if(chosen[0]===CINZA_ID)players[0].cinzaCostume=cinzaArt.selected;
 players.forEach(p=>{if(p.id===COXA_ID)p.coxaColor=coxaSelected;});
 players[0].whiteUniform=chosen[0]===HEATHER_ID&&heatherWhiteSelected;
 players[0].alternateOutfit=rodaAlternateOutfits.selected(chosen[0]);
 if(mode===CPU_VERSUS)players.forEach((player,side)=>{player.alternateOutfit=cpuOutfits[side];});
 players[1].whiteUniform=chosen[0]===HEATHER_ID&&chosen[1]===HEATHER_ID&&!heatherWhiteSelected;
 if(mode===cinzaRewards.versus)players.forEach((p,side)=>Object.assign(p,cinzaRewards.kit[side]));
 timer=ROUND_SECONDS;endWait=0;matchWinner=-1;matchOver=false;freeze=0;particles=[];eyeslandPowerImpact=null;inputs=[];
 scene='fight';show(null);announcement=mode==='training'?'TRAINING ROOM':round===1?'ENTER THE RODA':roundLabel();
 if(newBout&&!survival&&mode!=='training')rodaAnnouncer.mark(profiles[chosen[0]].name,profiles[chosen[1]].name);
 introDuration=survival?68:mode==='training'?60:round===1?270:120;announceTime=introDuration;
 if(survival===garageSurvival){roundIntro=false;announceTime=0;}
 $('#sessionlabel').textContent=(survival?(survival===garageSurvival?'GARAGE SURVIVAL':'PRISMA SURVIVAL')+' · WAVE '+survival.wave:mode===CPU_VERSUS?'PLAYER VS CPU':mode===cinzaRewards.versus?'STORY MODE · LOCAL VERSUS · BOUT '+(cinzaRewards.bout+1):mode==='coxa'?'COXA MODE · STAGE '+coxaRun.stage+'/20 · '+difficulty.toUpperCase():mode==='training'?'TRAINING':(arcadeAutoplay?'WATCH THE STORY MODE ':'STORY MODE ')+(arcadeIndex+1)+'/'+arcadeOrder.length+' · '+difficulty.toUpperCase())+' · '+stageNames[activeStage];
 if(newBout&&(chosen[1]===BENDITA_ID||(mode===cinzaRewards.versus&&chosen[0]===BENDITA_ID)))playBenditaIntro();
 else if(newBout&&(mode===CPU_VERSUS||mode===cinzaRewards.versus))openVersusComic();
}
function playBenditaIntro(){
 scene='bendita-film';
 localMusic?.pause();
 window.RODAStageRhythms?.stop();
 const overlay=document.createElement('section');
 overlay.setAttribute('aria-label','Bendita intro');
 overlay.className='bendita-intro';
 const video=document.createElement('video');
 video.src=bendita.intro;video.controls=true;video.playsInline=true;video.muted=!sound||!musicEnabled;
 const skip=document.createElement('button');
 skip.textContent='Skip Bendita intro';
 function finish(){
  if(scene!=='bendita-film')return;
  video.pause();overlay.remove();scene='fight';
  setStageMusic(activeStage);
  if(mode==='solo'&&chosen[1]===BENDITA_ID)openStory();
  else if(mode===CPU_VERSUS||mode===cinzaRewards.versus)openVersusComic();
 }
 video.onended=finish;video.onerror=finish;skip.onclick=finish;
 overlay.append(video,skip);$('.screen').append(overlay);
 skip.focus({preventScroll:true});
 video.play().catch(()=>{});
}
function isMenuPrologue(targetScene=scene){return targetScene==='story'&&typeof storyPrologue!=='undefined'&&storyPrologue&&storyReturn==='menu';}
function togglePause(reason){
 if(scene==='story'&&storyReturn==='amelia-select')return;
 if(scene==='fight'||scene==='story'){
  if(activeStage===homeStageFor(CELINA_ID))localMusic?.pause();
  resumeScene=scene;scene='pause';pauseFocus=0;$('#pausetitle').textContent='PAUSED';$('#pausereason').textContent=reason||'Start to resume';show('pause');paintPause();
 }else if(scene==='pause'){
  if(mode===cinzaRewards.versus&&!cinzaRewards.reconnect()){$('#pausereason').textContent='Reconnect both controllers to resume';return;}
  if(!localInput&&!connected().length&&!arcadeAutoplay&&!isMenuPrologue(resumeScene)){$('#pausereason').textContent='Reconnect the controller to resume';return;}
  scene=resumeScene;if(activeStage===homeStageFor(CELINA_ID)&&sound&&musicEnabled)setStageMusic(activeStage);show(scene==='story'?(storyEnding?'ending':'story'):null);
 }
}
const movesetButtons=[$('#moveset-p1'),$('#moveset-p2')];
function pauseActions(){return [$('#resume'),...movesetButtons,$('#restart'),$('#change-fighter'),$('#quit')].filter(button=>!button.hidden);}
function paintPause(){
 if(mode===garageSurvival.mode)$('#change-fighter').hidden=players[0].hp<=0;
 movesetButtons.forEach((button,index)=>{
  const player=players[index];
  const options=!arcadeAutoplay&&(index===0||mode===cinzaRewards.versus)&&switchableMovesets.get(player?.id)?.movesetNames;
  button.hidden=!options;
  if(options){
   const secondary=player.moveset===1;
   const side=mode===cinzaRewards.versus?'P'+(index+1)+' · ':'';
   button.textContent=side+options[Number(secondary)]+' · SWITCH MOVESET';
   button.setAttribute('aria-pressed',String(secondary));
  }
 });
 const actions=pauseActions();
 pauseFocus=Math.min(pauseFocus,actions.length-1);
 $$('#pause button').forEach(button=>button.classList.toggle('focused',button===actions[pauseFocus]));
}
movesetButtons.forEach((button,index)=>button.onclick=()=>{
 if(scene!=='pause'||button.hidden)return;
 const player=players[index];
 player.moveset=player.moveset===1?0:1;
 playerMovesetChoices[index].set(player.id,player.moveset);
 paintPause();
});
$('#change-fighter').onclick=()=>{
 if(scene!=='pause')return;
 pauseSelection={chosen:chosen.slice(),kit:cinzaRewards.kit.slice(),stage:stageChoice,activeStage,roundLimit};
 pickStage=0;
 pick=selectionRoster().includes(chosen[0])?chosen[0]:selectionRoster()[0];
 scene='select';show('select');updatePick();
};
function cancelPauseSelection(){
 if(!pauseSelection)return false;
 ({stage:stageChoice,activeStage}=pauseSelection);
 chosen=pauseSelection.chosen;
 cinzaRewards.kit.splice(0,2,...pauseSelection.kit);
 setRounds(pauseSelection.roundLimit);
 pauseSelection=null;scene='pause';show('pause');paintPause();
 return true;
}
$('#resume').onclick=()=>togglePause();$('#restart').onclick=()=>{if(mode===CPU_VERSUS){startCpuMatch();return}if(mode===endless?.mode){beginPrismaSurvival();return}if(mode===garageSurvival.mode){beginGarageSurvival();return}if(mode==='coxa'){beginCoxaRun();return}if(mode==='solo')makeArcade();wins=[0,0];round=1;suddenDeath=false;startRound();if(mode==='solo')openStory()};$('#quit').onclick=()=>{scene='menu';players=[];freeze=0;endWait=0;storyEnding=false;show('menu');setStageMusic(-1);};
$('#fullscreen').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen?.();else $('#cabinet').requestFullscreen?.()};
$('#sound').onclick=()=>{sound=!sound;$('#sound').textContent=sound?'SOUND ON':'SOUND OFF';if(sound){initAudio();if(scene!=='bendita-film')setStageMusic(['title','menu'].includes(scene)?-1:activeStage)}else{rodaAnnouncer.stop();if(typeof localMusic!=='undefined')localMusic?.pause()}};
function initAudio(){try{audioCtx ||=new(window.AudioContext||window.webkitAudioContext)();audioCtx.resume();loadSamples()}catch(e){sound=true}}
function tone(freq,dur=.1,volume=.08,type='sine'){if(!sound)return;initAudio();if(!audioCtx)return;let o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type;o.frequency.setValueAtTime(freq,audioCtx.currentTime);o.frequency.exponentialRampToValueAtTime(Math.max(40,freq*.55),audioCtx.currentTime+dur);g.gain.setValueAtTime(volume,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+dur);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+dur)}
function padState(p){let b=normalizedButtons(p),old=prevPads[p.index]||[],edge=b.map((v,i)=>v&&!old[i]);prevPads[p.index]=b;const stickX=Math.abs(p.axes[0]||0)>.25?p.axes[0]:0;return{b,edge,stickX,x:(b[14]?-1:0)+(b[15]?1:0)||stickX,y:(b[12]?-1:0)+(b[13]?1:0)||(Math.abs(p.axes[1]||0)>.25?p.axes[1]:0)}}

let customPads={};try{customPads=JSON.parse(localStorage.getItem('roda-controller-map')||'{}')}catch(e){}
let setupPad=null,setupStep=-1,setupWait=true,setupNeutral=[],setupBindings={},setupPrev=[];
const setupSteps=[[0,'A · MID KICK 1 / CONFIRM'],[1,'B · MID KICK 2 / BACK'],[2,'X · HARD KICK 1'],[3,'Y · HARD KICK 2'],[4,'LB · SPECIAL MOVE 1'],[5,'RB · SPECIAL MOVE 2'],[9,'START · PAUSE / RESUME'],[8,'VIEW / BACK · TRAINING DUMMY'],[6,'LT · ATTACK / TRAINING RESET'],[7,'RT · ATTACK'],[12,'D-PAD UP'],[13,'D-PAD DOWN'],[14,'D-PAD LEFT'],[15,'D-PAD RIGHT']];
function bindingPressed(p,a){if(a.type==='button')return !!p.buttons[a.index]?.pressed;let v=p.axes[a.index]||0;if(Math.abs(v-a.neutral)<.2)return false;if(a.hat){let d=Math.abs(v-a.value);return Math.min(d,Math.abs(d-2.285714))<.31}return a.value<0?v<-.5:v>.5}
function normalizedButtons(p){
 const native=p.buttons.map(button=>button.pressed), config=customPads[p.id];
 if(!config)return native;
 const mapped=Array(17).fill(false);
 for(const [slot,binding] of Object.entries(config)){
  // A standard D-pad already has fixed horizontal buttons. Old calibrations may repurpose those buttons.
  const reserved=p.mapping==='standard'&&binding.type==='button'&&(binding.index===14||binding.index===15);
  mapped[slot]=reserved?!!native[slot]:bindingPressed(p,binding);
 }
 if(p.mapping==='standard'){mapped[14]=!!native[14];mapped[15]=!!native[15];}
 return mapped;
}
function openSetup(){scene='setup';setupPad=null;setupStep=-1;setupWait=true;show('setup');$('#setupstep').textContent='Press any button on the controller to configure.';$('#setupdevice').textContent='';}
$('#padsetup').onclick=openSetup;$('#setupcancel').onclick=()=>{scene='menu';show('menu');prevPads={}};$('#setupreset').onclick=()=>{customPads={};try{localStorage.removeItem('roda-controller-map')}catch(e){}$('#setupcancel').click()};
function calibratePads(pads){if(setupPad===null){let p=pads.find(p=>p.buttons.some(b=>b.pressed));if(!p)return;setupPad=p.index;setupStep=0;setupBindings={};setupNeutral=p.axes.slice();setupWait=true;$('#setupdevice').textContent=p.id;$('#setupstep').textContent='Release all controls…';return}let p=pads.find(p=>p.index===setupPad);if(!p){$('#setupstep').textContent='Reconnect the controller to continue.';return}let neutral=!p.buttons.some(b=>b.pressed)&&p.axes.every((v,i)=>Math.abs(v-(setupNeutral[i]||0))<.2);if(setupWait){if(neutral){setupWait=false;$('#setupstep').textContent='Press '+setupSteps[setupStep][1]}return}let bi=p.buttons.findIndex(b=>b.pressed),a=null;if(bi>=0)a={type:'button',index:bi};else{let ai=p.axes.findIndex((v,i)=>Math.abs(v-(setupNeutral[i]||0))>.45);if(ai>=0)a={type:'axis',index:ai,value:p.axes[ai],neutral:setupNeutral[ai]||0,hat:ai>3||Math.abs(setupNeutral[ai]||0)>1}}if(!a)return;setupBindings[setupSteps[setupStep][0]]=a;setupStep++;if(setupStep>=setupSteps.length){customPads[p.id]=setupBindings;try{localStorage.setItem('roda-controller-map',JSON.stringify(customPads))}catch(e){}scene='menu';show('menu');$('#padhelp').textContent='Controller mapping saved. Ready to play.';prevPads={};return}setupWait=true;$('#setupstep').textContent='Registered. Release all controls…'}
// Arena indices are assigned from the playable stage catalog.
const arenas = [
 {name:'AMAZONIAN RESEARCH STATION INTERIOR',file:'research-station.png',owner:5},
 {name:'PELOURINHO ART STUDIO',file:'pelourinho-art-studio.png'},
 {name:'PAULISTA AVENUE APARTMENT',file:'paulista-apartment.png'},
 {name:'SKULL STUDIO',file:'skull-studio-v26.webp',theme:{title:'Skull Studio',src:'audio/skull-studio-v26.wav'}},
 {name:'WEATHERED CAPOEIRA STUDIO',file:'arenas/weathered-studio.webp'},
 {name:'CACHOEIRA HERITAGE SQUARE',file:'brazil-arenas-2.webp',tile:2},
 {name:'SOLAR STUDIO',file:'arenas/solar-studio.webp'},
 {name:'BELÉM WATERFRONT',file:'brazil-arenas.webp',tile:3,owner:4},
 {name:'FORTALEZA BEACHFRONT',file:'brazil-arenas-2.webp',tile:1},
 {name:'MOSAIC STUDIO',file:'arenas/mosaic-studio.webp'},
 {name:'WINGED SUN DOJO',file:'arenas/winged-sun-dojo.webp'},
 {name:'SKULL EMBLEM STUDIO',file:'arenas/skull-gallery.webp',theme:{title:'Skull Studio',src:'audio/skull-studio-v26.wav'}},
 {name:'MESTRE’S SUNLIT STUDIO',file:'../roda-ink/mare-studio.webp',owner:14,theme:{title:'Mestre’s Sunlit Studio',src:'audio/studio-v24.wav'}},
 {name:'OAKLAND–BAHIA EXCHANGE',file:'arenas/oakland-bahia.webp',owner:HEATHER_ID},
 {name:'CELINA’S HOME · SALVADOR, BAHIA',file:CELINA_ASSET_ROOT+'stage.webp',owner:CELINA_ID},
 {name:'LÍDIA’S SOCIAL CLUB · SALVADOR',file:cinza.asset('social-club-comic.webp'),owner:CINZA_ID,owners:[CINZA_ID,1],
  theme:{title:'Donna',src:cinza.asset('music/donna.mp3')}},
 /* Higgins-only arena removed from adult offline edition. */
];
const openingStage=arenas.length;
arenas.push({name:'BENDITA’S SAWMILL · SALVADOR',file:bendita.stage.src,owner:BENDITA_ID,theme:bendita.theme});
const iniciantesStage=arenas.length;
arenas.push(iniciantes.arena);
const prismaStage=arenas.length;
arenas.push(prisma.arena);
const fanRoom=typeof rangerRoom==='undefined'?null:rangerRoom;
const fanRoomStage=fanRoom?arenas.length:-1;
function trainingArenaLocked(){return mode==='training'&&fanRoomStage>=0;}
if(fanRoom)arenas.push(fanRoom.arena);
const stageNames=arenas.map(arena=>arena.name);
const DEFAULT_STAGE=openingStage;
const homeStages=new Map(arenas.flatMap((arena,index)=>
 (arena.owners??(arena.owner===undefined?[]:[arena.owner])).map(owner=>[owner,index])
));
function homeStageFor(id){return homeStages.get(id)??DEFAULT_STAGE;}
let activeStage=openingStage,stageChoice=DEFAULT_STAGE;
const arcadeStages=[];
$('#cinza-versus').onclick=cinzaRewards.startVersus;
cinzaRewards.restore();
const arenaImages=['brazil-arenas.webp','brazil-arenas-2.webp','brazil-arenas-3.webp'].map(src=>{let i=new Image();i.src=src;return i});const musicianImage=new Image();musicianImage.src='roda-musicians.webp';const crowdImage=new Image();crowdImage.src='roda-crowd-v22.webp';

let navAt=0;
function pollPads(){
 lastPads=connected();
 if(scene==='setup'){calibratePads(lastPads);return [];}
 const versus=mode===cinzaRewards.versus;
 const states=versus?cinzaRewards.pads().map(p=>p?padState(p):null):lastPads.map(padState);
 for(const pad of states){
  if(pad)pad.digitalX=Number(!!pad.b[15])-Number(!!pad.b[14]);
 }
 const nativeLocal=localInput?.read(scene,versus);
 if(nativeLocal){
  const pad=states[0];
  states[0]=localInput.merge(pad,nativeLocal);
  states[0].digitalX=nativeLocal.x||pad?.digitalX||0;
 }
 if(scene==='selection-film'){if(states.some(state=>state?.edge[1]))RODACharacterReveal.skip();return states;}
 if(versus&&['fight','story'].includes(scene)&&(!states[0]||!states[1])){togglePause('Reconnect both controllers, then press Start.');return states;}
 if(scene==='bendita-film'){if(states.some(state=>state?.edge[1]||state?.edge[9]))$('.bendita-intro button')?.click();return states;}
 $('#connection').textContent=lastPads.length?`● ${lastPads.length} CONTROLLER${lastPads.length>1?'S':''} CONNECTED`:versus?'● CONNECT TWO CONTROLLERS':'● KEYBOARD / TOUCH READY';
 $('#status').textContent=arcadeAutoplay?'CPU CONTROL · NO CONTROLLER REQUIRED':lastPads.length?'CONTROLLER READY':versus?'AWAITING CONTROLLERS':'KEYBOARD / TOUCH READY';
 if(!localInput&&!arcadeAutoplay&&!isMenuPrologue()&&['fight','story'].includes(scene)&&!lastPads.length){togglePause('Controller disconnected. Reconnect, then press Start.');return states;}
 const s=versus&&scene==='select'?states[pickStage]:states[0]||(versus&&scene==='pause'?states[1]:null);if(!s)return states;
 if(scene==='menu'||scene==='pause'){
  if(s.edge[10])toggleGameMusic();
  if(s.edge[4]||s.edge[5]){
   rodaAnnouncer.setVolume(rodaAnnouncer.volume+(s.edge[5]?10:-10));
   syncAnnouncerControls();
  }
 }
 if(scene==='campaign-finale'){window.RODACampaignFinale.controls(s);return states;}
 if(scene==='cpu-match-result'){
  if(s.edge[0])startCpuMatch();
  else if(s.edge[2])choose();
  else if(s.edge[1]||s.edge[9])returnToMenu();
  return states;
 }
 if(scene==='garage-survival-result'){
  if(s.edge[1])returnToMenu();
  else if(s.edge[2])choose();
  else if(s.edge[0]||s.edge[9])beginGarageSurvival();
  return states;
 }
 if(scene==='prisma-survival-result'){
  if(s.edge[1])returnToMenu();
  else if(s.edge[0]||s.edge[9])beginPrismaSurvival();
  return states;
 }
 if(scene==='coxa-complete'){if(s.edge[0]||s.edge[9])$('#coxa-done').click();return states}
 if(scene==='watchcomplete'){if(s.edge[0]||s.edge[9])$('#watchdone').click();return states}
 if(scene==='foundation'){if(s.edge[9]||s.edge[0])finishFoundation();return states;}
 if(scene==='title'){
  if(s.edge[9]||s.edge[0])startOpeningFilm();
 }else if(scene==='openingfilm'){
  if(s.edge[9]||s.edge[1])finishOpeningFilm();
  else if(s.edge[0])playOpeningFilm();
 }else if(scene==='menu'){
  // The controller guard delivers one direction per press, including analog deflections.
  if(s.x<-.5)setRounds(1);
  else if(s.x>.5)setRounds(5);
  else if(Math.abs(s.y)>.5)setMode(playModes[(menuMode+(s.y>0?1:playModes.length-1))%playModes.length]);
  if(s.edge[3])setRounds(roundLimit===1?5:1);
  if(s.edge[2])setDifficulty(difficulty==='easy'?'normal':'easy');
  if(s.edge[1]&&campaignTwo&&!arcadeAutoplay)cinzaRewards.startVersus();
  else if(s.edge[8])openSetup();else if(s.edge[0]||s.edge[9])choose();
 }else if(scene==='select'){
  if(s.edge[8]&&pick===AMELIA_ID){rodaAmelia.open();return states;}
  if(s.edge[4]||s.edge[5]){setRounds(s.edge[4]?1:5);updatePick();}
  if((mode==='training'||mode===CPU_VERSUS||versus)&&!trainingArenaLocked()&&(s.edge[6]||s.edge[7])){stageChoice=(stageChoice+(s.edge[7]?1:stageNames.length-1))%stageNames.length;activeStage=stageChoice;updatePick();}
  if(Math.abs(s.x)>.5||Math.abs(s.y)>.5){pick=nextFighter(pick,Math.abs(s.x)>.5?Math.sign(s.x):6*Math.sign(s.y));updatePick();navAt=uiTick+13;}
  if(s.edge[3])toggleFighterOutfit();
  if(s.edge[1]&&(backToCpuPlayer()||cancelPauseSelection()))return states;
  if(s.edge[0])confirmPick();if(s.edge[1]){if(versus&&pickStage===1){pickStage=0;pick=chosen[0];updatePick();}else{if(versus)setMode('cinza');scene='menu';show('menu');}}
 }else if(scene==='score'){
  if(s.edge[9]){returnToMenu();return states}if(s.edge[0])saveArcadeName();if(s.edge[1])openComicEnding();
 }else if(scene==='story'){
  if(storyReturn==='amelia-select'){
   if(s.edge[0]||s.edge[1]||s.edge[9])advanceStory();
   return states;
  }
  if(s.edge[9])togglePause();else if(s.edge[0])advanceStory();
 }else if(scene==='pause'){
  if(s.edge[9])togglePause();
  else{const actions=pauseActions();if(Math.abs(s.y)>.5){pauseFocus=(pauseFocus+(s.y>0?1:actions.length-1))%actions.length;paintPause();navAt=uiTick+15;}if(s.edge[0])actions[pauseFocus]?.click();}
 }else if(scene==='fight'&&s.edge[9])togglePause();
 return states;
}
function record(text){inputs.unshift({text,t:tick});inputs=inputs.slice(0,6)}
function beginAttack(p,n,crouched=p.crouch){if(p.id===COXA_ID&&!coxaCanAttack(n,crouched))return false;p.attackCrouched=!!crouched&&p.y===0;p.attackMoveset=p.moveset||0;let m=moveFor(p,n);if(p.stun>0||p.down>0||p.hp<=0||inJump(p)||p.rollTime>0)return false;if(p.id===CONSTANCA_ID&&!m.power){const price=p.maxHp*.03;if(p.hp<=price)return false;p.hp-=price;}if(p.meter<m.cost&&mode!=='training'){if(p===players[0])record('NOT ENOUGH AXÉ');return false}p.meter=mode==='training'?100:p.meter-m.cost;p.attack=n;if(iniciantes.has(p.id)||p.id===PRISMA_ID||p.id===EYESLAND_ID){p.combo=0;p.comboTimer=0;}if(p.id===PRISMA_ID)p.prismaImpact=null;if(p.id===CINZA_ID)p.cinzaHits=0;p.at=0;p.phase=-1;p.hit=false;p.confirmed=false;p.swingPlayed=false;p.block=false;p.moveText=(m.signature||m.name).toUpperCase();if(p===players[0])record(m.button+' · '+m.name);return true}
function inJump(p){return p.takeoff>0||p.y>0||p.vy!==0}
function requestAttack(p,n,crouched=p.crouch){if(p.id===JORDAN_ID){jordan.request(p,n,mode==='training');return;}if(p.id===COXA_ID&&!coxaCanAttack(n,crouched))return;if(inJump(p)||p.rollTime>0||p.down>0||p.hp<=0)return;if(p.attack===null&&p.stun<=0&&p.takeoff<=0)beginAttack(p,n,crouched);else p.buffer={n,crouched:!!crouched,ttl:24}}
function advanceAir(p,dt){if(p.y>0||p.vy){p.y+=p.vy*dt;p.vy-=(p.vy>0?.52:.76)*dt;if(p.y<=0){p.y=0;p.vy=0;p.landing=6;burst(p.x,590,'#d0b48155',5)}}}
function updatePrismaRoll(p,input,dt){
 const direction=input?.digitalX||0;
 const pressed=direction!==0&&input?.edge?.[direction<0?14:15];
 if(pressed||p.prismaRetreatDirection!==direction)p.prismaRetreatDirection=0;
 if(p.hp<=0||p.down>0||p.stun>0){p.rollTime=0;return false;}
 const {duration}=prisma.backwardRoll;
 if(!(p.rollTime>0)){
  if(direction!==-p.dir||p.prismaRetreatDirection===direction||Math.abs(input.y)>.5||inJump(p)||p.landing>0||p.attack!==null)return false;
  p.prismaRetreatDirection=direction;
  p.rollTime=duration;p.rollDirection=direction;p.buffer=null;p.jumpBuffer=0;
  p.travelDirection=0;p.travelDistance=0;
 }
 const age=duration-p.rollTime;
 p.rollTime=Math.max(0,p.rollTime-dt);
 const step=prisma.rollOffset(duration-p.rollTime)-prisma.rollOffset(age);
 p.x=clamp(p.x+p.rollDirection*step,100,1180);
 p.vx=0;p.crouch=p.rollTime>0;p.block=false;p.moveText='BACKWARD ROLL';
 return true;
}
function captureAcrobaticInput(player,input,dt){
 if(player.rollRequest){
  player.rollRequest.time-=dt;
  if(player.rollRequest.time<=0)player.rollRequest=null;
 }
 if(!input)return;
 const direction=input.digitalX||0;
 if(input.guard===true||Math.abs(input.y||0)>=.5){
  player.rollRequest=null;
  return;
 }
 const pressed=direction<0?input.edge?.[14]:direction>0?input.edge?.[15]:false;
 if(pressed)player.rollRequest={direction,time:14};
}

function updateGroundedRoll(p,input,dt,digitalOnly=false) {
  const human = (p === players[0] || mode === cinzaRewards.versus) && !arcadeAutoplay;
  const traversal=groundedAtlasFighters.get(p.id)?.traversal;
  const jordanFlip=p.id===JORDAN_ID;
  const axis = Math.abs(input?.x||0)>(human ? .6 : .35) ? Math.sign(input.x) : 0;
  const direction = digitalOnly ? input?.digitalX||(traversal?.defaultMovement?axis:0) : axis;
  if (p.stun > 0 || p.down > 0 || p.hp <= 0) {
   p.rollTime=0;
   p.groundRollFacing=null;
   p.acrobaticEvasion=null;
   if(jordanFlip)jordan.cancel(p);
   return false;
  }
  const duration=traversal?.duration??24;
  const trackDirection=digitalOnly||p.id===FEMUR_ID;
  if (!direction||(trackDirection&&p.groundRollInput!==direction)) p.groundRollArmed=true;
  if (trackDirection) p.groundRollInput=direction;
  const ready = !inJump(p) && p.attack === null && !p.rollTime;
  const opponent = players.find(other => other !== p);
  const guarded = digitalOnly ? input?.guard===true : direction===-p.dir&&opponent?.attack!=null;
  const requested = human ? traversal?.defaultMovement||p.groundRollArmed!==false : mode!=='training';
  const buffered=human&&traversal?(p.rollRequest?.direction||0):0;
  const strikeFlip=jordanFlip?jordan.queuedDirection(p):0;
  const rollDirection=strikeFlip||buffered||(requested?direction:0);
  if (ready && rollDirection && (strikeFlip||Math.abs(input?.y || 0)<.5&&!guarded)) {
   p.rollTime=duration;
   p.rollDirection=rollDirection;
   const travel=rollDirection===p.dir?traversal?.distance:traversal?.backwardDistance??traversal?.distance;
   p.groundRollDistance=jordanFlip&&strikeFlip===p.dir&&opponent
    ?Math.max(0,Math.min(travel,Math.abs(opponent.x-p.x)-84)) : travel??120;
   p.rollRequest=null;
   p.groundRollFacing=p.dir;
   p.groundRollArmed=false;
   p.buffer=null;
   p.jumpBuffer=0;
   p.travelDirection=0;
   p.travelDistance=0;
  }
  if (!p.rollTime) return false;
  const advance = elapsed => {
   const t=clamp((elapsed-duration/8)/(duration*.75),0,1);
   return (p.groundRollDistance??traversal?.distance??120)*t*t*(3-2*t);
  };
  const elapsed=duration-p.rollTime;
  p.x=clamp(p.x+p.rollDirection*(advance(elapsed+dt)-advance(elapsed)),100,1180);
  p.vx=0;
  p.crouch=!traversal;
  p.block=false;
  const forward=p.rollDirection===p.groundRollFacing;
  const phase=(elapsed+dt)/duration;
  p.acrobaticEvasion=traversal&&phase>.23&&phase<.72?traversal.evasion:null;
  p.moveText=traversal?(forward?traversal.forward:traversal.backward):(forward?'FORWARD ROLL':'BACKWARD ROLL');
  p.rollTime=Math.max(0,p.rollTime-dt);
  if (!p.rollTime) {
   p.crouch=false;
   p.groundRollFacing=null;
   p.acrobaticEvasion=null;
   if(jordanFlip){
    const slot=jordan.settleFlip(p,forward);
    if(slot!==null)beginAttack(p,slot,false);
   }
  }
  return true;
 }

function updateRoll(p,input,dt){
 if(iniciantes.has(p.id))return iniciantes.roll(p,input,dt,inJump(p));
 if(p.id===PRISMA_ID)return updatePrismaRoll(p,input,dt);
 if(p.id===CONSTANCA_ID||p.id===EYESLAND_ID)return false;
 if(p.id===IARA_ID||groundedAtlasFighters.has(p.id))return updateGroundedRoll(p,input,dt,true);
 if(p.id===CINZA_ID||p.id===BENDITA_ID||p.id===FEMUR_ID)return updateGroundedRoll(p,input,dt);
 // Celina's CPU inputs are .60 on Easy and .85 on Normal; human D-pad is 1.
 // Training guard dummies must stay planted, not roll away.
 const celinaCpu=p.id===CELINA_ID&&(arcadeAutoplay||(p===players[1]&&mode!==cinzaRewards.versus));
 const direction=celinaCpu&&mode==='training'?0:Math.abs(input?.x||0)>((p.id===COXA_ID||p.id===14||celinaCpu)?.35:.6)?Math.sign(input.x):0;
 if(p.stun>0||p.down>0||p.hp<=0){p.rollTime=0;p.tapWindow=0;}
 const ready=!inJump(p)&&p.attack===null&&p.stun<=0&&p.down<=0&&p.hp>0;
 // Celina and Coxa begin a complete grounded roll on held horizontal input.
 // Down + away and holding away against an incoming attack retain guard.
 if((p.id===CELINA_ID||p.id===COXA_ID||p.id===14)&&ready&&direction&&!(p.rollTime>0)&&!(input.y>.5)&&!(input.y<-.5)
    &&!(direction===-p.dir&&players.find(other=>other!==p)?.attack!=null)){
  p.rollTime=24;p.rollDirection=direction;p.buffer=null;p.jumpBuffer=0;
  if(p.id===COXA_ID){p.coxaRollFacing=p.dir;p.tapWindow=0;p.travelDirection=0;p.travelDistance=0;}
  if(p.id===14){p.mareRollFacing=p.dir;p.tapWindow=0;p.travelDirection=0;p.travelDistance=0;}
 }
 if(p.id!==CELINA_ID&&p.id!==COXA_ID&&p.id!==14&&ready&&!(input?.y>.5)&&direction&&direction!==p.previousDirection&&!(p.rollTime>0)){
  if(p.tapDirection===direction&&p.tapWindow>0){
   p.rollTime=24;p.rollDirection=direction;p.tapWindow=0;p.buffer=null;p.jumpBuffer=0;
  }else{p.tapDirection=direction;p.tapWindow=14;}
 }
 p.previousDirection=direction;p.tapWindow=Math.max(0,(p.tapWindow||0)-dt);
 if(!(p.rollTime>0))return false;
 if(p.id===1)dt=Math.min(p.rollTime,dt*juremaKit.speed);
 p.x=clamp(p.x+p.rollDirection*5*dt,100,1180);p.vx=0;p.crouch=true;p.block=false;
 p.moveText=(p.id===14?(p.mareRollFacing??p.dir):p.dir)===p.rollDirection?'FORWARD ROLL':'BACKWARD ROLL';
 p.rollTime=Math.max(0,p.rollTime-dt);
 if((p.id===CELINA_ID||p.id===COXA_ID||p.id===14)&&!p.rollTime)p.crouch=false;
 if(p.id===COXA_ID&&!p.rollTime)p.coxaRollFacing=null;
 if(p.id===14&&!p.rollTime)p.mareRollFacing=null;
 return true;
}
// Source-head scale in each eight-frame row, measured against the upright
// guard. Keep a single lens through each move so tucked limbs stay tucked.
const identityRowScale = {
  1: [1,.86,.92,.90,.90,.88,.89,.90],
  4: [1,.92,1,.90,.94,.86,.90,.94],
  6: [1,.87,.86,.84,.83,.84,.84,.82],
  8: [1,.93,.85,.90,.89,.85,.84,.90],
  9: [1,.98,.94,.94,.96,.94,.95,.96],
  14:[1,.97,.97,.95,.95,.97,.94,.97]
};
// The retreat sheet was painted at a different resolution for each fighter.
// Calibrate each triplet once; the contact point stays on the same floor.
const retreatModelScale = {1:.97,4:1.26,6:1.06,8:1.33,9:1.3,14:1.17};
// Authored sheets were painted at different scales. These fixed source ratios
// come from comparing each sheet’s head, torso and opaque silhouette to idle.
// Every frame on a given source shares its ratio, including horizontal poses.
const legacyModelScales={
 0:{base:0.96, transition:0.96, motion:0.92, reaction:0.99, highHit:0.96, turn:0.91, bencao:1.02, normal:0.94, special0:1, special1:0.95, defeat:1.22, retreat:1.19},
 3:{base:1.03, transition:1, motion:0.88, reaction:1.02, highHit:1.04, turn:0.91, bencao:0.88, normal:1.04, special0:1.01, special1:0.97, defeat:1.28, retreat:1.18},
 5:{base:1.02, transition:1.02, motion:0.94, reaction:0.98, highHit:0.94, turn:0.87, bencao:0.88, normal:1.12, special0:0.93, special1:1.02, defeat:1.2, retreat:1.19},
 10:{base:1.02, transition:1.01, motion:0.92, reaction:1, highHit:0.94, turn:0.83, bencao:0.89, normal:1.25, special0:1.07, special1:1.02, defeat:1.17, retreat:1.22},
 11:{base:1.07, transition:1.07, motion:0.92, reaction:1.04, highHit:1.01, turn:0.84, bencao:0.92, normal:0.92, special0:0.99, special1:0.97, defeat:1.23, retreat:1.28},
 13:{base:1.09, transition:1.1, motion:1, reaction:1.07, highHit:1.12, turn:0.92, bencao:1.03, normal:1.09, special0:0.93, special1:0.98, defeat:1.26, retreat:1.34},
};
function legacyModelScale(id,source){return legacyModelScales[id]?.[source]??1;}
const retreatArt=new Image();retreatArt.src='handspring-retreat.webp';
function drawHandspring(p){
 if(p.id===14){drawMare(p);return;}
 const age=32-p.rollTime;
 if(age<5||age>=27){drawFighterBody({...p,rollTime:0,crouch:true},fighterTraits[p.id]);return}
 const cell=age<12?0:age<21?1:2;
 const lift=age<12?24*Math.sin(Math.PI*(age-5)/7):age>=21?17*Math.sin(Math.PI*(age-21)/6):0;
 ctx.save();ctx.translate(p.x,590-lift);ctx.scale(p.dir,1);
 const scale=retreatModelScale[p.id]??legacyModelScale(p.id,'retreat');
 ctx.drawImage(retreatArt,cell*320,p.id*320,320,320,-160*scale,-306*scale,320*scale,320*scale);ctx.restore();
}
const groundRollArt=new Image();
groundRollArt.src='ground-rolls-ink.webp';
// The height calibration is measured once against each fighter’s standing sprite.
const groundRollTucks={"0": [0, 0.9189], "1": [1, 1.0041], "3": [2, 0.9486], "4": [3, 0.93], "5": [4, 0.8736], "6": [5, 0.8616], "8": [6, 0.8265], "9": [7, 0.8679], "10": [8, 0.8921], "11": [9, 0.8719], "13": [10, 0.8044], "14": [11, 0.9692]};
function drawGroundRoll(p){
 if(p.id===14){drawMare(p);return;}
 const age=24-p.rollTime;
 if(p.id===1&&redesignImages[1]===juremaHD){
  const frame=clamp(Math.floor(age/3),0,7);
  const [x,y,w,h,foot]=juremaFrames[64+(p.rollDirection===p.dir?frame:7-frame)];
  ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);
  ctx.drawImage(juremaHD,x,y,w,h,-foot,-h,w,h);ctx.restore();return;
 }
 if(age<4||age>20){drawFighterBody({...p,rollTime:0,crouch:true},fighterTraits[p.id]);return}
 const poseIndex=age<9?0:age<16?1:2;
 const step=p.rollDirection===p.dir?poseIndex:2-poseIndex;
 if(step===1 && groundRollTucks[p.id] && groundRollArt.naturalWidth){
  const [cell,standingScale]=groundRollTucks[p.id];
  const scale=standingScale/visualHeight(p.id);
  ctx.save();ctx.translate(p.x,590);ctx.scale(p.dir,1);
  ctx.drawImage(groundRollArt,cell%4*256,Math.floor(cell/4)*256,256,256,-128*scale,-250*scale,256*scale,256*scale);
  ctx.restore();return;
 }
 if(p.id===14){
  const index=[9,14,9][step];
  drawPacked(p,combatImages[14],index,305/(combatData[14].referenceHeight*identityRowScale[14][1]));return;
 }
 if(identityRowScale[p.id]){
  const poses=({1:[2,13,6],4:[33,34,38],6:[33,35,38],8:[33,35,38],9:[25,26,29]})[p.id];
  drawRedesignFrame(p,poses[step]);return;
 }
 // These poses already include the turn of the torso and the planted hand.
 if(redesignData[p.id]){
  drawRedesignFrame(p,24+[2,4,6][step]);return;
 }
 extraSprite(p,[4,5,7][step],p.x,590,true,1.48);
}
function strikeInReach(p,opp,m){
 if(p.id===EYESLAND_ID)return eyesland.connects(p,opp,m);
 if(p.id===IARA_ID)return iara.connects(p,opp,m);
 if(p.id===BENDITA_ID)return bendita.connects(p,opp,m);
 if(p.id===FEMUR_ID)return femur.connects(p,opp,m);
 if(groundedAtlasFighters.has(p.id))return groundedAtlasFighters.get(p.id).connects(p,opp,m);
 if(iniciantes.has(p.id))return iniciantes.contact(m)&&Math.abs(opp.x-p.x)<m.range;
 if(p.id===CONSTANCA_ID)return m.phaseFrame<7&&Math.abs(p.x-opp.x)<=m.range;
 if(p.id===CINZA_ID)return cinza.inReach(p,opp,m);
 let reach=m.range;
 let open=0,close=7;
 if(p.id===1){open=Math.ceil(m.frames*.4);close=Math.ceil(m.frames*.6);}
 if((p.id===CELINA_ID||p.id===14)&&m.art){open=m.contact*m.frames/m.art.length;close=(m.contact+1)*m.frames/m.art.length;}
 return m.phaseFrame>=open && m.phaseFrame<close && Math.abs(opp.x-p.x)<reach;
}
function holdingGuard(p,input){
 return !!input && p.y===0 && p.takeoff<=0 && !p.rollTime &&
  (input.y>.5 || input.guard===true ||
   (input.x*p.dir<-.35&&!(input.digitalX&&groundedAtlasFighters.has(p.id))&&!groundedAtlasFighters.get(p.id)?.traversal?.defaultMovement));
}
function blocksKick(defender,move){
 if(!defender.block)return false;
 if(!defender.crouch)return move.level!=='low';
 const phaseName=(move.name||'').split(' → ')[move.phase||0]||'';
 const sweep=move.key==='rasteira'||move.key==='lowsweep'||move.visual==='sweep'||
  /^(rasteira|varredura|sweep)\b/i.test(phaseName);
 return !sweep;
}

function prismaKickDamage(p,opponent,move){
 if(mode===endless?.mode)return move.damage;
 const human=!arcadeAutoplay&&(p===players[0]||mode===cinzaRewards.versus);
 const strength=1;
 return opponent.maxHp*move.damage*strength/100;
}

function updateFighter(p,opp,s,dt){
 const pace=p.garagePace??1;
 if(updateRoll(p,s,dt*pace))return;if(p.fallSoundAt&&tick>=p.fallSoundAt){playSample('fall',.8);p.fallSoundAt=0}p.flash=Math.max(0,p.flash-dt);p.invuln=Math.max(0,p.invuln-dt);p.x=clamp(p.x+p.pushV*dt,100,1180);p.pushV*=Math.pow(.84,dt);if(p.down>0){p.down=Math.max(0,p.down-dt);p.attack=null;p.stun=0;p.block=false;advanceAir(p,dt);p.moveText=p.down<14?'RECOVERY':'KNOCKDOWN';if(p.down===0)p.invuln=12;return}p.comboTimer-=dt;if(p.comboTimer<=0)p.combo=0;p.meter=Math.min(100,p.meter+.045*dt);if(p.buffer){p.buffer.ttl-=dt;if(p.buffer.ttl<=0)p.buffer=null}if(p.stun>0){p.stun-=dt;p.block=p.guardStun===true;p.attack=null;p.moveText=p.guardStun?'BLOCK':'HIT';advanceAir(p,dt);return}p.guardStun=false;p.dir=opp.x>=p.x?1:-1;let up=!!s&&s.y<-.6;if(up&&!p.jumpHeld)p.jumpBuffer=9;p.jumpHeld=up;if(p.jumpBuffer>0)p.jumpBuffer-=dt;p.walk=s?.x||0;let stepStart=p.x;p.stepOffset=0;p.landing=Math.max(0,p.landing-dt);if(p.takeoff>0){p.takeoff-=dt;if(p.takeoff<=0){p.vy=p.id===PRISMA_ID?17.4:14.8;p.y=1;p.crouch=false;p.block=false}}
if(p.attack!==null){let base=moveFor(p,p.attack);p.at+=dt*pace;let m=attackPhase(base,p.at);if(p.phase!==m.phase){p.phase=m.phase;p.hit=false;p.swingPlayed=false}let active=p.at>=m.start&&p.at<m.start+m.active;if(active&&!p.swingPlayed){p.swingPlayed=true;sfx(m.visual==='whip'?'whip-swing':'swing',m.rank)}
if(p.y>0&&s){p.vx+=(s.x*fighterTraits[p.id].speed*pace-p.vx)*.16;p.x+=p.vx*dt};if(p.y===0){if(p.at<m.start)p.x+=p.dir*(base.retreat||0)*dt;else if(active){
 const advance=p.id===EYESLAND_ID&&m.phaseFrame<m.contact&&p.dir*(opp.x-p.x)>85?m.entry:m.travel;
 p.x+=p.dir*advance*dt;
}}
if(active&&!p.hit&&strikeInReach(p,opp,m)&&Math.abs(opp.y-p.y)<110&&opp.down<=0&&opp.invuln<=0){p.hit=true;let avoids=opp.acrobaticEvasion===m.level||(opp.crouch&&m.level==='high');if(avoids){tone(220,.06,.03)}else{p.confirmed=true;if(p.id===PRISMA_ID)p.prismaImpact={pose:m.pose,at:p.at};let blocked=blocksKick(opp,m);if(blocked){opp.stun=7;opp.guardStun=true;opp.meter=Math.min(100,opp.meter+5);p.meter=Math.min(100,p.meter+3);opp.moveText='BLOCK';burst((p.x+opp.x)/2,opp.crouch?505:405,'#c9f9ff',9);sfx('block',m.rank);rumble(players.indexOf(opp),.14,60)}else{let dmg=p.id===EYESLAND_ID?m.damage:p.id===PRISMA_ID?prismaKickDamage(p,opp,m):groundedAtlasFighters.has(p.id)?opp.maxHp*m.damage/100:p.id===BENDITA_ID?opp.maxHp*m.damage/100:m.batDrain?opp.maxHp*m.batDrain:p.id===CINZA_ID?opp.maxHp*m.damage/100:p.id===14?opp.maxHp*.075:p.id===COXA_ID?coxaDamagePercent(opp.maxHp,m):p.id===CELINA_ID&&m.powerKick?opp.maxHp*.25:m.damage*Math.max(.55,1-p.combo*.1);let actualDamage=Math.min(opp.hp,dmg);opp.hp=Math.max(0,opp.hp-dmg);if(p.id===IARA_ID)p.iaraKickAt=tick;if(m.batDrain)p.hp=Math.min(p.maxHp,p.hp+actualDamage);if(p.id===CINZA_ID)cinza.onCleanHit(p,m);scoreContact(p,opp,actualDamage);opp.stun=m.hitStun??(m.rank===3?33:24);opp.guardStun=false;opp.flash=8;opp.attack=null;opp.buffer=null;p.combo++;p.comboTimer=80;p.meter=Math.min(100,p.meter+8);opp.meter=Math.min(100,opp.meter+6);opp.pushV=p.dir*m.push;opp.hitAt=tick;opp.reaction=m.level==='high'?4:1;opp.impactKind=m.level;if(opp.id===PRISMA_ID)opp.prismaHeavyHit=m.rank===3;if(m.knockdown||opp.hp<=0){opp.down=opp.hp<=0?999: m.rank===3?52:40;opp.comboTimer=0;opp.fallSoundAt=tick+8}if(iniciantes.has(opp.id))iniciantes.impact(opp,tick,particles);rumble(players.indexOf(opp),m.rank===3?.55:.3,90);shake=p.id===PRISMA_ID||opp.id===PRISMA_ID?0:m.rank===3?10:5;freeze=m.rank===3?4:2;burst(m.visual==='whip'?opp.x-p.dir*26:(p.x+opp.x)/2,m.level==='low'?530:m.level==='high'?590-270*fighterTraits[opp.id].height/174:410,m.rank===3?fighterTraits[p.id].accent:'#ffe999',m.rank===3?36:18);sfx(m.visual==='whip'?'whip-crack':p.id===EYESLAND_ID?'punch':'hit',m.rank);
 if(p.id===EYESLAND_ID&&base.power&&m.knockdown){
  eyeslandPowerImpact={x:clamp((p.x+opp.x)/2,90,W-90),y:590-270*fighterTraits[opp.id].height/174-opp.y,
   direction:p.dir,slot:p.attack,tick};
 }
 const rival=groundedAtlasFighters.get(opp.id);if(rival){opp.rollTime=0;opp.groundRollFacing=null;opp.acrobaticEvasion=null;rival.spitBlood?.(opp,particles);}if(opp.hp<=0)vocal(opp.id,'defeat')}}}
let cancel=p.id!==EYESLAND_ID&&!iniciantes.has(p.id)&&p.id!==IARA_ID&&!groundedAtlasFighters.has(p.id)&&p.id!==BENDITA_ID&&p.id!==FEMUR_ID&&p.id!==PRISMA_ID&&p.id!==CONSTANCA_ID&&p.id!==CINZA_ID&&p.id!==14&&p.id!==COXA_ID&&p.id!==CELINA_ID&&p.id!==HEATHER_ID&&(p.confirmed||p.at>=m.start+m.active+2)&&p.at>=m.start+Math.max(2,m.active*.3)&&p.buffer&&(moveFor(p,p.buffer.n).rank>m.rank||(p.combo<3&&p.buffer.n!==p.attack&&moveFor(p,p.buffer.n).rank===m.rank));
if(cancel||p.at>=m.start+m.active+m.end){p.attack=null;if(p.buffer){let queued=p.buffer;p.buffer=null;beginAttack(p,queued.n,queued.crouched)}}
}else{p.crouch=p.y<=0&&s?.y>.5;p.block=holdingGuard(p,s);if(p.crouch)p.vx=0;if(!p.crouch&&s){const digitalRoll=(p.id===IARA_ID||groundedAtlasFighters.has(p.id)||iniciantes.has(p.id))&&p.y===0&&s.digitalX;const flipMovement=p.y===0&&groundedAtlasFighters.get(p.id)?.traversal?.defaultMovement;const steer=digitalRoll||flipMovement||(p.id===PRISMA_ID&&p.y===0&&s.digitalX===-p.dir)?0:s.x;let target=steer*(p.block&&opp.attack!==null?2.7:fighterTraits[p.id].speed)*pace;if((p.id===COXA_ID||p.id===14||p.id===CELINA_ID||p.id===FEMUR_ID||p.id===CINZA_ID)&&p.y===0){target=0;p.vx=0;}p.vx+=(target-p.vx)*(p.y>0?.16:.62);if((!steer&&!inJump(p))||Math.abs(p.vx)<.03)p.vx=0;p.x+=p.vx*dt}if(p.jumpBuffer>0&&p.y<=0&&p.takeoff<=0){p.buffer=null;p.takeoff=3;p.jumpBuffer=0;p.crouch=false;p.block=false}p.moveText=p.crouch?(p.block?'LOW GUARD':'ESQUIVA'):p.block?'GUARD':'GINGA';if(p.buffer){let queued=p.buffer;p.buffer=null;beginAttack(p,queued.n,queued.crouched)}}
advanceAir(p,dt);p.x=clamp(p.x,100,1180);
{
 const stride=p.id===EYESLAND_ID||iniciantes.has(p.id)?s?.x&&p.x-stepStart:p.vx;
 const moving=p.y===0&&p.attack===null&&!p.crouch&&Math.abs(stride)>.25;
 const direction=moving?Math.sign(stride):0;
 if(!direction||direction!==p.travelDirection)p.travelDistance=0;
 if(direction)p.travelDistance=(p.travelDistance||0)+Math.abs(p.x-stepStart);
 p.travelDirection=direction;
 if(direction&&(p.id===IARA_ID||groundedAtlasFighters.has(p.id)||p.id===BENDITA_ID||iniciantes.has(p.id)))p.moveText='STEP';
 if(direction&&p.id===EYESLAND_ID)p.moveText=direction===p.dir?'WALK FORWARD':'WALK BACKWARD';
 if(direction&&p.id===PRISMA_ID)p.moveText=direction===p.dir?'FORWARD FLIGHT':'BACKWARD FLIGHT';
}
// Distance-driven phase; never translate a whole sprite with a resetting sawtooth.
if(p.y===0&&p.attack===null&&!p.crouch){const travel=(p.x-stepStart)*p.dir;if(Math.abs(travel)>.03)p.ginga+=travel;}
}
function eliteRivalCpu(p,opp,dt,traversal){
 const spacing=Math.abs(p.x-opp.x);
 const normal=difficulty==='normal';
 p.aiWait-=dt;
 p.acrobaticWait=Math.max(0,(p.acrobaticWait||0)-dt);
 if(p.attack!==null||p.rollTime>0||p.stun>0||p.down>0)return {x:0,y:0};
 if(p.id===AMELIA_ID&&p.aiWait<=0&&p.meter>=amelia.whipCost&&spacing>200&&spacing<=amelia.move(p,4).range-10){
  p.aiWait=normal?52:80;
  requestAttack(p,4,false);
  return {x:0,y:0};
 }
 const needsEvasion=normal&&spacing<210&&opp.attack!==null&&moveFor(opp,opp.attack).level===traversal.evasion;
 const canClose=spacing>265&&spacing<390&&p.aiWait<=0;
 if(p.acrobaticWait<=0&&(needsEvasion||canClose)){
  const direction=p.dir*(needsEvasion?-1:1);
  p.acrobaticWait=normal?70:104;
  p.aiWait=normal?22:35;
  return {x:direction,y:0,digitalX:direction};
 }
 if(p.aiWait<=0&&spacing<205){
  const crouching=opp.crouch||normal&&Math.random()<.35;
  const slots=p.meter>=25?6:p.id===AMELIA_ID?5:4;
  p.aiWait=normal?25+Math.random()*20:45+Math.random()*26;
  const slot=Math.floor(Math.random()*slots);
  requestAttack(p,slots===5&&slot===4?5:slot,crouching);
 }
 return {x:spacing>165?p.dir*(normal?.85:.65):0,y:0};
}
function ai(p,opp,dt){
 if(p.id===EYESLAND_ID&&mode!=='training')return eyesland.cpu(p,opp,dt,difficulty==='normal',requestAttack);
 if(p.id===JORDAN_ID&&mode!=='training')return jordan.cpu(p,opp,dt,difficulty==='normal');
 if(p.id===garageSurvival.id)return garageSurvival.cpu(p,opp,dt,difficulty==='normal',requestAttack);
 if(p.id===endless?.id)return endless.cpu(p,opp,dt,difficulty==='normal',requestAttack);
 const traversal=groundedAtlasFighters.get(p.id)?.traversal;
 if(traversal&&mode!=='training')return eliteRivalCpu(p,opp,dt,traversal);
 if(mode!=='training'&&iniciantes.has(p.id))return iniciantes.cpu(p,opp,dt,difficulty==='normal',moveFor,requestAttack);if(mode==='training'){if(trainingDummy===1)return{x:-p.dir,y:0};if(trainingDummy===2)return{x:-p.dir,y:1};return{x:0,y:0}}p.aiWait-=dt;let dist=Math.abs(p.x-opp.x),normal=difficulty==='normal';let s={x:dist>155?p.dir*(normal?.85:.6):0,y:0};if(opp.attack!==null&&dist<250&&normal&&p.aiWait<20){s.x=-p.dir;s.y=moveFor(opp,opp.attack).level==='low'?1:0}if(p.aiWait<=0){p.aiWait=normal?24+Math.random()*26:55+Math.random()*65;if(dist<255&&Math.random()<(normal?.9:.65)){let n=p.id===14?Math.floor(Math.random()*8):p.id===CELINA_ID?Math.floor(Math.random()*(p.meter>=50?8:6)):Math.floor(Math.random()*(p.meter>=50?6:4));requestAttack(p,n,(p.id===CELINA_ID&&n<6&&Math.random()<.3)||(p.id===COXA_ID&&n===1&&Math.random()<.35)||(p.id===PRISMA_ID&&n<4&&Math.random()<.25))}else if(dist<160)s.x=-p.dir}return s}
function finishRound(){
 if(mode===endless?.mode){
  const won=endless.resolve(...players);
  matchOver=true;roundIntro=false;
  announcement=won?'SURVIVAL TOKEN EARNED':'SURVIVAL COMPLETE';
  announceTime=endWait=won?72:100;
  players.forEach(p=>{p.attack=null});
  return;
 }
 const health=players.map(p=>p.hp/p.maxHp);
 const win=Math.abs(health[0]-health[1])<1e-9?-1:health[0]>health[1]?0:1;
 if(win>=0){
  const loser=players[1-win];
  if(iniciantes.has(loser.id)&&loser.hp>0)iniciantes.defeatOnTime(loser,tick);
  wins[win]++;scoreRound(win);
 }
 matchOver=win>=0&&wins[win]>=winsNeeded();matchWinner=win;roundIntro=false;
 if(matchOver){
  recordNamedBout();cinzaRewards.win();
 }
 announcement=win<0?'DRAW · REPLAY ROUND':matchOver?(mode==='solo'&&win===0&&arcadeIndex===arcadeOrder.length-1?'RODA CHAMPION!':roster[players[win].id][0].toUpperCase()+' WINS!'):(players.some(p=>p.hp<=0)?'K.O.':'TIME UP');
 announceTime=180;endWait=180;
}
function update(dt,states){
 if(scene==='story'){storyTime-=dt;if(storyTime<=0)advanceStory();return;}
 if(scene!=='fight')return;
 for(const [index,player] of players.entries()){
  const playerInput=!arcadeAutoplay&&endWait<=0&&(index===0||mode===cinzaRewards.versus)?states[index]:null;
  if(groundedAtlasFighters.has(player.id))captureAcrobaticInput(player,playerInput,dt);
  if(iniciantes.has(player.id)){
   iniciantes.updateReaction(player,tick,particles);
   iniciantes.captureRollInput(player,playerInput,dt);
  }
 }
 const survival=activeSurvival();
 if(roundIntro){
  if(round===1&&mode!=='training'&&!survival)rodaAnnouncer.tick();
  announceTime=Math.max(0,announceTime-dt);
  if(survival)announcement='WAVE '+survival.wave+' · CHALLENGER '+survival.challenger+'/'+survival.waveSize;
  else if(mode!=='training'){const elapsed=introDuration-announceTime;announcement=round===1&&elapsed<80?'ENTER THE RODA':round===1&&elapsed<210?profiles[chosen[0]].name+' vs. '+profiles[chosen[1]].name:roundLabel();}
  if(announceTime<=0)roundIntro=false;
  return;
 }
 if(endWait>0){
  freeze=0;
  for(const p of players){advanceAir(p,dt);p.x=clamp(p.x+p.pushV*dt,100,1180);p.pushV*=Math.pow(.84,dt);p.flash=Math.max(0,p.flash-dt);p.attack=null;}
  endWait-=dt;
  if(endWait<=0){if(matchOver)finishBoutPresentation();else{round=wins[0]+wins[1]+1;startRound(false);}}
  return;
 }
 if(freeze>0){freeze=Math.max(0,freeze-dt);return;}
 if(mode==='training'){
  players.forEach(p=>p.meter=100);
  if(states[0]?.edge[8]){trainingDummy=(trainingDummy+1)%3;record(['DUMMY: STAND','DUMMY: GUARD','DUMMY: LOW GUARD'][trainingDummy]);}
  const trainingShortcuts=![14,CELINA_ID].includes(players[0].id)||states[0]?.b?.[8];
  if(!iniciantes.has(players[0].id)&&trainingShortcuts&&states[0]?.edge[6]){wins=[0,0];round=1;startRound();record('TRAINING RESET');return;}
  if(!iniciantes.has(players[0].id)&&trainingShortcuts&&!trainingArenaLocked()&&states[0]?.edge[7]){stageChoice=(activeStage+1)%stageNames.length;activeStage=stageChoice;setStageMusic(activeStage);record(stageNames[activeStage]);}
 }
 if(mode!==cinzaRewards.versus)states=arcadeAutoplay?[ai(players[0],players[1],dt),ai(players[1],players[0],dt)]:[states[0],ai(players[1],players[0],dt)];
 states=states.map((input,i)=>iniciantes.has(players[i].id)&&
  (input?.b?.[14]||input?.b?.[15]||input?.edge?.[14]||input?.edge?.[15])
   ?{...input,x:input.stickX||0}:input);
 for(let i=0;i<2;i++){
  const p=players[i],st=states[i];p.dir=players[1-i].x>=p.x?1:-1;
  if(st&&p.attack===null&&p.stun<=0&&p.down<=0){p.crouch=p.y===0&&st.y>.5;p.block=holdingGuard(p,st);}
 }
 for(let i=0;i<2;i++){
  const p=players[i],st=states[i];
  if(st?.edge&&st.y>=-.5&&(i===0||mode===cinzaRewards.versus)&&!arcadeAutoplay)for(let n=0;n<characterMoves[p.id].length;n++)if(st.edge[n])requestAttack(p,n,st.y>.5);
  if(st&&p.attack===null&&p.stun<=0&&p.down<=0){p.crouch=p.y<=0&&st.y>.5;p.block=holdingGuard(p,st);}
 }
 if(!survival){timer=Math.max(0,timer-dt/60);if(timer<1e-8)timer=0;}
 for(let i=0;i<2;i++){
  const player=players[i],opponent=players[1-i];
  // Extra updates keep contact windows intact if an endless run reaches very high speed.
  const steps=Math.max(1,Math.ceil((player.garagePace??1)*dt/2));
  for(let step=0;step<steps&&(steps===1||opponent.hp>0);step++)updateFighter(player,opponent,states[i],dt/steps);
 }
 const gap=players[1].x-players[0].x;
 if(Math.abs(gap)<80){const sign=gap>=0?1:-1,center=clamp((players[0].x+players[1].x)/2,140,1140);players[0].x=center-40*sign;players[1].x=center+40*sign;}
 if(survival===garageSurvival){
  const [player,opponent]=players;
  if(player.hp<=0){matchOver=true;endWait=55;return;}
  if(opponent.hp<=0){
   garageSurvival.defeat(player,opponent);
   const edge=player.x<=W/2?1180:100;
   players[1]=fighter(garageSurvival.id,edge,edge>player.x?-1:1);
   garageSurvival.setupOpponent(players[1]);
   $('#sessionlabel').textContent='GARAGE SURVIVAL · WAVE '+garageSurvival.wave;
  }
  return;
 }
 if(players.some(p=>p.hp<=0)||timer===0)finishRound();
}
function burst(x,y,color,n){for(let i=0;i<n;i++)particles.push({x,y,vx:(Math.random()-.5)*18,vy:(Math.random()-.5)*15,life:20+Math.random()*10,color})}
function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
function text(s,x,y,size=20,color='#fff',align='left',font='Barlow Condensed'){ctx.fillStyle=color;ctx.textAlign=align;ctx.font=`800 ${size}px "${font}", Impact, sans-serif`;ctx.fillText(s,x,y)}
function poly(points,fill){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=fill;ctx.fill()}
const stage=document.createElement('canvas');stage.width=W;stage.height=H;const sx=stage.getContext('2d');
function buildStage(){let old=ctx;let g=sx.createLinearGradient(0,0,0,660);g.addColorStop(0,'#304940');g.addColorStop(.5,'#c3a765');g.addColorStop(1,'#b57442');sx.fillStyle=g;sx.fillRect(0,0,W,H);sx.fillStyle='#f9d891';sx.beginPath();sx.arc(900,155,90,0,Math.PI*2);sx.fill();
const buildings=[[0,155,190,300,'#8c6850'],[180,90,210,355,'#bdad77'],[393,120,168,325,'#a86543'],[565,55,220,390,'#a9a56b'],[792,130,210,320,'#809279'],[1010,80,270,370,'#c8a075']];
for(let [x,y,w,h,col] of buildings){sx.fillStyle=col;sx.fillRect(x,y,w,h);sx.fillStyle='#4b4c35';sx.fillRect(x-5,y-8,w+10,12);sx.fillStyle='#d0bc85';sx.fillRect(x,y+15,w,8);sx.fillRect(x,y+h-60,w,7);for(let row=0;row<2;row++)for(let j=0;j<3;j++){let xx=x+20+j*(w-30)/3,yy=y+43+row*100;sx.fillStyle='#34463b';sx.fillRect(xx,yy,30,58);sx.beginPath();sx.arc(xx+15,yy,15,Math.PI,0);sx.fill();sx.fillStyle='#a7a16f';sx.fillRect(xx+13,yy,3,58);sx.fillStyle='#d8c68b';sx.fillRect(xx-3,yy+58,36,5)}sx.fillStyle='#31473a';sx.fillRect(x+w/2-22,y+h-80,44,80)}
sx.fillStyle='#253e32';sx.fillRect(0,412,W,60);sx.fillStyle='#64704b';sx.fillRect(0,451,W,14);sx.fillStyle='#a87a4a';sx.fillRect(0,465,W,195);sx.strokeStyle='#5d573a';sx.lineWidth=2;for(let i=-10;i<20;i++){sx.beginPath();sx.moveTo(640+i*55,465);sx.lineTo(640+i*150,660);sx.stroke()}for(let y=480;y<660;y+=30){sx.beginPath();sx.moveTo(0,y);sx.lineTo(W,y);sx.stroke()}sx.strokeStyle='#e8c987';sx.lineWidth=4;sx.beginPath();sx.ellipse(640,535,520,70,0,0,Math.PI*2);sx.stroke();sx.lineWidth=1;sx.beginPath();sx.ellipse(640,535,490,58,0,0,Math.PI*2);sx.stroke();
sx.strokeStyle='#2a3e32';sx.lineWidth=4;sx.beginPath();sx.moveTo(0,70);sx.quadraticCurveTo(640,220,1280,60);sx.stroke();for(let i=0;i<28;i++){let x=i*49,y=70+100*Math.sin(x/W*Math.PI);sx.fillStyle=['#d2b75c','#963f2b','#d3c795','#466851'][i%4];sx.beginPath();sx.moveTo(x,y);sx.lineTo(x+30,y+3);sx.lineTo(x+15,y+31);sx.closePath();sx.fill()}let vign=sx.createRadialGradient(640,320,200,640,320,750);vign.addColorStop(0,'#0000');vign.addColorStop(1,'#10251c99');sx.fillStyle=vign;sx.fillRect(0,0,W,H)}
function sprite(c,id,pose,x,y,scale=1,dir=1,alpha=1){if(id===14){drawLeanMestre(c,'base',pose,x,y,dir,alpha);return}let im=id===14?bossImage:atlases[Math.floor(id/5)];if(!im.complete||!im.naturalWidth)return;
 let key=id===14?'mestre-mare-clean.webp':'fighters-'+(Math.floor(id/5)+1)+'.webp',index=id===14?pose:(id%5)*8+pose,r=spriteBounds[key][index],factor=(id===14?410/im.height:1024/im.height)*scale*legacyModelScale(id,'base');
 c.save();c.globalAlpha=alpha;c.translate(x,y);c.scale(dir,1);c.drawImage(im,...r,-r[2]*factor/2,-r[3]*factor,r[2]*factor,r[3]*factor);c.restore();}

const reactionImages=[1,2,3].map(n=>{let i=new Image();i.src=`reactions-${n}.webp`+(n===3?"?v=3.4.2":"");return i});
const transitionImages=[1,2,3].map(n=>{let i=new Image();i.src=`transitions-${n}.webp`+(n===3?"?v=3.4.2":"");return i});
const normalSequenceImages=['normal-sequences-v22.webp?v=3.5','normal-sequences-v23-2.webp','normal-sequences-v23-3.webp'].map(src=>{const im=new Image();im.src=src;return im});
const specialImages=Array.from({length:6},(_,n)=>{let i=new Image();i.src='special-'+(Math.floor(n/2)+1)+'-'+(n%2)+'.webp';return i});
const leanMestreImages=Object.fromEntries(['base','extra','ginga','cycles'].map(k=>[k,mareAtlas]));
const bencaoImages=[1,2,3,4,5].map(n=>{let i=new Image();i.src='bencao-'+n+'.webp'+(n===4?'?v=3.5':n===1||n===5?'?v=3.4.2':'');return i});
const turnImages=[1,2,3].map(n=>{let i=new Image();i.src='turn-cycle-'+n+'.webp'+(n===3?'?v=3.5':'');return i});
const highHitImage=new Image();highHitImage.src='high-hit.webp?v=3.4.2';
const bossExtra=mareAtlas;
const reactionRects=[[[9, 7, 233, 283], [299, 40, 180, 250], [515, 178, 320, 115], [876, 66, 213, 223]], [[10, 299, 246, 273], [299, 322, 192, 248], [491, 460, 346, 115], [878, 346, 223, 226]], [[10, 579, 240, 263], [298, 606, 162, 235], [516, 730, 320, 115], [874, 624, 224, 219]], [[11, 850, 241, 282], [300, 878, 172, 247], [509, 1010, 328, 118], [874, 896, 227, 229]], [[9, 1132, 246, 266], [299, 1147, 175, 251], [514, 1279, 323, 121], [874, 1172, 227, 228]], [[11, 18, 253, 262], [334, 57, 157, 223], [515, 163, 328, 118], [880, 87, 220, 194]], [[29, 289, 237, 275], [323, 321, 157, 243], [517, 448, 326, 118], [880, 349, 220, 217]], [[9, 572, 256, 278], [325, 609, 179, 241], [504, 725, 340, 126], [878, 644, 223, 207]], [[28, 859, 240, 270], [319, 900, 159, 229], [511, 1010, 333, 119], [877, 918, 224, 212]], [[14, 1139, 255, 258], [327, 1171, 177, 226], [504, 1272, 340, 124], [876, 1196, 225, 201]], [[59, 5, 212, 240], [431, 30, 136, 216], [689, 146, 317, 103], [1103, 66, 197, 182]], [[45, 249, 234, 235], [422, 286, 147, 197], [707, 249, 303, 236], [1094, 310, 209, 175]], [[57, 485, 224, 232], [417, 518, 144, 198], [704, 485, 307, 236], [1093, 536, 210, 184]], [[42, 722, 242, 226], [417, 752, 144, 196], [704, 721, 303, 230], [1093, 774, 209, 176]], [[59, 952, 217, 193], [429, 971, 132, 174], [680, 1050, 322, 95], [1096, 990, 200, 155]]];
function extraSprite(p,frame,x,y,isTransition=false,scale=1.4){if(p.id===14){drawLeanMestre(ctx,'extra',isTransition?4+frame:frame,x,y,p.dir);return}let im=p.id===14?bossExtra:(isTransition?transitionImages:reactionImages)[Math.floor(p.id/5)];if(!im.complete||!im.naturalWidth){sprite(ctx,p.id,p.down?4:1,x,y,scale,p.dir);return}if(!isTransition&&p.id!==14){let r=reactionRects[p.id][frame],factor=legacyModelScale(p.id,'reaction')*205*scale/reactionRects[p.id][0][3];ctx.save();ctx.translate(x,y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,-r[2]*factor/2,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();return}let key=p.id===14?'mestre-extra.webp':'transitions-'+(Math.floor(p.id/5)+1)+'.webp';let index=p.id===14?(isTransition?4+frame:frame):(p.id%5)*8+frame;
 let r=spriteBounds[key][index],factor=legacyModelScale(p.id,'transition')*205*scale/(im.height/(p.id===14?3:5));ctx.save();ctx.translate(x,y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,-r[2]*factor/2,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore()}

function drawLeanMestre(c,kind,frame,x,y,dir=1,opacity=1){drawMareAt(c,mareLegacyPose(kind,frame),x,y,dir,opacity);}
function drawMotion(p,f,x=p.x,y=590-p.y,opacity=1){if(p.id===14){drawLeanMestre(ctx,'cycles',16+f,x,y,p.dir,opacity);return}let im=motionImages[Math.floor(p.id/5)];if(!im.complete||!im.naturalWidth)return;let r=motionRects[p.id][f],reference=motionRects[p.id][4][3],factor=legacyModelScale(p.id,'motion')*305/reference;// Tucked legs shorten the silhouette; do not raise the entire body again.
let lift=0;ctx.save();ctx.globalAlpha*=opacity;ctx.translate(x,y-lift);ctx.scale(p.dir,1);ctx.drawImage(im,...r,-r[2]*factor/2,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore()}
function drawExclusiveSpecial(p,base,m,wind,recover){
 const data=specialData[p.id][base.exclusiveSlot],im=specialImages[data.sheet];if(!im.complete||!im.naturalWidth)return;
 let frame=wind?Math.min(base.phases[0].contactPose-1,Math.floor(p.at/base.start*base.phases[0].contactPose)):recover?6+Math.min(1,Math.floor((p.at-base.start-base.active)/base.end*2)):m.contactPose;
 if(!wind&&!recover&&m.phaseFrame>7&&m.phase<base.phases.length-1)frame=4;
 const r=data.rects[frame],factor=legacyModelScale(p.id,'special'+base.exclusiveSlot)*305/Math.max(data.rects[0][3],data.rects[7][3]);ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,(r[0]-data.anchors[frame])*factor,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();
}
function drawBencao(p,frame,x=p.x,y=590-p.y){
 if(p.id===14){drawLeanMestre(ctx,'cycles',frame,x,y,p.dir);return}
 const data=bencaoData[p.id],im=bencaoImages[data.sheet];if(!im.complete||!im.naturalWidth)return;
 frame=clamp(frame,0,7);const r=data.rects[frame],factor=legacyModelScale(p.id,'bencao')*305/Math.max(...data.rects.map(r=>r[3]));
 ctx.save();ctx.translate(x,y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,(r[0]-data.anchors[frame])*factor,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();
}
function drawTurnCycle(p,frame,x=p.x,y=590-p.y){if(p.id===14){drawLeanMestre(ctx,'cycles',8+frame,x,y,p.dir);return}let im=turnImages[Math.floor(p.id/5)];if(!im.complete||!im.naturalWidth)return;
 frame=clamp(frame,0,7);let r=turnRects[p.id][frame],factor=legacyModelScale(p.id,'turn')*305/turnRects[p.id][0][3];ctx.save();ctx.translate(x,y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,(r[0]-turnAnchors[p.id][frame])*factor,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();}
function drawHighHit(p){if(p.id===14){drawLeanMestre(ctx,'extra',0,p.x,590-p.y,p.dir);return}let age=tick-p.hitAt;
 if(age>17&&p.down<=0&&p.hp>0){extraSprite(p,0,p.x,590-p.y,true,1.48);return}
 if(!highHitImage.complete||!highHitImage.naturalWidth){extraSprite(p,0,p.x,590-p.y);return}
 let r=highHitRects[p.id],factor=legacyModelScale(p.id,'highHit')*300/r[3];ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);ctx.drawImage(highHitImage,...r,-r[2]*factor/2,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();
}
function drawFighter(p){
 if(p.id===IARA_ID){iara.draw(ctx,p,tick,attackPhase);return;}
 if(p.alternateOutfit&&!iniciantes.has(p.id)){
  rodaAlternateOutfits.draw(ctx,p.id,()=>drawFighterPose(p));
  return;
 }
 drawFighterPose(p);
}
function drawFighterPose(p){
 if(p.id===EYESLAND_ID){eyesland.draw(ctx,p,tick,attackPhase);return;}
 if(p.id===garageSurvival.id){garageSurvival.draw(ctx,p,tick);return;}
 if(p.id===endless?.id){endless.draw(ctx,p,tick);return;}
 if(p.id===BENDITA_ID){bendita.draw(ctx,p,tick,attackPhase);return;}
 if(p.id===FEMUR_ID){femur.draw(ctx,p,tick,attackPhase);return;}
 if(groundedAtlasFighters.has(p.id)){groundedAtlasFighters.get(p.id).draw(ctx,p,tick,attackPhase);return;}
 if(iniciantes.has(p.id)||p.id===PRISMA_ID){
  if(p.id===PRISMA_ID)prisma.draw(ctx,p,tick,attackPhase);
  else iniciantes.draw(ctx,p,tick,moveFor,attackPhase,rodaAlternateOutfits.fullAtlas(p.id,p.alternateOutfit));
  if(p.combo>=2&&p.comboTimer>0){
   text(p.combo+' HIT',p.x,205,34,'#ffdb6e','center');
   text('COMBINATION',p.x,225,12,'#eee6c8','center');
  }
  return;
 }
 if(p.id===CINZA_ID){cinzaArt.draw(p);return;}
 if(p.id===CONSTANCA_ID){constanca.draw(p);return;}
 if(p.id===14){drawMareFighter(p);return;}
 ctx.fillStyle='#10190f66';ctx.beginPath();ctx.ellipse(p.x,592,Math.max(18,82*(1-p.y/420))*fighterTraits[p.id].build,Math.max(5,14-p.y*.025),0,0,Math.PI*2);ctx.fill();
 const t=fighterTraits[p.id],h=visualHeight(p.id);ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(h,h);ctx.translate(-p.x,-(590-p.y));
 if(p.id!==COXA_ID&&p.id!==CELINA_ID){
  ctx.imageSmoothingEnabled=true;
  ctx.imageSmoothingQuality='high';
 }
 const moving=p.travelDirection && p.attack===null && p.hp>0 && p.down<=0 && p.stun<=0 && !p.crouch && !inJump(p) && !p.landing;
 const roll=p.rollTime>0?p:moving?{...p,rollTime:24-(p.travelDistance/5)%24,rollDirection:p.travelDirection}:null;
 if(p.id===COXA_ID)drawCoxa(p);
 else if(p.id===CELINA_ID)drawCelina(p);
 else if(p.id===HEATHER_ID)drawHeather(roll||p);
 else if(roll)drawGroundRoll(roll);
 else drawFighterBody(p,t);
 ctx.restore();
 if(p.combo>=2&&p.comboTimer>0){text(p.combo+' HIT',p.x,205,34,'#ffdb6e','center');text('COMBINATION',p.x,225,12,'#eee6c8','center')}
}
function drawFighterBody(p,t){if(p.id===14){drawMare(p);return;}let ground=590-p.y;if(combatData[p.id]){drawCompleteFighter(p);return;}
 if(identityRowScale[p.id]){drawRedesignedFighter(p);return}
 if(p.hp<=0){drawDefeat(p);return}
 if(p.down<=0&&p.stun<=0&&p.attack===null&&p.y===0&&!p.crouch&&p.takeoff<=0&&p.landing<=0){drawGinga(p);return}
 if(redesignData[p.id]){drawRedesignedFighter(p);return}
 if(p.hp<=0||p.down>0){let age=tick-p.hitAt;if(p.reaction===4&&age<10){drawHighHit(p);return}extraSprite(p,p.hp<=0?(age<8?0:2):age<8?0:p.down<14?3:2,p.x,ground);return}
 if(p.stun>0&&!p.guardStun){if(p.reaction===4)drawHighHit(p);else extraSprite(p,p.reaction,p.x,ground);return}
 if(p.attack!==null){drawAttack(p,t);return}
 if(p.takeoff>0||p.landing>0){drawMotion(p,0);return}
 if(p.y>0){drawMotion(p,p.vy>4?2:p.vy>-5?1:2);return}
 if(Math.abs(p.vx)>.25&&!p.crouch){drawGinga(p);return}
 if(p.block){if(p.crouch)sprite(ctx,p.id,4,p.x,ground,1.48,p.dir);else drawGinga(p);text(p.crouch?'LOW GUARD':'GUARD',p.x,ground-(p.crouch?145:330),12,'#bdfaff','center');if(p.guardStun){ctx.strokeStyle='#bdfaff';ctx.lineWidth=4;ctx.beginPath();ctx.arc(p.x+p.dir*45,ground-(p.crouch?100:195),50,-1.3,1.3);ctx.stroke()}return}
 if(p.crouch){sprite(ctx,p.id,4,p.x,ground,1.48,p.dir);return}
 drawGinga(p);
}

function sequenceFrame(p,base,contact=4){
 if(p.at<base.start)return Math.min(contact-1,Math.floor(p.at/base.start*contact));
 if(p.at>=base.start+base.active)return 6+Math.min(1,Math.floor((p.at-base.start-base.active)/base.end*2));
 return p.at-base.start<Math.min(7,base.active*.6)?contact:Math.min(5,contact+1);
}
function drawTechniqueSequence(p,base,m){
 if(p.y>0)return false;
 // Choose an authored sequence only when its actual technique matches this normal.
 const slot=exclusiveSpecials[p.id].findIndex(d=>d[1].length===1&&d[1][0]===m.key);
 if(slot<0)return false;
 const contact=exclusiveSpecials[p.id][slot][2][0];
 drawSpecialFrame(p,slot,sequenceFrame(p,base,contact));return true;
}
function drawSpecialFrame(p,slot,frame){
 const data=specialData[p.id][slot],im=specialImages[data.sheet];if(!im.complete||!im.naturalWidth)return;
 const r=data.rects[frame],factor=legacyModelScale(p.id,'special'+slot)*305/Math.max(data.rects[0][3],data.rects[7][3]);
 ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,(r[0]-data.anchors[frame])*factor,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();
}

function drawAttack(p,t){
 if(p.id===14){drawMare(p);return;}
 if(redesignData[p.id]){drawRedesignedAttack(p);return}
 let base=moveFor(p,p.attack),m=attackPhase(base,p.at),wind=p.at<base.start,recover=p.at>=base.start+base.active;
 if(base.exclusiveSlot!==undefined&&!base.crouching){drawExclusiveSpecial(p,base,m,wind,recover);return}
 if(base.crouching){
 const lowSlot=exclusiveSpecials[p.id].findIndex(d=>d[1].length===1&&d[1][0]==='rasteira');
 if(lowSlot>=0){drawSpecialFrame(p,lowSlot,sequenceFrame(p,base,exclusiveSpecials[p.id][lowSlot][2][0]));return}
 if(wind){extraSprite(p,p.at<base.start*.5?4:5,p.x,590,true,1.48);return}
 if(recover){if(p.at<base.start+base.active+base.end*.5)extraSprite(p,5,p.x,590,true,1.48);else sprite(ctx,p.id,4,p.x,590,1.48,p.dir);return}
 sprite(ctx,p.id,5,p.x,590,1.48,p.dir);return
 }
 // Dedicated new normal art, using the same renderer in matches and review.
 if(!isProtagonist(p.id)&&p.y===0&&p.attack===(p.id===4?0:2)){
  const data=normalSequencesV23[p.id],im=normalSequenceImages[Math.floor(p.id/5)];
  if(im.complete&&im.naturalWidth){const frame=sequenceFrame(p,base,4),r=data.rects[frame],factor=legacyModelScale(p.id,'normal')*305/data.rects[0][3];
   ctx.save();ctx.translate(p.x,590);ctx.scale(p.dir,1);ctx.drawImage(im,...r,(r[0]-data.anchors[frame])*factor,-r[3]*factor,r[2]*factor,r[3]*factor);ctx.restore();return}
 }
 if(!isProtagonist(p.id)&&drawTechniqueSequence(p,base,m))return;
 let phaseProgress=clamp(m.phaseFrame/m.frames,0,1),extension=Math.sin(Math.PI*clamp(phaseProgress/.65,0,1)),x=p.x,y=590-p.y;
 if(m.visual==='push'&&p.y===0){let pose=wind?Math.min(3,Math.floor(p.at/base.start*4)):recover?6+Math.min(1,Math.floor((p.at-base.start-base.active)/base.end*2)):phaseProgress<.64?4:5;drawBencao(p,pose,x,y);return}
 if(m.visual==='turn'){let pose=wind?Math.min(3,Math.floor(p.at/base.start*4)):recover?6+Math.min(1,Math.floor((p.at-base.start-base.active)/base.end*2)):phaseProgress<.55?4:5;drawTurnCycle(p,pose,x,y);return}
 const low=['sweep','back','wheel'].includes(m.visual);
 if(wind){
  const phase=Math.min(2,Math.floor(p.at/base.start*3));
  if(phase===0){drawGinga(p);return}
  extraSprite(p,low?(phase===1?4:5):(phase===1?2:3),x,y,true,1.48);return;
 }
 if(recover){
  const age=(p.at-base.start-base.active)/base.end;
  if(age>.65){drawGinga(p);return}
  extraSprite(p,low?(age<.3?6:5):(age<.3?3:2),x,y,true,1.48);return;
 }
 ctx.save();
 if(p.y>0){drawMotion(p,m.visual==='side'?3:m.visual==='hook'?4:5,x,y)}
 else if(m.visual==='sweep'){sprite(ctx,p.id,phaseProgress<.7?5:4,x,y,1.48,p.dir)}
 else if(m.visual==='crescent'){sprite(ctx,p.id,phaseProgress<.25?2:phaseProgress<.75?3:2,x,y,1.48,p.dir)}
 else if(m.visual==='back'){if(phaseProgress<.2)extraSprite(p,6,x,y,true,1.48);else if(phaseProgress<.75)sprite(ctx,p.id,7,x,y,1.48,p.dir);else extraSprite(p,5,x,y,true,1.48)}
 else if(m.visual==='side'){if(phaseProgress<.2)sprite(ctx,p.id,2,x,y,1.48,p.dir);else if(phaseProgress<.72)drawMotion(p,3,x,y);else extraSprite(p,3,x,y,true,1.48)}
 else if(m.visual==='hook'){if(phaseProgress<.72)drawMotion(p,4,x,y);else sprite(ctx,p.id,2,x,y,1.48,p.dir)}
 else if(m.visual==='wheel'){extraSprite(p,phaseProgress<.2?5:phaseProgress<.7?6:7,x,y,true,1.48)}
 else drawBencao(p,sequenceFrame(p,base),x,y);

 ctx.strokeStyle=t.accent+'88';ctx.lineWidth=m.rank===1?2:4;ctx.beginPath();
 if(m.visual==='sweep')ctx.ellipse(x+p.dir*55,540,100,12,0,0,Math.PI);
 else if(m.visual==='side'||m.visual==='push'){ctx.moveTo(x,y-160);ctx.lineTo(x+p.dir*100,y-165)}
 else ctx.arc(x,y-180,m.visual==='wheel'?115:85,p.dir>0?-.8:2,p.dir>0?.7:3.7);
 ctx.stroke();ctx.restore();
}

function hud(){const survival=activeSurvival();if(mode==='solo'||mode==='coxa'||mode===CPU_VERSUS){text('SCORE '+arcadeScore.total.toLocaleString(),640,26,20,'#ffdb6e','center');if(scoreToast&&tick<scoreToast.until)text(scoreToast.text,640,174,20,'#ffdb6e','center');}players.forEach((p,i)=>{let x=i?770:65;let right=i===1;text(roster[p.id][0].toUpperCase(),right?1215:65,46,30,'#fff0cc',right?'right':'left');text(mode===cinzaRewards.versus?'PLAYER '+(i+1):i===0?(arcadeAutoplay?'CPU · WATCH THE STORY MODE':'YOU'):mode==='training'?'TRAINING DUMMY':`CPU · ${difficulty.toUpperCase()}`,right?1215:65,65,12,'#d3d6b5',right?'right':'left');rect(x,78,445,27,'#141f18');rect(x+3,81,439,21,'#6c392c');let w=439*p.hp/p.maxHp;rect(right?x+442-w:x+3,81,w,21,p.hp>30?'#e7c45d':'#e15d3b');for(let j=0;j<winsNeeded();j++){ctx.fillStyle=j<wins[i]?'#f6d76e':'#72715a';ctx.beginPath();ctx.arc(right?1204-j*21:76+j*21,121,5,0,7);ctx.fill()}if(!iniciantes.has(p.id)&&p.id!==PRISMA_ID&&p.id!==14&&p.id!==CINZA_ID&&!isProtagonist(p.id)){rect(x,601,445,12,'#15231c');rect(right?x+445-p.meter*4.45:x,601,p.meter*4.45,12,i?'#72bbc0':'#f1c457');text('AXÉ '+Math.floor(p.meter)+' / 100',right?1215:65,637,13,'#e5d8b0',right?'right':'left');}text(p.moveText,right?1215:65,581,16,'#fff1ca',right?'right':'left')});text(survival?'∞':String(Math.ceil(timer)),640,100,70,'#fff0c7','center');text(survival===garageSurvival?'WAVE '+garageSurvival.wave+' · '+(garageSurvival.challenger-1)+' / '+garageSurvival.waveSize:mode===endless?.mode?'WAVE '+endless.wave+' · '+endless.tokens+' PROTESTERS DEFEATED':mode==='coxa'?'STAGE '+coxaRun.stage+'/20 · ROUND '+round:roundLimit===1?formatLabel():`ROUND ${round} · BEST OF 5`,640,124,survival?16:12,'#e4dcb5','center');if(survival===garageSurvival)text('SPEED ×'+players[0].garagePace.toFixed(2)+' · '+garageSurvival.defeated+' DEFEATED',640,146,14,'#fff0c7','center');if(mode===endless?.mode)text('RUN STRENGTH +'+endless.tokens*10+'% · BANKED +'+endless.banked*10+'%',640,146,14,'#fff0c7','center');text(stageNames[activeStage]+(arenas[activeStage]?.owner===NATHAN_ID?'':' · BRASIL'),640,650,13,'#fff5dd','center');if(mode==='training'){rect(28,156,260,players[0].id===EYESLAND_ID?282:iniciantes.has(players[0].id)?269:217,'#15251ce8');text('MOVEMENT LAB',43,181,20,'#f3cf68');const trainee=players[0];const selected=switchableMovesets.get(trainee.id);
(trainee.id===EYESLAND_ID?eyesland.movesForCard:selected?selected.movesFor(trainee.moveset,trainee.crouch):characterMoves[trainee.id]).forEach((m,i)=>{const y=208+i*(trainee.id===EYESLAND_ID?17:players[0].id===14||iniciantes.has(players[0].id)?20:25);if(iniciantes.has(players[0].id)||groundedAtlasFighters.has(players[0].id)){ctx.save();ctx.font='800 14px Barlow Condensed';ctx.textAlign='left';ctx.fillStyle='#efe9d1';ctx.fillText(m.button+'  '+m.name,43,y,230);ctx.restore();}else{text(m.button+'  '+(m.signature||m.name),43,y,trainee.id===EYESLAND_ID?14:15,'#efe9d1');}});text(iniciantes.has(players[0].id)?'DOWN + ANY ATTACK: THREE LOW HITS':players[0].id===AMELIA_ID?'LB · WHIP · 3 HITS / 11% · 25 AXÉ':players[0].id===EYESLAND_ID?'LB / RB: KNOCKOUT CHAINS':players[0].id===CINZA_ID?'A / LB / RB: THREE CLEAN HITS RESTORE 4%':players[0].id===COXA_ID?'DOWN + B ONLY: TWO-LEG LOW KICK':'DOWN + A/B/X/Y: LOW KICKS',43,380,12,'#ffe08a');text('VIEW: DUMMY '+['STAND','GUARD','LOW GUARD'][trainingDummy],43,395,14,'#ffe08a');text(iniciantes.has(players[0].id)?'D-PAD ← →: ROLL · LT / RT: ATTACK':players[0].id===AMELIA_ID?'D-PAD ← / →: CARTWHEEL':players[0].id===EYESLAND_ID?'D-PAD ← / →: WALK':players[0].id===JORDAN_ID?'D-PAD TOWARD / AWAY: FRONT / BACK TUCK':groundedAtlasFighters.has(players[0].id)?'D-PAD ← / →: ACROBATICS':(players[0].id===FEMUR_ID||players[0].id===IARA_ID)?'D-PAD LEFT / RIGHT: ROLL':players[0].id===14?'HOLD VIEW + LT: RESET · RT: ARENA':(trainingArenaLocked()?'LT: RESET':'LT: RESET · RT: NEXT ARENA'),43,415,14,'#ffe08a');text((selected?selected.movesetNames[trainee.moveset||0]:fighterPlans[trainee.id]).toUpperCase(),640,160,16,'#ffe08a','center');if(players[0].attack!==null)text(moveFor(players[0],players[0].attack).name,640,188,17,'#fff1cc','center');inputs.forEach((h,i)=>text(h.text,1240,180+i*25,15,i===0?'#ffdc76':'#f1ead3','right'))}}
function render(dt){endless?.syncCrowd(mode===endless.mode&&scene==='fight'&&!document.hidden&&sound);if(scene==='foundation'){drawFoundation();return;}watchExit.hidden=!['fight','pause','story'].includes(scene)||!arcadeAutoplay;ctx.save();if(shake>0&&scene==='fight'){ctx.translate((Math.random()-.5)*shake,(Math.random()-.5)*shake);shake=Math.max(0,shake-dt)}drawArena();if(activeStage===iniciantesStage)iniciantes.shadeArena(ctx,W,H);drawRoda();if(players.length&&['fight','pause'].includes(scene)){if(mode===garageSurvival.mode)garageSurvival.drawFalling(ctx,scene==='fight'?dt:0,tick);players.forEach(drawFighter);particles=particles.filter(p=>p.life>0);for(let p of particles){if(scene==='fight'){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.gravity??0)*dt;p.life-=dt}ctx.globalAlpha=clamp(p.life/25,0,1);rect(p.x,p.y,p.size??5,p.size??5,p.color);ctx.globalAlpha=1}if(eyeslandPowerImpact)eyesland.drawPowerImpact(ctx,eyeslandPowerImpact,tick-eyeslandPowerImpact.tick);hud();if(announceTime>0){drawAnnouncement()}if(mode===endless?.mode)endless.drawToken(ctx,...players,endWait)}ctx.restore()}
let eyeslandPowerImpact=null;
let uiTick=0;let accumulator=0;function frame(now){if(typeof animationReview==='function'){animationReview(now);requestAnimationFrame(frame);return}let elapsed=Math.min(100,Math.max(0,now-last||16.6667));last=now;accumulator+=elapsed;while(accumulator>=16.6667){uiTick++;let states=pollPads();if(scene!=='pause'&&freeze<=0)tick++;update(1,states);accumulator-=16.6667}render(1);requestAnimationFrame(frame)}
window.addEventListener('blur',()=>{if((scene==='fight'||scene==='story'))togglePause('Game paused while the window is inactive.')});document.addEventListener('visibilitychange',()=>{if(document.hidden&&(scene==='fight'||scene==='story'))togglePause('Game paused while the page is hidden.')});
const motionImages=[1,2,3].map(n=>{let im=new Image();im.src='motion-'+n+'.webp'+(n===3?'?v=3.4.2':'');return im});
const gingaImages=[1,2,3,4].map(n=>{let im=new Image();im.src='ginga-'+n+'.webp';return im});
// Let the browser decode the large roster atlases on demand. Forcing every
// decoded bitmap to reside in memory at boot can exhaust the image cache.
async function loadFighterImage(image) {
 function loadedImage(){
  if(image.complete)return Promise.resolve(image.naturalWidth>0);
  return new Promise(resolve=>{
   function done(){image.removeEventListener('load',done);image.removeEventListener('error',done);resolve(image.naturalWidth>0);}
   image.addEventListener('load',done);image.addEventListener('error',done);
  });
 }
 if(await loadedImage())return;
 image.src=image.src;
 if(!(await loadedImage()))throw new Error('Fighter image unavailable: '+image.src);
}
installRecordUI();
const coxaSelectArt=new Image();
coxaSelectArt.src='../roda-coxa-update/assets/coxa-select-salvador.webp';
const coxaResidence='Salvador, Bahia, Brasil';
const coxaArtworkReady=Promise.race([Promise.all([coxaCombat,coxaMask,coxaCard,coxaFace].map(loadFighterImage)).then(()=>{prepareCoxaColors();return true;}),new Promise((_,reject)=>setTimeout(()=>reject(Error('Coxa artwork timeout')),15000))]).catch(error=>{console.error('Coxa artwork unavailable; preserving original roster',error);return false;});
Promise.all([...mareAtlasImages,celinaImage,celinaMovement,celinaCard,heatherArt,heatherWhiteArt,groundRollArt,retreatArt,...Object.values(gingaImagesV26),...Object.values(defeatImages),...Object.values(redesignImages),...normalSequenceImages,...specialImages,...Object.values(leanMestreImages),...bencaoImages,...turnImages,highHitImage,...motionImages,...atlases,bossImage,...reactionImages,...transitionImages,bossExtra,...arenaImages,musicianImage].map(loadFighterImage)).then(async()=>{if(!(await constanca.ready.catch(()=>false))){delete roster[CONSTANCA_ID];playableIds.splice(playableIds.indexOf(CONSTANCA_ID),1);}if(!(await coxaArtworkReady)){delete roster[COXA_ID];const i=playableIds.indexOf(COXA_ID);if(i>=0)playableIds.splice(i,1);const m=playModes.indexOf('coxa');if(m>=0)playModes.splice(m,1);document.querySelector('[data-mode="coxa"]')?.remove();if(mode==='coxa')setMode(playModes[0]);}else{playModes.push('coxa');installCoxaUI();coxaMenuSync();}if(!(await cinzaArt.ready)){delete roster[CINZA_ID];playableIds.splice(playableIds.indexOf(CINZA_ID),1);playModes.splice(playModes.indexOf("cinza"),1);document.querySelector('[data-mode="cinza"]')?.remove();const watchMode=playModes.indexOf('watcharcade');if(watchMode>=0)playModes.splice(watchMode,1);document.querySelector('[data-mode="watcharcade"]')?.remove();if(campaignTwo)setMode('training');}try{
 await iniciantes.ready;
 playableIds.push(...iniciantes.ids);
 }catch(error){
  console.error('New fighter artwork unavailable:',error);
  for(const id of iniciantes.ids)delete roster[id];
 }
 try{
  await prisma.ready;
  playableIds.splice(playableIds.indexOf(CINZA_ID),0,PRISMA_ID);
 }catch(error){
  console.error('Prisma artwork unavailable:',error);
  delete roster[PRISMA_ID];
 }
 if(await nathan.ready){
  nathan.install({roster,profiles,fighterTraits,fighterPlans,characterMoves});
  playableIds.push(NATHAN_ID);
  homeStages.set(NATHAN_ID,arenas.length);
  arenas.push(nathan.arena);
  stageNames.push(nathan.arena.name);
  portraitImages[NATHAN_ID]=nathan.portrait;
 }
 if(await jordan.ready){
  jordan.install({roster,profiles,fighterTraits,fighterPlans,characterMoves});
  playableIds.push(JORDAN_ID);
  groundedAtlasFighters.set(JORDAN_ID,jordan);
  portraitImages[JORDAN_ID]=jordan.portrait;
  const toledo=homeStageFor(NATHAN_ID);
  homeStages.set(JORDAN_ID,toledo);
  if(playableIds.includes(NATHAN_ID))arenas[toledo].owners=[NATHAN_ID,JORDAN_ID];
 }
 if(await eyesland.ready){
  const heather=fighterTraits[HEATHER_ID];
  const guardHeight=HEATHER_GUARD_PIXELS*visualHeight(HEATHER_ID)*heather.build;
  eyesland.install({roster,profiles,fighterTraits,fighterPlans,characterMoves},heather.height,guardHeight);
  playableIds.push(EYESLAND_ID);
  homeStages.set(EYESLAND_ID,arenas.length);
  arenas.push(eyesland.arena);
  stageNames.push(eyesland.arena.name);
  portraitImages[EYESLAND_ID]=eyesland.portrait;
 }
 if(await adewale.ready){
  adewale.install({roster,profiles,fighterTraits,fighterPlans,characterMoves});
  playableIds.push(ADEWALE_ID);
  homeStages.set(ADEWALE_ID,arenas.length);
  arenas.push(adewale.arena);
  stageNames.push(adewale.arena.name);
  portraitImages[ADEWALE_ID]=adewale.portrait;
 }
 if(await bendita?.ready){
  bendita.install({roster,profiles,fighterTraits,fighterPlans,characterMoves});
  playableIds.push(BENDITA_ID);
  portraitImages[BENDITA_ID]=bendita.portrait;
 }
 if(await amelia.ready){
  amelia.install({roster,profiles,fighterTraits,fighterPlans,characterMoves});
  groundedAtlasFighters.set(AMELIA_ID,amelia);
  playableIds.push(AMELIA_ID);
  portraitImages[AMELIA_ID]=amelia.portrait;
  homeStages.set(AMELIA_ID,arenas.length);
  arenas.push(amelia.arena);
  stageNames.push(amelia.arena.name);
 }
 if(await femur?.ready){
  femur.install({roster,profiles,fighterTraits,fighterPlans,characterMoves});
  playableIds.push(FEMUR_ID);
  portraitImages[FEMUR_ID]=femur.card;
  homeStages.set(FEMUR_ID,arenas.length);
  arenas.push(femur.arena);
  stageNames.push(femur.arena.name);
 }
 sistersReady=await sisters.ready;
 if(sistersReady){
  sisters.install({roster,profiles,fighterTraits,fighterPlans,characterMoves,groundedAtlasFighters,portraitImages});
  const cafe=arenas.length;
  for(const id of sisters.ids)homeStages.set(id,cafe);
  arenas.push(sisters.arena);
  stageNames.push(sisters.arena.name);
 }
 if(await endless?.ready&&roster[PRISMA_ID]){
  endless.install({roster,profiles,fighterTraits,characterMoves,arenas,stageNames});
  playModes.splice(playModes.indexOf('training'),0,endless.mode);
  document.querySelector('[data-mode="prisma-endless"]').hidden=false;
 }
 const garageIndex=arenas.length;
 arenas.push(luaIaraStory.garageArena);
 stageNames.push(luaIaraStory.garageArena.name);
 if(await garageSurvival.ready){
  garageSurvival.install({roster,profiles,fighterTraits,characterMoves},garageIndex);
  playModes.splice(playModes.indexOf('training'),0,garageSurvival.mode);
  document.querySelector('[data-mode="garage-survival"]').hidden=false;
 }
 if(!(await iara.ready)){
  delete roster[IARA_ID];
  playableIds.splice(playableIds.indexOf(IARA_ID),1);
 }
 rodaInkArenas.apply(arenas);
 Object.freeze(playableIds);
 const count=playableIds.length;
 const versionLabel=$('.intro .eyebrow');
 if(versionLabel)versionLabel.textContent='RODA / '+count+' FIGHTERS · 99-SECOND ROUNDS';
 const titleCount=$('.titlecounts');
 if(titleCount)titleCount.textContent=count+' PLAYABLE FIGHTERS / ONE ROUND OR BEST OF FIVE / 99 SECONDS';
 await Promise.all([rodaAlternateOutfits.ready,rodaInkPortraits.ready]);
 loaded=true;roster.forEach((f,i)=>{if(i===endless?.id||i===garageSurvival.id)return;let b=document.createElement('button');b.className='fightercard';b.dataset.fighterId=i;b.setAttribute('aria-label',f[0]);let c=document.createElement('canvas');c.width=300;c.height=200;b.append(c);facePortrait(c,i);let span=document.createElement('span');span.textContent=f[0].toUpperCase();if(i===COXA_ID){
   b.classList.add('coxa-select-card');
   b.setAttribute('aria-description',coxaResidence);
   c.setAttribute('aria-hidden','true');
   const location=document.createElement('small');
   location.textContent=coxaResidence;
   span.append(location);
  }b.append(span);b.onclick=()=>{pick=i;updatePick()};$('#roster').append(b)});rosterBuilt=true;updatePick()}).catch(error=>{console.error('RODA artwork or selection:',error);$('#padhelp').textContent='Could not prepare the roster: '+error.message;});
buildStage();requestAnimationFrame(frame);

const campaignStageArt = new Map();
function arenaArt(file) {
 if (!campaignStageArt.has(file)) {
  const image=new Image();
  image.src=file;
  campaignStageArt.set(file,image);
 }
 return campaignStageArt.get(file);
}
function drawArena(){
 const arena=arenas[activeStage]??arenas[DEFAULT_STAGE];
 const image=arenaArt(arena.file);
 if (!image.naturalWidth) {
  ctx.clearRect(0,0,W,H);
  return;
 }
 if (arena.tile===undefined) {
  ctx.drawImage(image,0,0,W,H);
  arena.drawOverlay?.(ctx);
  return;
 }
 // These paintings are packed two across and three down on the original stage sheets.
 const width=image.naturalWidth/2, height=image.naturalHeight/3;
 ctx.drawImage(image,(arena.tile%2)*width,Math.floor(arena.tile/2)*height,width,height,0,0,W,H);
}
function drawRoda(){
 if(arenas[activeStage]?.paintedRoda)return;
 ctx.save();ctx.strokeStyle='#f6e7b666';ctx.lineWidth=2;
 ctx.beginPath();ctx.ellipse(640,590,535,44,0,0,Math.PI*2);ctx.stroke();ctx.restore();
}
function sfx(kind,rank=1){if(!sound)return;if(kind==='whip-swing'){playSample('ameliaWhipSwing',.55);return;}if(kind==='whip-crack'){playSample('ameliaWhipCrack',rank===3?.89:.74,rank===3?.90:1.06);return;}if(kind==='hit'){playSample('strike',.76);return}initAudio();if(!audioCtx||audioCtx.state!=='running')return;if(kind==='punch'){playSample('eyeslandPunch',rank>=3?.89:.73,rank>=3?1:1.12);return;}let now=audioCtx.currentTime;let length=kind==='swing'?.12:kind==='block'?.08:kind==='start'?.28:.09+rank*.015;let buf=audioCtx.createBuffer(1,Math.ceil(audioCtx.sampleRate*length),audioCtx.sampleRate),data=buf.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,kind==='swing'?1.2:3);let source=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();source.buffer=buf;filter.type=kind==='swing'?'bandpass':'lowpass';filter.frequency.setValueAtTime(kind==='swing'?1600:kind==='block'?3200:700,now);filter.frequency.exponentialRampToValueAtTime(kind==='swing'?450:160,now+length);gain.gain.setValueAtTime(kind==='swing'?.12:kind==='block'?.16:.22+rank*.035,now);source.connect(filter);filter.connect(gain);gain.connect(audioCtx.destination);source.start();if(kind==='block')tone(510,.06,.04,'triangle');if(kind==='start'){tone(330,.2,.08,'triangle');setTimeout(()=>tone(495,.2,.08,'triangle'),130)}}
function rumble(index,strength,duration){let pad=lastPads[index];try{pad?.vibrationActuator?.playEffect('dual-rumble',{duration,strongMagnitude:strength,weakMagnitude:strength*.65}).catch(()=>{})}catch(e){}}
const soundtrackIds=['2VoCoHryE7g','sQSICgGzuVs','2R1-OPTX-Wk','OmkNq-_ZQts','hKwV4HWMk-c','9YR9mEPgwH0','Wqeka4KSOMQ','rXGKBaal_ZI','XHYNCG1mDSQ','lwyGR9Lh7zU'];
let soundtrackStarted=false,musicFrame=null,musicEnabled=true,ytPlayer=null;
function attachMusicApi(){if(!musicFrame||ytPlayer||!window.YT?.Player)return;ytPlayer=new window.YT.Player(musicFrame,{events:{onReady:e=>{e.target.setVolume(35);if(musicEnabled)e.target.playVideo()},onStateChange:e=>{if(e.data===1)$('#musicstatus').textContent='RODA soundtrack playing · tracks 1–10 only';},onAutoplayBlocked:()=>{$('#musicstatus').textContent='Browser paused autoplay. Click Play in the music player below to start the soundtrack.'}}})}
window.onYouTubeIframeAPIReady=attachMusicApi;
function musicCommand(func,args=[]){if(musicFrame?.contentWindow)musicFrame.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),'https://www.youtube.com')}
function startMusic(){if(!musicEnabled)return;if(soundtrackStarted){musicCommand('playVideo');return}let f=document.createElement('iframe');f.title='RODA soundtrack — tracks 1–10 only';f.src='https://www.youtube.com/embed/'+soundtrackIds[0]+'?playlist='+soundtrackIds.join(',')+'&loop=1&rel=0&autoplay=1&enablejsapi=1&playsinline=1&origin='+encodeURIComponent(location.origin);f.allow='autoplay; encrypted-media; picture-in-picture';f.allowFullscreen=true;musicFrame=f;f.id='roda-music-video';f.onload=()=>{musicCommand('setVolume',[35]);if(typeof localMusic!=='undefined'&&localMusic)localMusic.volume=.32;musicCommand('playVideo')};$('#musicplayer').append(f);soundtrackStarted=true;if(window.YT?.Player)attachMusicApi();else{let api=document.createElement('script');api.src='https://www.youtube.com/iframe_api';document.head.append(api)}$('#musicstart').textContent='PLAY / RESUME MUSIC';$('#musicstatus').textContent='If music is silent, press Play in the player below. YouTube requires internet.';}
function enableGameAudio(){sound=true;$('#sound').textContent='SOUND ON';initAudio();rodaAnnouncer.prepare();if(scene!=='bendita-film')setStageMusic(['title','menu'].includes(scene)?-1:activeStage);$('#enableaudio').textContent='AUDIO ENABLED · PRESS START';}
$('#enableaudio').onclick=enableGameAudio;
$('#musicstart').onclick=()=>{musicEnabled=true;initAudio();startMusic()};
$('#musicmute').onclick=()=>{musicEnabled=!musicEnabled;musicCommand(musicEnabled?'playVideo':'pauseVideo');$('#musicmute').textContent=musicEnabled?'PAUSE MUSIC':'RESUME MUSIC'};
$('#titlesetup').onclick=openSetup;
$('#nextarena').onclick=()=>{if(trainingArenaLocked())return;stageChoice=(stageChoice+1)%stageNames.length;activeStage=stageChoice;updatePick()};
window.addEventListener('pointerdown',()=>{if(sound)initAudio()},{once:true});
show('title');
const portraitImages=["dandara", "jurema", "celina", , "lua", "iara", "nala",  , "jaci", , "ayana", , , , "mestre-mare", , "heather"].map(slug=>{if(slug==='celina')return celinaCard;let im=new Image();const base=slug.replace('-v24','');im.src=["jaci", "jurema", "lua", "nala", "mestre-mare", "nestor", "zinga"].includes(base)?'portraits/'+base+'-card-v25.jpg':'portraits/'+slug+'.webp';return im});
portraitImages[CONSTANCA_ID]=constanca.portrait;
portraitImages[PRISMA_ID]=prisma.portrait;
portraitImages[CINZA_ID]=new Image();
portraitImages[CINZA_ID].src=cinza.asset('dona-cinza-card.jpg');
portraitImages[1]=new Image();
portraitImages[1].src='portraits/jurema-card-v25.jpg';
portraitImages[COXA_ID]=coxaCard;
for(const id of iniciantes.ids)portraitImages[id]=iniciantes.portrait(id);
// A held rear-foot ginga base while idle; feet never move with the breath.
function drawGinga(p){
 if(p.id===14){drawMare(p);return;}
 const d=gingaV26[p.id],im=gingaImagesV26[p.id];if(!d||!im?.complete||!im.naturalWidth)return;
 // Hold the reference guard when stationary. A stable canvas origin replaces per-frame foot centering.
 const count=d.rects.length,cycle=count*22,phase=((p.ginga%cycle)+cycle)%cycle;
 const frame=Math.abs(p.vx)>.25?Math.floor(phase/22):0;
 const r=d.rects[frame],f=(redesignData[p.id]?305*redesignData[p.id].rects[0][3]/redesignData[p.id].referenceHeight:285)/gingaStanceHeights[p.id];
 ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);ctx.drawImage(im,...r,-160*f,-300*f,320*f,320*f);ctx.restore();
}

function advanceAfterBout(){
 renderNamedRecords();
 if(mode==='solo'&&!campaignTwo&&chosen[1]===HEATHER_ID){openHeatherComic(true);return;}
 autoContinue();
}
function restartWatchArcade(){
 setMode('watcharcade');
 makeArcade();wins=[0,0];round=1;setRounds();startRound();openStory();
}
function autoContinue(){
 if(mode===cinzaRewards.versus){cinzaRewards.nextVersus();return;}
 if(mode==='coxa'){continueCoxaRun();return;}
 let advanced=false;
 if(mode==='solo'){
  if(arcadeIndex<arcadeOrder.length-1){arcadeIndex++;chosen[1]=arcadeOrder[arcadeIndex];advanced=true;}
  else{if(arcadeAutoplay)openComicEnding();else openArcadeScore();return;}
 }
 wins=[0,0];round=1;setRounds();startRound();if(advanced)openStory();
}

function vocal(id,kind='hit'){if(!sound)return;initAudio();if(!audioCtx||audioCtx.state==='suspended')return;let t=audioCtx.currentTime,len=kind==='defeat'?.45:kind==='win'?.28:.16,base=profiles[id].pitch;let osc=audioCtx.createOscillator(),amp=audioCtx.createGain();osc.type='sawtooth';osc.frequency.setValueAtTime(base*(kind==='win'?1.15:1),t);osc.frequency.exponentialRampToValueAtTime(base*(kind==='defeat'?.55:.8),t+len);amp.gain.setValueAtTime(.001,t);amp.gain.exponentialRampToValueAtTime(.075,t+.025);amp.gain.exponentialRampToValueAtTime(.001,t+len);for(let frequency of [kind==='hit'?650:500,1100,2400]){let f=audioCtx.createBiquadFilter();f.type='bandpass';f.frequency.value=frequency;f.Q.value=5;osc.connect(f);f.connect(amp)}amp.connect(audioCtx.destination);osc.start(t);osc.stop(t+len)}

let samplesLoading=false,sampleBuffers={};
function loadSamples(){if(samplesLoading||!audioCtx||typeof sampleSources==='undefined')return;samplesLoading=true;for(let [name,b64] of Object.entries(sampleSources)){let data=Uint8Array.from(atob(b64),c=>c.charCodeAt(0));audioCtx.decodeAudioData(data.buffer).then(buf=>sampleBuffers[name]=buf).catch(()=>{})}}
function playSample(name,volume=1,rate=1){if(!sound)return null;initAudio();let buf=sampleBuffers[name];if(!buf||!audioCtx)return null;let source=audioCtx.createBufferSource(),gain=audioCtx.createGain();source.buffer=buf;source.playbackRate.value=rate;gain.gain.value=volume;source.connect(gain);gain.connect(audioCtx.destination);source.start();return source}

function drawAnnouncement(){const elapsed=roundIntro?introDuration-announceTime:180-announceTime;const phase=roundIntro&&round===1?(elapsed<80?elapsed:elapsed<180?elapsed-80:elapsed-180):elapsed;const entrance=Math.min(1,phase/12),pulse=1+Math.sin(phase*.14)*.015;ctx.save();ctx.translate(640+(1-entrance)*180,330);ctx.scale((.85+entrance*.15)*pulse,(.85+entrance*.15)*pulse);ctx.globalAlpha=Math.min(1,entrance+.25);ctx.fillStyle='#10251eea';ctx.fillRect(-620,-75,1240,140);ctx.fillStyle='#a63529';ctx.fillRect(-600,-75,1200*entrance,8);ctx.fillStyle='#f6cc61';ctx.fillRect(600-1200*entrance,57,1200*entrance,5);ctx.shadowColor='#e58d31';ctx.shadowBlur=18;const size=announcement.length>32?32:announcement.length>20?42:64;text(announcement.toUpperCase(),0,9,size,'#ffe29b','center');ctx.shadowBlur=0;if(roundIntro)text(mode===endless?.mode?'DEFEAT THE CHALLENGER TO GAIN STRENGTH':(winsNeeded()===1?'ONE ROUND':'FIRST TO THREE')+' · 99 SECONDS',0,42,14,'#fff3d1','center');ctx.restore();}

const heatherWhiteCard=new Image();
heatherWhiteCard.src='portraits/heather-white-ink.webp';
// Each source card has different framing. Coordinates refer to a 152 × 208 thumbnail.
const selectFaceBounds={"2":[76,37,39],"0": [75, 40, 41], "1": [76, 38, 41], "3": [76, 35, 44], "4": [76, 40, 40], "5": [76, 38, 42], "6": [73, 39, 40], "7": [81, 73, 46], "8": [73, 36, 42], "9": [83, 49, 43], "10": [76, 32, 41], "11": [76, 31, 41], "13": [73, 32, 42], "14": [75, 32, 42], "15": [75, 68, 128], "16": [79, 50, 45]};
function coxaUsesDefaultPortrait(id){return id!==COXA_ID||!coxaSelected;}
function facePortrait(c,id){
 if(id===EYESLAND_ID){eyesland.face(c);return;}
 if(id===FEMUR_ID&&femur.face(c))return;
 const outfit=rodaAlternateOutfits.selected(id)&&rodaAlternateOutfits.portrait(id,true);
 if(outfit&&rodaInkPortraits.drawFace(c,outfit,.54,id===4?.37:.255,.66))return;
 if(id===HEATHER_ID&&heatherWhiteSelected&&rodaInkPortraits.drawFace(c,heatherWhiteCard,.51,.26,.63))return;
 if(!rodaAlternateOutfits.selected(id)&&coxaUsesDefaultPortrait(id)&&
   !(id===HEATHER_ID&&heatherWhiteSelected)&&rodaInkPortraits.face(c,id))return;
 if(id===BENDITA_ID){bendita.face(c);return;}
 if(id===FEMUR_ID){femur.face(c);return;}
 if(groundedAtlasFighters.has(id)){groundedAtlasFighters.get(id).face(c);return;}
 if(rodaAlternateOutfits.face(c,id))return;
 if(id===PRISMA_ID){prisma.face(c);return;}
 if(iniciantes.has(id)){iniciantes.face(c,id);return;}
 if(id===CINZA_ID){cinzaArt.face(c);return;}
 if(id===CONSTANCA_ID){constanca.face(c);return;}
 if(false){
  const g=c.getContext('2d');g.fillStyle='#282c64';g.fillRect(0,0,c.width,c.height);
  g.drawImage(coxaHiggins,65,40,230,154,0,0,c.width,c.height);return;
 }
 if(id===COXA_ID){
  if(!coxaSelectArt.complete)coxaSelectArt.addEventListener('load',()=>facePortrait(c,id),{once:true});
  const art=coxaSelectArt.naturalWidth?coxaSelectArt:coxaFace;
  rodaInkPortraits.drawFace(c,art,.56,art===coxaSelectArt?.33:.5,.64);
  return;
 }
 const im=id===HEATHER_ID&&heatherWhiteSelected?heatherWhiteCard:portraitImages[id];
 if(!im.complete||!im.naturalWidth){im.addEventListener('load',()=>facePortrait(c,id),{once:true});return}
 const [x,y,span]=selectFaceBounds[id];
 const sw=im.naturalWidth*span/152,sh=sw*2/3;
 const sx=im.naturalWidth*x/152-sw/2,sy=im.height*y/208-sh*.48;
 const g=c.getContext('2d');
 g.clearRect(0,0,c.width,c.height);g.drawImage(im,sx,sy,sw,sh,0,0,c.width,c.height);
}

// Preserve the original playable fighters and local arcade scoring.
// Mestre has a different three-technique chain on every attack button.
const mestreKits=[['bencao','frente','rasteira'],['rasteira','bencao','costas'],['frente','costas','bencao'],['costas','frente','rasteira'],['frente','rasteira','costas'],['costas','bencao','frente']];
characterMoves[14]=mestreKits.map((keys,n)=>{const old=characterMoves[14][n],phases=keys.map((key,i)=>({...techniqueBook[key],key,rank:n>=4?3:2,frames:12,range:old.range,damage:n>=4?9:6,knockdown:i===2,push:i===2?4:0}));return {...old,...phases[0],phases,start:12,active:36,end:19,authoredRow:null,name:keys.map(k=>techniqueBook[k].name).join(' → ')};});
// Display the strike drawing during the same interval used for contact.
const originalRedesignedAttack=drawRedesignedAttack;
drawRedesignedAttack=function(p){
 if(p.id===1&&redesignImages[1]===juremaHD){
  const base=moveFor(p,p.attack),phase=attackPhase(base,p.at);
  const part=Math.min(4,Math.floor(phase.phaseFrame*5/phase.frames));
  const frame=p.at<base.start?phase.art[0]:p.at>=base.start+base.active?phase.art[4]:phase.art[part];
  const [x,y,w,h,foot]=juremaFrames[frame];
  ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);
  ctx.drawImage(juremaHD,x,y,w,h,-foot,-h,w,h);ctx.restore();return;
 }
 if(p.id!==14){originalRedesignedAttack(p);return}const b=moveFor(p,p.attack),m=attackPhase(b,p.at);if(p.at<b.start||p.at>=b.start+b.active){drawGinga(p);return}const row=({frente:2,bencao:3,rasteira:4,costas:5})[m.key];const frame=m.phaseFrame<3?2:m.phaseFrame<8?4:6;drawRedesignFrame(p,row*8+frame);};
let arcadeScore,scoreToast=null,firstHitClaimed=false,roundRewarded=false;
let rankStore={characters:{},boards:[]};try{const saved=JSON.parse(localStorage.getItem('roda-ranks-v1')||'null');if(saved&&typeof saved.characters==='object'&&Array.isArray(saved.boards))rankStore=saved;}catch(e){}
function resetArcadeScore(){scoreToast=null;arcadeScore={total:0,hits:0,firsts:0,combo:0,rounds:0,perfect:0,clear:0,maxCombo:0,completed:false,saved:false,rankApplied:false};}
resetArcadeScore();
function rankName(xp){return xp>=100000?'RODA LEGEND':xp>=50000?'GOLD':xp>=20000?'SILVER':xp>=5000?'BRONZE':'NEWCOMER';}
function characterRank(id){return 'STORY MODE RANK · '+rankName(Number(rankStore.characters[id]?.xp)||0);}
function award(bucket,points){arcadeScore[bucket]+=points;arcadeScore.total+=points;}
function scoreContact(p,opp,damage){if((mode!=='solo'&&mode!=='coxa'&&mode!==CPU_VERSUS)||damage<=0||arcadeScore.completed)return;const first=!firstHitClaimed;firstHitClaimed=true;if(p!==players[0]){players[0].combo=0;players[0].comboTimer=0;return}award('hits',100);if(first){award('firsts',500);record('FIRST HIT +500');scoreToast={text:'FIRST HIT +500',until:tick+90};}const chain=p.combo+1;arcadeScore.maxCombo=Math.max(arcadeScore.maxCombo,chain);if(chain>=2){const bonus=100*(chain-1);award('combo',bonus);record(chain+' HIT COMBO +'+bonus);scoreToast={text:chain+' HIT COMBO +'+bonus,until:tick+70};}}
function scoreRound(win){if((mode!=='solo'&&mode!=='coxa'&&mode!==CPU_VERSUS)||roundRewarded||arcadeScore.completed)return;roundRewarded=true;if(win===0){award('rounds',1000);if(players[0].hp===players[0].maxHp)award('perfect',500);}}
const scorePanel=document.createElement('div');scorePanel.id='score';scorePanel.className='overlay hidden';scorePanel.style.cssText='overflow:auto;background:#131716f5;padding:24px;display:block';scorePanel.innerHTML='<div style="max-width:800px;margin:auto"><p class="eyebrow">STORY MODE COMPLETE</p><h2>YOUR PLACE IN THE RODA</h2><h3 id="scoretotal"></h3><p id="scorerank"></p><p id="scorebreakdown"></p><p>100 per clean hit · 500 first hit per round · combo bonus: 100 × each hit after the first · 1,000 round win · 500 perfect round · 5,000 arcade clear.</p><label for="arcadename">ADD YOUR NAME</label><input id="arcadename" maxlength="20" placeholder="Your name" style="display:block;font-size:24px;margin:12px 0;padding:10px;color:#111;background:#fff"><button id="savescore">A · SAVE NAME + SCORE</button><button id="watchending">B · WATCH ENDING</button><p id="savestatus">Rankings and character progress are saved on this browser.</p><ol id="scoreboard"></ol></div>';
$('.screen').append(scorePanel);
function boardKey(){return (campaignTwo?'cinza:':'')+difficulty+':'+roundLimit;}
function boardEntries(){return rankStore.boards.filter(e=>playableIds.some(id=>profiles[id]?.name===e.character)&&e.category===boardKey()&&((e.character==='Coxa')===(chosen[0]===COXA_ID))).sort((a,b)=>b.score-a.score||a.time-b.time);}
function paintScoreBoard(){const list=$('#scoreboard');list.textContent='';for(const e of boardEntries().slice(0,10)){const li=document.createElement('li');li.textContent=e.name+' · '+e.character+' · '+e.score.toLocaleString()+' · '+e.rank;list.append(li);}}
function persistRanks(){try{localStorage.setItem('roda-ranks-v1',JSON.stringify(rankStore));return true}catch(e){return false}}
function openArcadeScore(){if(!arcadeScore.completed){award('clear',5000);arcadeScore.completed=true;}if(!arcadeScore.rankApplied){const id=chosen[0],old=rankStore.characters[id]||{xp:0,clears:0};rankStore.characters[id]={xp:old.xp+arcadeScore.total,clears:old.clears+1};arcadeScore.rankApplied=true;persistRanks();}scene='score';show('score');if(namedArcadeRun){$('#arcadename').value=namedArcadeRun.player;const t=arcadeRunTotals(namedArcadeRun);$('#savestatus').textContent=t.wins+' W · '+t.losses+' L · Matches already recorded; save earnings below.';namedArcadeRun.earnings=arcadeScore.total;persistArcadeRun();renderNamedRecords();}const position=boardEntries().filter(e=>e.score>=arcadeScore.total).length+1;$('#scoretotal').textContent=arcadeScore.total.toLocaleString()+' POINTS · #'+position;$('#scorerank').textContent=profiles[chosen[0]].name+' · '+characterRank(chosen[0])+' · '+difficulty.toUpperCase()+' / '+formatLabel();$('#scorebreakdown').textContent='Hits '+arcadeScore.hits+' + First hits '+arcadeScore.firsts+' + Combos '+arcadeScore.combo+' + Round wins '+arcadeScore.rounds+' + Perfect rounds '+arcadeScore.perfect+' + Clear '+arcadeScore.clear+' = '+arcadeScore.total+' · Best combo '+arcadeScore.maxCombo;$('#savescore').disabled=arcadeScore.saved;paintScoreBoard();}
function saveArcadeName(){if(scene!=='score'||!arcadeScore.completed||arcadeScore.saved)return;const name=String(namedArcadeRun?.player||$('#arcadename').value||'').trim().slice(0,32);if(!name){$('#savestatus').textContent='Enter a name to save your score, or choose Watch Ending.';$('#arcadename').focus();return}const entry={name,character:profiles[chosen[0]].name,currency:chosen[0]===COXA_ID?'EUR':'BRL',score:arcadeScore.total,...arcadeRunTotals(namedArcadeRun),rank:rankName(rankStore.characters[chosen[0]].xp),category:boardKey(),time:Date.now()};rankStore.boards.push(entry);if(!persistRanks()){rankStore.boards.pop();$('#savestatus').textContent='Browser storage is unavailable. Your score is shown above but could not be saved.';return}arcadeScore.saved=true;if(chosen[0]===COXA_ID)coxaRecordArcade(entry);$('#savescore').disabled=true;$('#savestatus').textContent='Saved. Choose Watch Ending to continue.';paintScoreBoard();}
$('#savescore').onclick=saveArcadeName;$('#watchending').onclick=()=>openComicEnding();
// Limit every confirmation path to the active fighters.
const confirmPlayable=confirmPick;confirmPick=function(...args){if(!playableIds.includes(pick))return;confirmPlayable(...args)};$('#confirm').onclick=confirmPick;

const gingaStanceHeights={"0": 201, "1": 193, "2": 189, "3": 188, "4": 185, "5": 197, "6": 200, "7": 199, "8": 197, "9": 186, "10": 219, "11": 204, "12": 198, "13": 189, "14": 163};
const combatData={"14":{"src":mareAtlas.src,"referenceHeight":152,"stanceHeight":152}};
const flipData={"14":{"src":mareAtlas.src,"referenceHeight":152,"stanceHeight":152}};
// Mestre uses one full-body sheet for every state.
const combatImages={14:mareAtlas};
const flipImages=Object.fromEntries(Object.entries(flipData).map(([id,d])=>{if(Number(id)===14)return[id,mareAtlas];const im=new Image();im.src=d.src;return[id,im]}));
const combatContacts={14:[[1,3,5],[2,4,6],[2,4,6],[2,5,6],[2,4,6],[2,4,6]]};
const combatKeys={14:[['rasteira','bencao','frente'],['rasteira','chapa','costas'],['frente','costas','armada'],['chapa','costas','martelo'],['au','chapa','rasteira'],['rasteira','bencao','martelo']]};
const combatNames={14:['Maré Ascendente','Corrente Rasteira','Giro do Mestre','Recuo e Resposta','Aú da Maré','Espiral Dourada']};
installMareMoves();
function combatFrame(p){
 if(p.id===14)return marePose(p);
 if(p.hp<=0||p.down>0){const age=Math.max(0,tick-p.hitAt);return p.hp>0&&p.down<12?14:age<8?10:age<16?11:age<24?12:13;}
 if(p.stun>0&&!p.guardStun)return 10;
 if(p.attack!==null){const b=moveFor(p,p.attack),m=attackPhase(b,p.at),row=(m.artRow??(p.attack+2))*8;if(p.at<b.start)return row;if(p.at>=b.start+b.active)return row+7;return row+Math.min(7,m.contactFrame+(m.phaseFrame>=7?1:0));}
 if(p.y>0)return 15;if(p.takeoff>0||p.landing>0||p.crouch)return 9;if(p.block)return 8;return Math.abs(p.vx)>.25?Math.floor((((p.ginga%176)+176)%176)/22):0;
}
function drawPacked(p,im,index,f){
 if(p.id===14){drawMare(p);return;}
 if(im===mareAtlas){drawMareAt(ctx,index,p.x,590-(p.y||0),p.dir);return;}
 // The original crouch has a second arm behind the planted hand. The clean
 // squat shares its floor anchor and is used for both crouching and rolling.
 if(p.id===14 && im===combatImages[14] && index===9)index=57;
 if(!im?.complete||!im.naturalWidth)return;ctx.save();ctx.translate(p.x,590-p.y);ctx.scale(p.dir,1);ctx.drawImage(im,index%8*320,Math.floor(index/8)*320,320,320,-160*f,-300*f,320*f,320*f);ctx.restore();}
function drawCompleteFighter(p){
 if(p.id===14){drawMare(p);return;}
 const index=combatFrame(p),row=Math.floor(index/8);
 drawPacked(p,combatImages[p.id],index,305/(combatData[p.id].referenceHeight*identityRowScale[p.id][row]));
}
const flipNames={9:'Solar Arc',2:'Memória no Ar',14:'Maré Invertida'};
function drawVeteranFlip(p){if(p.id===14){drawMare(p);return;}const b=moveFor(p,p.attack),m=attackPhase(b,p.at),index=p.at<b.start?0:p.at>=b.start+b.active?7:1+m.phase*2+(m.phaseFrame>=7?1:0);const d=flipData[p.id],ref=combatData[p.id],rd=redesignData[p.id];const stance=ref?305*ref.stanceHeight/ref.referenceHeight:305*rd.rects[0][3]/rd.referenceHeight;drawPacked(p,flipImages[p.id],index,stance/d.stanceHeight);}
function returnToMenu(){setMode(playModes[0]);scene='menu';players=[];freeze=0;endWait=0;storyEnding=false;activeStage=openingStage;show('menu');setStageMusic(-1);}
const watchExit=document.createElement('button');watchExit.textContent='RETURN TO MAIN MENU';watchExit.hidden=true;watchExit.onclick=returnToMenu;document.querySelector('.cabinet-top').append(watchExit);
const menuStyle=document.createElement('style');menuStyle.textContent='#menu{overflow-y:auto}.mode-buttons{gap:5px}.mode-buttons button{padding:8px 12px;min-height:44px}#menu .menupanel{padding:12px 24px}.cabinet-top button{font-size:11px}';document.head?.append(menuStyle);
$('#quit').onclick=returnToMenu;

// Intro uses the same correctly scaled fighter sheet as gameplay.
let foundationStarted=0;
const foundationSkip=document.createElement('button');foundationSkip.textContent='SKIP INTRO → MENU';foundationSkip.onclick=()=>finishFoundation();
const foundationSound=document.createElement('button');foundationSound.textContent='ENABLE INTRO MUSIC';foundationSound.onclick=()=>{sound=true;initAudio();useStageMusic();setStageMusic(-1)};
document.querySelector('.cabinet-top').append(foundationSound,foundationSkip);
function startFoundation(){scene='foundation';foundationStarted=tick;show(null);foundationSkip.hidden=false;foundationSound.hidden=false;}
function finishFoundation(){scene='menu';show('menu');foundationSkip.hidden=true;foundationSound.hidden=true;setStageMusic(-1);}
function drawFoundation(){const age=tick-foundationStarted;if(age>=1440){finishFoundation();return;}const part=Math.floor(age/360);rect(0,0,W,H,'#15211c');ctx.strokeStyle='#c7a04b';ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(640,590,310,48,0,0,Math.PI*2);ctx.stroke();text('THE MOVEMENT BEHIND RODA',640,72,38,'#edc768','center');const titles=['GINGA · THE MOVING BASE','BÊNÇÃO · DIRECT PRESSURE','MEIA-LUA DE COSTAS · TURNING KICK','RASTEIRA · LOW SWEEP'];text(titles[part],640,122,25,'#fff0d1','center');drawMareAt(ctx,mareIntroPose(part,age),640,590,1);text('Inspired by Mestre Curtis Pierre’s published movement curriculum',640,637,18,'#d5cdaa','center');text('Arcade interpretations · not an instructional demonstration',640,665,15,'#b4baae','center');}
foundationSkip.hidden=true;foundationSound.hidden=true;
// The school page shares this runtime, so its older shell receives current labels.

const reviewLink=document.querySelector('.review-entry a');if(reviewLink)reviewLink.textContent='WATCH THE ACTUAL GAME ANIMATIONS';
const arenaHeading=document.querySelector('.soundtrack h3');if(arenaHeading)arenaHeading.textContent=stageNames.length+' ARENAS. A WORLD OF RHYTHM.';
const menuTag=document.querySelector('.menupanel .tag');if(menuTag)menuTag.textContent='PLAY OR WATCH';
const mestreNote=document.querySelector('.under p.small');if(mestreNote)mestreNote.textContent='MESTRE MARÉ: Eight grounded two-hit combinations; each clean hit takes 7.5% of maximum health. No power moves.';


const rivalry=(first,second)=>(first===NATHAN_ID&&second===ADEWALE_ID)||(first===ADEWALE_ID&&second===NATHAN_ID);
function openEyeslandComic(){
 const opponent=chosen[1]===EYESLAND_ID?EYESLAND_ID:chosen[1];
 const bout=mode==='solo'?'Story Mode · Bout '+(arcadeIndex+1):mode===CPU_VERSUS?'Player vs CPU':'Local Versus';
 eyesland.chapter(bout+' · '+formatLabel(),profiles[opponent].name);
}
function openVersusComic(){
 if(chosen.includes(AMELIA_ID))openAmeliaComic();
 else if(chosen.includes(EYESLAND_ID))openEyeslandComic();
 else if(chosen.includes(NATHAN_ID))openNathanComic();
}
function openAmeliaComic(){
 const bout=mode==='solo'?'Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length:
  mode===CPU_VERSUS?'Player vs CPU':'Local Versus';
 rodaAmelia.chapter(bout,profiles[chosen[0]===AMELIA_ID?chosen[1]:chosen[0]].name.toUpperCase());
}
function openNathanComic(){
 const final=mode==='solo'&&arcadeIndex===arcadeOrder.length-1;
 const bout=mode==='solo'?'Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length:mode===CPU_VERSUS?'Player vs CPU':'Local Versus';
 nathan.chapter(final,bout+' · '+formatLabel());
}
const openRegularArcadeStory=openStory;
function openMatureStory(ending=false,skipHeritageOpening=false){
 if(scene==='bendita-film')return;
 if(!ending&&!skipHeritageOpening&&mode==='solo'&&arcadeIndex===0){
  const debut=chosen[0]===BENDITA_ID?bendita:chosen[0]===ADEWALE_ID?adewale:null;
  if(debut){
   debut.chapter(chosen[1],'Bout 1 of '+arcadeOrder.length+' · '+formatLabel());
   storyReturn='heritage-opening';return;
  }
 }
 if(!ending&&mode==='solo'&&(chosen[1]===AMELIA_ID||(chosen[0]===AMELIA_ID&&arcadeIndex===0))){
  openAmeliaComic();return;
 }
 if(!ending&&mode==='solo'&&(chosen[1]===EYESLAND_ID||(chosen[0]===EYESLAND_ID&&arcadeIndex===0))){
  openEyeslandComic();return;
 }
 if(!ending&&mode==='solo'&&(chosen[1]===JORDAN_ID||(chosen[0]===JORDAN_ID&&arcadeIndex===0))){
  jordan.chapter('Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel(),profiles[chosen[1]].name);return;
 }
 if(!ending&&mode==='solo'&&chosen[0]===FEMUR_ID&&arcadeIndex===0){
  femur.chapter('Bout 1 of '+arcadeOrder.length+' · '+formatLabel());return;
 }
 if(!ending&&mode==='solo'&&(chosen[1]===NATHAN_ID||(chosen[0]===NATHAN_ID&&arcadeIndex===0))){
  openNathanComic();return;
 }
 if(!ending&&mode==='solo'&&luaIaraStory.isPair(...chosen)){
  luaIaraStory.open('lua-iara-before');return;
 }
 if(!ending&&mode==='solo'&&chosen[1]===BENDITA_ID){
  bendita.chapter(chosen[1],'Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel());return;
 }
 const rivals=rivalry(...chosen);
 if(!ending&&mode==='solo'&&(rivals||chosen[1]===ADEWALE_ID)){
  adewale.chapter(chosen[1],'Bout '+(arcadeIndex+1)+' · '+formatLabel());return;
 }
 if(!ending&&mode==='solo'&&sistersReady&&!sistersStorySeen&&chosen.some(id=>sisters.ids.includes(id))){
  sistersStorySeen=true;
  sisters.chapter('Bout '+(arcadeIndex+1)+' of '+arcadeOrder.length+' · '+formatLabel());
  return;
 }
 const finale=arcadeIndex===arcadeOrder.length-1;
 if(!ending&&mode==='solo'&&((finale&&chosen[1]===PRISMA_ID)||(campaignTwo&&cinza.entryChallenge(chosen[0],chosen[1],arcadeIndex)))){cinza.chapter();return;}
 return openRegularArcadeStory(ending);
}
openStory=openMatureStory;

const advanceRegularArcadeStory=advanceStory;
advanceStory=function(){
 if(storyReturn==='heritage-opening'){
  storyReturn='fight';scene='fight';show(null);openMatureStory(false,true);return;
 }
 if(storyReturn==='amelia-select'){
  storyReturn='fight';scene='select';show('select');updatePick();$('#amelia-comic-preview').focus();return;
 }
 if(storyReturn==='eyesland-comic'&&!storyEnding){
  if(eyesland.advanceChapter())return;
  storyReturn='fight';
  if(chosen.includes(NATHAN_ID)){openNathanComic();return;}
  if(mode!=='solo'){scene='fight';show(null);return;}
 }
 if(storyReturn==='nathan-comic'&&!storyEnding){
  if(nathan.advanceChapter())return;
  storyReturn='fight';
  if(mode!=='solo'){scene='fight';show(null);return;}
 }
 if(storyReturn==='jordan-comic'&&!storyEnding){
  storyReturn='fight';
  if(chosen[1]===NATHAN_ID){openNathanComic();return;}
 }
 if(storyReturn==='femur-comic'&&!storyEnding){
  if(femur.advanceChapter())return;
  storyReturn='fight';
 }
 if(storyReturn==='sisters-comic'&&!storyEnding){
  if(sisters.advanceChapter())return;
  storyReturn='fight';
 }
 if(storyReturn==='lua-iara-after'){luaIaraStory.open('lua-iara-home');return;}
 if(storyReturn==='lua-iara-home'){luaIaraStory.open('lua-iara-neighbors');return;}
 if(storyReturn==='lua-iara-neighbors'){luaIaraStory.open('lua-iara-garage');return;}
 if(storyReturn==='lua-iara-garage'){storyReturn='fight';advanceAfterBout();return;}
 if(storyReturn==='lua-iara-before')storyReturn='fight';
 if(storyReturn==='campaign-finale'&&!storyEnding){storyReturn='fight';window.RODACampaignFinale.gameOver();return;}
 if(storyReturn==='cinza-score'&&!storyEnding){storyReturn='fight';if(arcadeAutoplay)returnToMenu();else openArcadeScore();return;}
 if(storyReturn==='cinza-result'&&!storyEnding){storyReturn='fight';advanceAfterBout();return;}
 return advanceRegularArcadeStory();
};
document.querySelector('#storyadvance').onclick=advanceStory;

const cpuBalanceKey='roda-cpu-match-earnings-v1';
function finishCpuMatch(){
 if(arcadeScore.completed)return;
 arcadeScore.completed=true;
 const name=profiles[players[0].id].name;
 const currency=window.RODACurrency?.currencyFor(name)??'BRL';
 const format=points=>window.RODACurrency?.money(points,currency)??window.RODAEarnings.format(points);
 let total=null;
 try{
  const wallet=JSON.parse(localStorage.getItem(cpuBalanceKey)||'{}')||{};
  const balance=wallet[currency];
  total=(Number.isSafeInteger(balance)&&balance>=0?balance:0)+arcadeScore.total;
  localStorage.setItem(cpuBalanceKey,JSON.stringify({...wallet,[currency]:total}));
 }catch{total=null;}
 scene='cpu-match-result';
 $('#cpu-match-title').textContent=profiles[players[matchWinner].id].name+' wins';
 $('#cpu-match-earned').textContent='Match earnings · '+format(arcadeScore.total);
 $('#cpu-match-balance').textContent=total===null?'Balance unavailable':'Saved balance · '+format(total);
 show(scene);
 $('#cpu-rematch').focus({preventScroll:true});
}
$('#cpu-rematch')?.addEventListener('click',startCpuMatch);
$('#cpu-new-match')?.addEventListener('click',choose);
$('#cpu-main-menu')?.addEventListener('click',returnToMenu);

function finishBoutPresentation(){
 if(mode===CPU_VERSUS){finishCpuMatch();return;}
 if(mode===garageSurvival.mode){
  scene='garage-survival-result';
  $('#garage-survival-stats').textContent=garageSurvival.completed+' waves cleared · '+garageSurvival.defeated+' challengers defeated';
  show(scene);
  $('#garage-survival-retry').focus({preventScroll:true});
  return;
 }
 if(mode===endless?.mode){
  if(endless.won){endless.nextChallenger();startRound(false);return;}
  scene='prisma-survival-result';
  $('#prisma-survival-stats').textContent=endless.tokens+' opponents defeated';
  show(scene);
  $('#prisma-survival-retry').focus({preventScroll:true});
  return;
 }
 if(mode==='coxa'&&coxaRun?.stage===COXA_LIMIT){
  recordCoxaBout();
  if(coxaRun.complete){window.RODACampaignFinale.open();return;}
 }
 if((mode==='solo'&&arcadeIndex===arcadeOrder.length-1)
   ||(mode===cinzaRewards.versus&&cinzaRewards.finalBout)){
  window.RODACampaignFinale.open();return;
 }
 if(mode==='solo'&&luaIaraStory.isPair(players[0].id,players[1].id)){
  luaIaraStory.open('lua-iara-after');return;
 }
 advanceAfterBout();
}
