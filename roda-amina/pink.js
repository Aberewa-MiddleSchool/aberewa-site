'use strict';

window.RODAPinkAmina = (() => {
  const id=8;
  const title='Amina Djinn · Pink & Black';
  const root=new URL('./',document.currentScript.src);
  const width=480,height=384;
  function image(file){
    const asset=new Image();
    asset.src=new URL(file,root).href;
    return asset;
  }
  const acrobatics=image('pink-acrobatics.webp');
  const techniques=image('pink-techniques.webp');
  const portrait=image('pink-portrait.jpg');
  const ready=Promise.all([TerminalAminaPink.ready,acrobatics.decode(),techniques.decode(),portrait.decode()])
    .then(([loaded])=>loaded&&acrobatics.naturalWidth===4*width&&acrobatics.naturalHeight===5*height&&
      techniques.naturalWidth===4*width&&techniques.naturalHeight===3*height)
    .catch(()=>false);
  const cell=i=>[i%4*width,Math.floor(i/4)*height,width,height,196,358];
  const technique=(row,duration,reach)=>({
    image:techniques,rects:[0,1,2,3].map(i=>cell(row*4+i)),contact:2,duration,reach
  });
  const frames={
    ...TerminalAminaPink.frames,
    compasso:technique(0,.37,228),
    chapa:technique(1,.32,212),
    frente:technique(2,.34,207)
  };
  const buttons=['A','B','X','Y','LB','RB'];
  const steps={
    compasso:{name:'Meia-lua de compasso',level:'mid',rank:2,damage:6},
    chapa:{name:'Chapa baixa',level:'low',rank:1,damage:5},
    frente:{name:'Meia-lua de frente',level:'high',rank:2,damage:6},
    'pink-martelo':{name:'Martelo',level:'high',rank:2,damage:6},
    'pink-rasteira':{name:'Rasteira',level:'low',rank:1,damage:5,key:'rasteira'},
    'pink-bencao':{name:'Bênção',level:'mid',rank:1,damage:5}
  };
  const standing=[
    ['frente','chapa','compasso'],
    ['chapa','pink-bencao','pink-martelo'],
    ['compasso','frente','pink-rasteira'],
    ['pink-martelo','pink-rasteira','compasso'],
    ['pink-bencao','compasso','chapa'],
    ['pink-rasteira','pink-martelo','frente']
  ].map(build);
  const low=[
    ['chapa','compasso','pink-rasteira'],
    ['pink-rasteira','chapa','pink-bencao'],
    ['compasso','chapa','frente'],
    ['chapa','pink-martelo','pink-rasteira'],
    ['pink-rasteira','pink-bencao','compasso'],
    ['chapa','frente','compasso']
  ].map(build);
  let installed=false;
  let alumniMoves;

  function build(clips,slot){
    const phases=clips.map((clip,index)=>{
      const art=frames[clip];
      return {
        key:clip,clip,...steps[clip],frames:Math.round(art.duration*45),range:art.reach*.92,
        travel:0,push:index===clips.length-1?3:0,knockdown:false
      };
    });
    return {
      ...phases[0],phases,button:buttons[slot],name:phases.map(step=>step.name).join(' → '),
      start:5,active:phases.reduce((sum,step)=>sum+step.frames,0),end:10,cost:0,power:false
    };
  }

  function install(){
    profiles[id]={...profiles[AMINA_ID],name:title,home:'Cairo, Egypt',
      personality:'Amina’s pink-and-black style uses low sweeps, crescent kicks and a tucked somersault.',pitch:162};
    fighterTraits[id]={...fighterTraits[id],style:'Capoeira International'};
    fighterPlans[id]='Six three-kick chains · LT roll · Up tuck flip · no power moves';
    alumniMoves=characterMoves[id];
    characterMoves[id]=standing;
    roster[id]=[title,'Capoeira International · Cairo'];
    portraitImages[id]=portrait;
    installed=true;
  }

  const matches=fighterId=>installed&&fighterId===id;
  const plays=player=>matches(player.id)&&player.trackAthlete===undefined;
  const move=(slot,crouched)=>(crouched&&low[slot])||standing[slot];
  const frameIndex=(phase,art)=>Math.min(art.rects.length-1,Math.floor(Math.max(0,phase.phaseFrame)/phase.frames*art.rects.length));

  function strike(p,opponent,phase){
    const art=frames[phase.clip];
    const distance=(opponent.x-p.x)*p.dir;
    return distance>=0&&distance<=phase.range&&frameIndex(phase,art)===art.contact;
  }

  const rollLength=26;
  function roll(p,input,dt){
    const axis=input?.x||0;
    const direction=Math.abs(axis)>.48?Math.sign(axis):0;
    const newTap=direction&&direction!==p.pinkTapHeld;
    p.pinkTapHeld=direction;
    p.pinkTapLeft=Math.max(0,(p.pinkTapLeft||0)-dt);
    if(p.hp<=0||p.down>0||p.stun>0){
      p.rollTime=0;p.pinkTapLeft=0;
      return false;
    }
    if(!(p.rollTime>0)){
      const grounded=p.attack===null&&!inJump(p)&&!(input?.y<-.55);
      if(!grounded){p.pinkTapLeft=0;return false;}
      const doubleTap=newTap&&p.pinkTapLeft>0&&direction===p.pinkTapDirection&&!(input?.y>.55);
      if(!input?.edge?.[6]&&!doubleTap){
        if(newTap&&!(input?.y>.55)){p.pinkTapLeft=22;p.pinkTapDirection=direction;}
        return false;
      }
      p.rollTime=rollLength;p.rollDirection=direction||p.dir;p.pinkRollFacing=p.dir;
      p.pinkTapLeft=0;p.buffer=null;p.jumpBuffer=0;
      p.travelDirection=0;p.travelDistance=0;
    }
    const step=Math.min(dt,p.rollTime);
    p.x=clamp(p.x+p.rollDirection*4.7*step,100,1180);
    p.vx=0;p.block=false;p.crouch=true;
    p.jumpHeld=input?.y<-.6;
    p.moveText=p.rollDirection===p.pinkRollFacing?'FORWARD ROLL':'BACKWARD ROLL';
    p.rollTime-=step;
    return true;
  }

  function flipCell(p){
    if(p.takeoff>0)return 0;
    if(p.landing>0)return 10;
    // The shared jump starts at 14.8 and lands around -18 vertical speed.
    const progress=p.vy>=0?.5*(1-p.vy/14.8):.5-p.vy/36;
    return 1+clamp(Math.floor(progress*9),0,8);
  }

  function draw(p){
    let art=frames.idle,index=0,motionCell=null,facing=p.dir;
    if(p.hp<=0||p.down>0){
      if(p.hp>0&&p.down<7)motionCell=p.down<4?19:16;
      else{
        art=frames.fall;
        index=p.hp>0&&p.down<13?1:Math.min(3,Math.floor(Math.max(0,tick-p.hitAt)/4));
      }
    }else if(p.stun>0&&!p.guardStun){
      art=frames.hit;
    }else if(p.rollTime>0){
      facing=p.pinkRollFacing??p.dir;
      const elapsed=rollLength-p.rollTime;
      const progress=clamp(Math.floor(elapsed*6/rollLength),0,5);
      motionCell=p.rollDirection===facing?11+progress:16-progress;
    }else if(p.takeoff>0||p.y>0||p.vy||p.landing>0){
      facing=p.pinkFlipFacing??p.dir;
      motionCell=flipCell(p);
    }else if(p.block){
      motionCell=p.crouch?18:17;
    }else if(p.attack!==null){
      const attack=move(p.attack,p.attackCrouched);
      if(p.at>=attack.start&&p.at<attack.start+attack.active){
        const phase=attackPhase(attack,p.at);
        art=frames[phase.clip];
        index=frameIndex(phase,art);
      }else if(p.attackCrouched){art=frames.crouch;}
    }else if(p.crouch){
      art=frames.crouch;
    }else if(p.travelDirection){
      art=frames.walk;
      index=Math.floor((p.travelDistance||0)/14)%art.rects.length;
      if(p.travelDirection!==p.dir)index=art.rects.length-1-index;
    }

    const [x,y,w,h,px,py]=motionCell===null?art.rects[index]:cell(motionCell);
    ctx.save();
    ctx.fillStyle='#1d101580';
    ctx.beginPath();
    ctx.ellipse(p.x,592,Math.max(25,64-.2*p.y),9,0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,590-p.y);
    ctx.scale(facing,1);
    ctx.drawImage(motionCell===null?art.image:acrobatics,x,y,w,h,-px,-py,w,h);
    ctx.restore();
  }

  function face(canvas){
    const g=canvas.getContext('2d');
    g.clearRect(0,0,canvas.width,canvas.height);
    g.drawImage(portrait,44,18,172,115,0,0,canvas.width,canvas.height);
  }

  return Object.freeze({ready,install,matches,plays,move,alumniMove:slot=>alumniMoves[slot],strike,roll,draw,face});
})();
