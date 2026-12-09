const amelia=(() => {
 'use strict';

 const id=42;
 const name='Dona Amélia do Vale';
 const root=new URL('.',document.currentScript.src);
 const sprites=window.RODAAngolaSprites;
 function load(file){
  const image=new Image();
  image.src=new URL(file,root).href;
  return image;
 }
 const atlas=load('combat.webp');
 const whipAtlas=load('whip.webp');
 const whipLayout={cellWidth:540};
 const portrait=load('card.jpg');
 const arena=Object.freeze({
  name:'DONA AMÉLIA’S PARLOR · SALVADOR',
  file:new URL('parlor.webp',root).href,
  theme:{title:'Victorian Boom-Bap',src:new URL('victorian-boom-bap.mp3',root).href},
  owner:id,
  paintedRoda:true
 });
 const ready=Promise.all([atlas,whipAtlas,portrait].map(image=>image.decode())).then(()=>true,error=>{
  console.error('Amélia’s artwork failed to load',error);
  return false;
 });
 const traversal=Object.freeze({
  duration:30,distance:133,backwardDistance:116,evasion:'high',
  forward:'AÚ DE AVANÇO',backward:'AÚ DE RECUO'
 });

 // Each kick has three separately drawn cels: preparation, contact, and recovery.
 const kick={
  bencao:{name:'Bênção', level:'mid', contact:9, range:179, cels:[9,10,17]},
  frente:{name:'Meia-lua de frente', level:'high', contact:11, range:164, cels:[33,11,17]},
  chapa:{name:'Chapa lateral', level:'mid', contact:10, range:200, cels:[9,12,17]},
  rasteira:{name:'Rasteira', level:'low', contact:9, range:190, entry:18, cels:[14,13,21]},
  compasso:{name:'Meia-lua de compasso', level:'high', contact:12, range:195, entry:19, cels:[15,16,32]},
  batido:{name:'Aú batido', level:'high', contact:12, range:199, entry:27, cels:[30,31,32]},
  armada:{name:'Armada pulada', level:'mid', contact:12, range:195, entry:21, cels:[33,34,35], lift:29}
 };
 const buttons=['A','B','X','Y','RB'];
 const sequences=[
  ['batido','chapa'], ['frente','compasso'], ['rasteira','batido'],
  ['chapa','armada'], ['armada','bencao']
 ];
 const lowSequences=[
  ['rasteira','chapa'], ['rasteira','compasso'], ['rasteira','batido'],
  ['rasteira','armada'], ['rasteira','bencao']
 ];
 function buildMoves(chains,crouching){
  return chains.map(([first,second],slot)=>{
   const phases=[first,second].map((key,step)=>{
    const pose=kick[key];
    const finisher=step===1;
    return {...pose,key,frames:pose.contact+10,contactWindow:5,
     visual:key==='rasteira'?'sweep':'kick',rank:2,
     damage:finisher?6.7:4.8,hitStun:finisher?24:28,knockdown:finisher&&key==='rasteira',
     travel:0,push:finisher?4:0};
   });
   return {...phases[0],phases,button:buttons[slot],name:phases.map(hit=>hit.name).join(' → '),
    label:'TWO-HIT KICK CHAIN',start:6,active:phases.reduce((total,hit)=>total+hit.frames,0),
    end:12,cost:0,crouching};
  });
 }
 const standing=buildMoves(sequences,false);
 const low=buildMoves(lowSequences,true);
 const whipCost=25;
 const whipPhases=[
  {name:'Level lash',level:'mid',range:310,damage:3,cels:[0,1,2]},
  {name:'Rising lash',level:'high',range:307,damage:3,cels:[3,4,5]},
  {name:'Low lash',level:'low',range:333,damage:5,cels:[6,7,8]}
 ].map((pose,i)=>({...pose,key:'whip',visual:'whip',contact:13+i,contactWindow:5,frames:25+i,
  rank:i===2?3:2,hitStun:i===2?27:34,travel:0,push:i===2?5:0,knockdown:false}));
 const whipMove={...whipPhases[0],name:'Three-lash whip chain',button:'LB',label:'THREE-HIT WHIP · 11%',
  power:true,phases:whipPhases,start:8,active:whipPhases.reduce((total,hit)=>total+hit.frames,0),
  end:16,cost:whipCost};
 standing.splice(4,0,whipMove);
 low.splice(4,0,whipMove);
 const move=(player,slot)=>(player.attackCrouched?low:standing)[slot];

 function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}){
  const home='Salvador, Bahia · 1878';
  roster[id]=[name,'Capoeira Angola · Two-kick chains and whip'];
  profiles[id]={name,home,pitch:172,win:'I know every step.',lose:'You opened the gate.',
   personality:'An enslaver from 1878 Bahia who learned Capoeira by spying on a roda. She followed Bendita and Adewale through the break in time.'};
  fighterTraits[id]={height:178,build:1,speed:4.75,tempo:1,reach:1,power:1,accent:'#d5a586'};
  fighterPlans[id]='CAPOEIRA ANGOLA · ACROBATIC KICKS AND WHIP';
  characterMoves[id]=standing;
 }

 function movementCel(p,tick){
  if(p.hp<=0||p.down>0){
   if(tick-p.hitAt<7)return 24;
   if(p.hp<=0||p.down>16)return 8;
   return p.down>8?25:26;
  }
  if(p.stun>0&&!p.guardStun)return p.stun>8?7:24;
  if(p.takeoff>0)return 3;
  if(p.y>0)return p.vy>0?6:22;
  if(p.landing>0)return 23;
  if(p.block)return p.crouch?5:4;
  if(p.crouch)return 3;
  if(!p.travelDirection)return 0;
  const steps=[1,0,2,0];
  const step=Math.floor(p.travelDistance/15)%steps.length;
  return steps[p.travelDirection===p.dir?step:steps.length-1-step];
 }

 function draw(ctx,p,tick,attackPhase){
  let sheet=atlas,cel=movementCel(p,tick),lift=0;
  if(p.rollTime>0&&p.hp>0&&!p.down&&!p.stun){
   const progress=1-p.rollTime/traversal.duration;
   const forward=p.rollDirection===(p.groundRollFacing??p.dir);
   const sequence=forward?[0,19,27,28,29,23,0]:[0,23,29,28,27,19,0];
   cel=sequence[Math.min(sequence.length-1,Math.floor(progress*sequence.length))];
  }else if(p.attack!==null&&p.hp>0&&!p.down&&!p.stun){
   const attack=move(p,p.attack);
   if(attack.power){
    sheet=whipAtlas;
    const phase=attackPhase(attack,p.at);
    const t=phase.phaseFrame;
    if(p.at<attack.start)cel=0;
    else if(p.at>=attack.start+attack.active)cel=8;
    else if(t<phase.contact)cel=phase.cels[0];
    else if(t<phase.contact+phase.contactWindow)cel=phase.cels[1];
    else cel=phase.cels[2];
   }else if(p.at<attack.start)cel=attack.crouching?3:0;
   else if(p.at<attack.start+attack.active){
    const phase=attackPhase(attack,p.at);
    const t=phase.phaseFrame;
    if(t<phase.contact*.32)cel=phase.entry??phase.cels[0];
    else if(t<phase.contact)cel=phase.cels[0];
    else if(t<phase.contact+phase.contactWindow)cel=phase.cels[1];
    else cel=phase.cels[2];
    if(phase.lift)lift=phase.lift*Math.sin(Math.PI*t/phase.frames);
   }else cel=p.at<attack.start+attack.active+5?23:0;
  }
  sprites.draw(ctx,sheet,lift?{...p,y:p.y+lift}:p,cel,1,p.groundRollFacing,sheet===whipAtlas?whipLayout:undefined);
 }

 function face(canvas){
  return rodaInkPortraits.drawFace(canvas,portrait,.50,.36,.98);
 }
 return Object.freeze({id,ready,install,portrait,arena,traversal,whipCost,move,draw,face,connects:sprites.connects});
})();
