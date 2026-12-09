(() => {
  'use strict';
  const id = 35;
  const name = 'Femur';
  const root = new URL('.', document.currentScript.src);
  const animated=['a','b','x','y','lb','rb','rasteira','rasteira-back','guard','roll'];
  const art = Object.fromEntries(['idle','jump-hit',...animated,...animated.filter(key=>key!=='guard').map(key=>key+'-motion')].map(key => {
    const image = new Image();
    image.src = new URL(key + '-ink.webp',root).href;
    return [key,image];
  }));
  const portrait = new Image();
  portrait.src = new URL('portrait.png?v=6',root).href;
  const card = new Image();
  card.src = new URL('card.jpg',root).href;
  const faceCard= new Image();
  faceCard.src=new URL('face-card.jpg',root).href;
  const stage = new Image();
  stage.src = new URL('akkadian-royal-court.webp?v=bronze',root).href;
  const arena = {
    name:'AKKADIAN ROYAL COURT',file:stage.src,owner:id,
    theme:{title:'Akkadian Empire Anthem Instrumental Assyrian Fortress',src:new URL('akkadian-empire-anthem.mp3',root).href}
  };
  const ready = Promise.all([...Object.values(art),portrait,stage].map(image=>image.decode())).then(()=>faceCard.decode().catch(()=>{})).then(()=>true,()=>false);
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
    profiles[id]={name,home:'Salvador, Bahia · 2026',personality:'Gula sent Femur to keep time in balance until Bendita and Adewale can return to the nineteenth century.',
      win:'A roda continua.',lose:'Mais uma vez.',pitch:157};
    fighterTraits[id]={height:174,build:1,speed:4.2,tempo:1,reach:1,power:1,accent:'#b782d9'};
    fighterPlans[id]='THREE-KICK CHAINS · GROUNDED ROLLS · RASTEIRAS';
    characterMoves[id]=moves;
  }
  function connects(p,opponent,phase){
    return phase.phaseFrame>=phase.contact&&phase.phaseFrame<phase.contact+4
      &&Math.abs(p.x-opponent.x)<=phase.range;
  }
  function transition(sheet,frame,age,nextAt) {
    return age>=nextAt-2 ? [sheet+'-motion',frame] : [sheet,frame];
  }

  function attackPose(p,attackPhase){
    const attack=move(p.attack,p.attackCrouched);
    const sheet=attack.atlas;
    const elapsed=p.at-attack.start;
    if(elapsed<0)return ['idle',0];
    if(elapsed>=attack.active){
      const tail=elapsed-attack.active;
      const last=attack.phases.length>1?11:sheet==='rasteira-back'?6:5;
      return tail<3?[sheet,last]:tail<6?[sheet+'-motion',last]:[sheet,0];
    }
    const phase=attackPhase(attack,p.at);
    const age=phase.phaseFrame;
    const contactEnd=phase.contact+4;
    if(attack.phases.length>1){
      const cell=phase.cell;
      if(age<3)return transition(sheet,cell,age,3);
      if(age<phase.contact)return transition(sheet,cell+1,age,phase.contact);
      if(age<contactEnd)return [sheet,cell+2];
      return phase.phase<attack.phases.length-1?transition(sheet,cell+3,age,phase.frames):[sheet,cell+3];
    }
    if(age<3)return transition(sheet,0,age,3);
    if(sheet==='rasteira'){
      if(age<phase.contact)return transition(sheet,1,age,phase.contact);
      if(age<contactEnd)return [sheet,2];
      return [sheet,age<17?3:5];
    }
    if(age<6)return transition(sheet,1,age,6);
    if(age<phase.contact)return transition(sheet,2,age,phase.contact);
    if(age<contactEnd)return [sheet,3];
    if(age<17)return transition(sheet,4,age,17);
    return sheet==='rasteira-back'&&age>=20?[sheet,6]:
      sheet==='rasteira-back'?transition(sheet,5,age,20):[sheet,5];
  }
  function pose(p,tick,attackPhase){
    const hitAge=tick-p.hitAt;
    if(p.hp<=0||p.down>0)return ['jump-hit',hitAge<7?6:hitAge<15?7:8];
    if(p.stun>0&&!p.guardStun)return ['jump-hit',p.reaction===4?6:5];
    if(p.rollTime>0){
      const elapsed=(24-p.rollTime)*17/24;
      const forward=p.rollDirection===(p.groundRollFacing??p.dir);
      const cell=forward?Math.floor(elapsed):16-Math.floor(elapsed);
      return cell%2===0?['roll',cell/2]:['roll-motion',(cell-1)/2];
    }
    if(p.takeoff>0)return ['jump-hit',0];
    if(p.y>0)return ['jump-hit',p.vy>4?1:p.vy>-4?2:3];
    if(p.landing>0)return ['jump-hit',4];
    if(p.attack!==null)return attackPose(p,attackPhase);
    if(p.block)return ['guard',p.crouch?5:p.guardStun?7:6];
    if(p.crouch)return ['guard',4];
    return ['idle',0];
  }

  function draw(ctx,p,tick,attackPhase){
    const [sheet,frame]=pose(p,tick,attackPhase);
    const image=art[sheet];
    const columns=sheet.endsWith('-motion')?4:['guard','roll','jump-hit'].includes(sheet)?3:['a','b','x','y'].includes(sheet)?4:Math.max(1,image.naturalWidth/512);
    ctx.save();
    ctx.fillStyle='#17182370';
    ctx.beginPath();
    ctx.ellipse(p.x,592,Math.max(29,66-p.y*.12),Math.max(5,11-p.y*.03),0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,590-p.y);
    ctx.scale((sheet.startsWith('roll')?(p.groundRollFacing??p.dir):p.dir)*scale,scale);
    const correction=sheet==='jump-hit'&&frame===7 ? .90 :
      sheet==='roll'&&[0,1,3,6].includes(frame) ? .94 : 1;
    ctx.drawImage(image,(frame%columns)*512,Math.floor(frame/columns)*448,
      512,448,-256*correction,-390*correction,512*correction,448*correction);
    ctx.restore();
  }
  function face(canvas){
    if(rodaInkPortraits.drawFace(canvas,faceCard,.50,.50,.98))return true;
    const ctx=canvas.getContext('2d');
    const height=Math.min(portrait.naturalHeight,portrait.naturalWidth*canvas.height/canvas.width);
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(portrait,0,0,portrait.naturalWidth,height,0,0,canvas.width,canvas.height);
  }
  const pages=[
    {
      title:'One beat, two shores',
      alt:'A golden crack opens around Bendita in nineteenth-century Salvador and Adewale in nineteenth-century Lagos.',
      place:'Salvador and Lagos · Nineteenth century',
      line:'In Salvador, Bendita sounds the berimbau. In Lagos, Adewale’s heel strikes the earth on the same beat. A seam opens between their two shores and pulls them both into 2026.'
    },{
      title:'Gula’s charge',
      alt:'Gula and her hound stand in the Akkadian Royal Court as Femur steps through a portal to Salvador.',
      place:'The Akkadian Royal Court',
      line:'Gula: “Two lives have been pulled out of their time. I’m sending you to 2026 to hold the seam steady. Keep both roads open until they can go home.”'
    },{
      title:'Hold the middle',
      alt:'Femur braces the rift in a 2026 Salvador sawmill while Bendita and Adewale stand beside her.',
      place:'Salvador, Bahia · 2026',
      line:'Bendita: “Every time it opens, I see home for a breath.” Femur: “Then stay close. I’ll hold it until there’s time for both of you to cross.”'
    },{
      title:'Both roads home',
      alt:'Bendita returns to her nineteenth-century Salvador courtyard and Adewale returns to Lagos. Femur watches the seam close.',
      place:'Salvador, Bahia · 2026',
      line:'Femur holds the seam until Bendita steps into her own Salvador and Adewale reaches his own Lagos. Only when both are home does she let go. For the first time since she arrived, the next beat comes exactly when it should.'
    }
  ];
  const chapterLength=pages.length-1;
  let pageIndex=0,boutLabel='';

  function paintPage(index,label,destination){
    const page=pages[index];
    const source=new URL('time-'+(index+1)+'-ink.webp',root).href;
    openCoxaPage({...page,source},'FEMUR · THE BALANCE OF TIME',
      index===chapterLength?'FINAL COMIC':'PAGE '+(index+1)+' / '+chapterLength,label,destination);
    $('#storyplace').textContent=page.place;
    const caption=document.createElement('p');
    caption.className='nathan-comic-dialogue';
    caption.textContent=page.line;
    $('#story .family-comic').append(caption);
  }

  function paintChapter(){
    paintPage(pageIndex,boutLabel,'femur-comic');
    $('#storyadvance').textContent=pageIndex===chapterLength-1?'A · ENTER THE RODA':'A · NEXT PAGE';
  }

  function chapter(bout){
    pageIndex=0;
    boutLabel=bout;
    paintChapter();
  }

  function advanceChapter(){
    if(pageIndex===chapterLength-1)return false;
    pageIndex++;
    paintChapter();
    return true;
  }

  function ending(label,destination){
    paintPage(chapterLength,label,destination);
  }

  window.RODAFemur={id,card,arena,ready,install,move,connects,draw,face,chapter,advanceChapter,ending};
})();
