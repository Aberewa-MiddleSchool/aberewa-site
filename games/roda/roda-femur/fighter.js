(() => {
  'use strict';
  const id = 35;
  const name = 'Femur';
  const root = new URL('.', document.currentScript.src);
  const art = Object.fromEntries(['idle','a','b','x','y','lb','rb','rasteira','rasteira-back','guard','roll','jump-hit'].map(key => {
    const image = new Image();
    image.src = new URL(key + '.webp',root).href;
    return [key,image];
  }));
  const portrait = new Image();
  portrait.src = new URL('portrait.png',root).href;
  const stage = new Image();
  stage.src = new URL('akkadian-royal-court.webp?v=bronze',root).href;
  const arena = {
    name:'AKKADIAN ROYAL COURT',file:stage.src,owner:id,
    theme:{title:'Akkadian Empire Anthem Instrumental Assyrian Fortress',src:new URL('akkadian-empire-anthem.mp3',root).href}
  };
  const ready = Promise.all([...Object.values(art),portrait,stage].map(image=>image.decode())).then(()=>true,()=>false);
  const scale = 303/282;
  const attacks = [
    ['a','Chapa · Bênção · Martelo',['mid','mid','high'],[158,172,177]],
    ['b','Chapa · Chapa lateral · Meia-lua',['mid','mid','high'],[164,202,183]],
    ['x','Martelo · Chapa lateral · Queixada',['high','mid','high'],[163,195,176]],
    ['y','Chapa · Martelo · Meia-lua de costas',['mid','high','high'],[163,179,194]]
  ];
  const buttons = ['A','B','X','Y','LB','RB'];

  const moves = attacks.map(([atlas,name,levels,reaches],slot) => {
    const phases=levels.map((level,index)=>({
      level,range:reaches[index],contact:7,frames:17,rank:1,damage:4,push:index===2?3:0,
      cell:index*4,travel:0,knockdown:false
    }));
    return {...phases[0],atlas,name,button:buttons[slot],start:4,active:51,end:9,cost:0,phases};
  });
  function single(atlas,name,button,level,range,rank,frames=22) {
    const contact=9;
    const phase={level,range,contact,frames,rank,damage:rank===3?10:5,push:rank===3?5:3,
      travel:0,key:level==='low'?'rasteira':atlas,knockdown:level==='low'||rank===3};
    return {...phase,atlas,name,button,active:frames,start:4,end:8,cost:0,phases:[phase]};
  }
  moves.push(single('lb','Bênção forte','LB','mid',188,3),single('rb','Meia-lua de compasso','RB','high',191,3));
  const lowMoves=buttons.map((button,slot)=>single(
    slot%2?'rasteira-back':'rasteira',slot%2?'Rasteira de costas':'Rasteira','↓ + '+button,'low',
    slot%2?189:208,slot>=4?3:1
  ));
  const move=(slot,crouching)=>crouching?lowMoves[slot]:moves[slot];

  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves}){
    roster[id]=[name,'Capoeira Angola'];
    profiles[id]={name,home:'Brasil',personality:'A grounded capoeirista with a sharp sense of timing.',
      win:'A roda continua.',lose:'Mais uma vez.',pitch:157};
    fighterTraits[id]={height:174,build:1,speed:3.9,tempo:1,reach:1,power:1,accent:'#b782d9'};
    fighterPlans[id]='THREE-KICK CHAINS · GROUNDED ROLLS · RASTEIRAS';
    characterMoves[id]=moves;
  }
  function connects(p,opponent,phase){
    return phase.phaseFrame>=phase.contact&&phase.phaseFrame<phase.contact+4
      &&Math.abs(p.x-opponent.x)<=phase.range;
  }
  function attackPose(p,attackPhase){
    const attack=move(p.attack,p.attackCrouched);
    const elapsed=p.at-attack.start;
    if(elapsed<0)return ['idle',0];
    if(elapsed>=attack.active)return [attack.atlas,attack.phases.length>1?11:5];
    const phase=attackPhase(attack,p.at);
    const age=phase.phaseFrame;
    if(attack.phases.length>1){
      return [attack.atlas,phase.cell+(age<3?0:age<phase.contact?1:age<phase.contact+4?2:3)];
    }
    if(attack.atlas==='rasteira')return [attack.atlas,age<3?0:age<phase.contact?1:age<phase.contact+4?2:age<17?3:5];
    return [attack.atlas,age<3?0:age<6?1:age<phase.contact?2:age<phase.contact+4?3:age<17?4:5];
  }
  function pose(p,tick,attackPhase){
    const hitAge=tick-p.hitAt;
    if(p.hp<=0||p.down>0)return ['jump-hit',hitAge<7?6:hitAge<15?7:8];
    if(p.stun>0&&!p.guardStun)return ['jump-hit',p.reaction===4?6:5];
    if(p.rollTime>0)return ['roll',Math.min(8,Math.floor((24-p.rollTime)*9/24))];
    if(p.takeoff>0)return ['jump-hit',0];
    if(p.y>0)return ['jump-hit',p.vy>4?1:p.vy>-4?2:3];
    if(p.landing>0)return ['jump-hit',4];
    if(p.attack!==null)return attackPose(p,attackPhase);
    if(p.block)return ['guard',p.crouch?5:p.guardStun?7:6];
    if(p.crouch)return ['guard',4];
    const step=Math.floor(p.travelDirection?p.travelDistance/22:tick/11);
    return ['guard',[0,1,2,1][step%4]];
  }

  function draw(ctx,p,tick,attackPhase){
    const [sheet,frame]=pose(p,tick,attackPhase);
    const image=art[sheet];
    const columns=['guard','roll','jump-hit'].includes(sheet)?3:['a','b','x','y'].includes(sheet)?4:Math.max(1,image.naturalWidth/512);
    ctx.save();
    ctx.fillStyle='#17182370';
    ctx.beginPath();
    ctx.ellipse(p.x,592,Math.max(29,66-p.y*.12),Math.max(5,11-p.y*.03),0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,590-p.y);
    ctx.scale((sheet==='roll'?p.rollDirection:p.dir)*scale,scale);
    ctx.drawImage(image,(frame%columns)*512,Math.floor(frame/columns)*448,512,448,-256,-390,512,448);
    ctx.restore();
  }
  function face(canvas){
    const ctx=canvas.getContext('2d');
    const height=Math.min(portrait.naturalHeight,portrait.naturalWidth*canvas.height/canvas.width);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(portrait,0,0,portrait.naturalWidth,height,0,0,canvas.width,canvas.height);
  }
  window.RODAFemur={id,arena,ready,install,move,connects,draw,face};
})();
