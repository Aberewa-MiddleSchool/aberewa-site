const CONSTANCA_ID=21;
const constanca=(()=>{
 const root=new URL('.',document.currentScript.src);
 function image(file){const img=new Image();img.src=new URL(file,root);return img;}
 const portrait=image('character-card.jpg');
 const sheets=Object.fromEntries(['body','turn','rise','bat','invert','high'].map(k=>[k,image(k+'-ink.webp')]));
const brideContacts={B:[2,4],X:[3,4],Y:[4,2],LB:[1,2],RB:[0,3]};
// The contact drawings straddle the actual hit checks. Between hits the bride
// keeps moving through the rotation instead of returning to her initial windup.
function brideAttackTimeline(a){
 const hits=a.hits, type=a.type;
 let timeline;
 if(a.brideHigh){
  const half=type==='B'?3:4, contact={B:2,X:3,Y:4}[type];
  timeline=[[0,'body',2],[.08,'rise',0],[.16,'rise',1],[.25,'high',1],
   [.33,'rise',2],[.41,'rise',half],[hits[0]-.045,'high',contact],
   [.63,'rise',half],[.72,'rise',2],[.81,'rise',5],[.91,'rise',0],[1.0,'body',2]];
 }else{
  const contacts=brideContacts[type];
  timeline=[[0,'turn',0],[.08,'turn',1],[.16,'invert',1],[.24,'turn',2],[.32,'turn',type==='X'?3:2],
   [hits[0]-.04,'invert',contacts[0]],[.55,'turn',3],[.67,'turn',4],[.80,'turn',3],
   [hits[1]-.055,'invert',contacts[1]],[1.10,'turn',4],[1.19,'turn',5],[1.29,'invert',5],[1.37,'turn',0]];
 }
 return timeline;
}
function brideAttackFrame(a){
 const timeline=a.timeline??=brideAttackTimeline(a);
 let i=timeline.length-1;
 while(i>0&&a.t<timeline[i][0])i--;
 return timeline[i];
}
 const names=['Bat Drain','Twin Cartwheel','Handstand Scissors','Turning Cartwheel','Voto Eterno','Véu Rubro'];
 const highs=['High Front Kick','High Side Kick','High Crescent Kick'];
 let standing,low;
 function makeBat(){
  const frames=30,start=24;
  const phases=Array.from({length:3},(_,i)=>({
   frames,range:205,level:'mid',travel:0,push:i===2?2:0,damage:0,
   knockdown:false,batDrain:.1/3
  }));
  return {...moves[0],...phases[0],name:names[0],label:'THREE-HIT BAT DRAIN',signature:names[0],
   cost:0,rank:3,phases,start,active:frames*phases.length,end:0,retreat:0,power:true};
 }
 function make(slot,crouched){
  if(slot===0)return makeBat();
  const high=crouched&&slot<=3;
  const hits=high?[.52]:[.42,.98];
  const start=Math.round(hits[0]*60),frames=high?9:34;
  const phases=hits.map((_,i)=>({frames,range:190,level:high?'high':'mid',travel:0,
   push:i===hits.length-1?2:0,damage:high?11:7,knockdown:false}));
  const name=high?highs[slot-1]:names[slot];
  return {...moves[slot],...phases[0],name,label:high?'HIGH KICK':'TWO-HIT KICK',signature:null,
   cost:0,rank:2,phases,start,active:frames*hits.length,end:high?25:0,retreat:0,power:false,
   timeline:brideAttackTimeline({type:moves[slot].button,hits,brideHigh:high})};
 }
 function batFlight(p,move){
  const opponent=players.find(other=>other!==p);
  const gap=opponent?clamp((opponent.x-p.x)*p.dir,0,move.range):0;
  const nearest=clamp(Math.round((p.at-move.start)/move.frames),0,2);
  const sinceHit=p.at-move.start-nearest*move.frames;
  const swoop=clamp(1-Math.abs(sinceHit)/13,0,1);
  return { x:p.dir*Math.max(0,gap-40)*swoop, y:22*swoop-30 };
 }
 function install(){
  profiles[CONSTANCA_ID]={name:'Dona Constança da Luz',home:'Transylvania · Born and raised in Brasil',personality:'Born and raised in Brasil, Constança remembers the earliest rodas. She now calls Transylvania home.',win:'I still hear the roda after the music stops.',lose:'The sun will find me here tomorrow.',pitch:175};
  fighterTraits[CONSTANCA_ID]={height:183,build:1,speed:5,tempo:1,reach:1,power:1,style:'Bridal Angola',signature:'Bat Drain',accent:'#ef445a',variant:0};
  fighterPlans[CONSTANCA_ID]='A · Three-hit Bat Drain · up to 10% health. B/X/Y/LB/RB · regular kicks. Down + B/X/Y · high kicks. Move sideways to fly.';
  standing=moves.map((_,i)=>make(i,false));low=moves.map((_,i)=>make(i,true));characterMoves[CONSTANCA_ID]=standing;
 }
 function move(slot,crouched){return (crouched?low:standing)[slot];}
 function draw(p){
  let clip='body',frame=0,x=0,y=0;
  if(p.down>0||p.hp<=0)frame=5;
  else if(p.stun>0)frame=p.guardStun?1:4;
  else if(p.attack!==null){
   const m=move(p.attack,p.attackCrouched);
   if(m.batDrain){
    if(p.at<9)frame=2;
    else if(p.at<m.start+m.active-10){
     clip='bat';frame=Math.floor(p.at/4)%6;
     ({x,y}=batFlight(p,m));
    }
   }else[,clip,frame]=brideAttackFrame({timeline:m.timeline,t:p.at/60});
  }
  else if(p.y>0)frame=3;
  else if(p.crouch)frame=2;
  else if(Math.abs(p.vx)>.3){clip='bat';frame=Math.floor(tick/5)%6;}
  else if(p.block)frame=1;
  const img=sheets[clip];if(!img.naturalWidth)return;
  // The standing frame measures 317 painted pixels from veil to sole.
  const scale=clip==='bat'?.89:(305*visualHeight(p.id))/317;
  ctx.save();ctx.translate(p.x+x,590-p.y+y);ctx.scale(p.dir*scale,scale);
  ctx.drawImage(img,frame%3*512,Math.floor(frame/3)*448,512,448,-256,-390,512,448);ctx.restore();
 }
 function face(c){if(!portrait.naturalWidth){portrait.addEventListener('load',()=>face(c),{once:true});return;}
  const scale=Math.min(c.width/portrait.width,c.height/portrait.height),w=portrait.width*scale,h=portrait.height*scale;
  const g=c.getContext('2d');g.fillStyle='#17130f';g.fillRect(0,0,c.width,c.height);g.drawImage(portrait,(c.width-w)/2,(c.height-h)/2,w,h);}
 const ready=Promise.all([portrait,...Object.values(sheets)].map(image=>image.decode()));
 ready.catch(()=>{});
 return {install,draw,face,move,portrait,ready};
})();
