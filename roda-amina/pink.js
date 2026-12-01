'use strict';

window.RODAPinkAmina = (() => {
  const id=8;
  const title='Amina Djinn · Pink & Black';
  const root=new URL('./',document.currentScript.src);
  const defense=new Image();
  defense.src=new URL('pink-defense.webp',root).href;
  const portrait=new Image();
  portrait.src=new URL('pink-portrait.jpg',root).href;
  const ready=Promise.all([TerminalAminaPink.ready,defense.decode(),portrait.decode()])
    .then(([loaded])=>loaded&&defense.naturalWidth===1920&&defense.naturalHeight===1104)
    .catch(()=>false);
  const buttons=['A','B','X','Y','LB','RB'];
  const steps={
    'pink-hop':{name:'Hop kick',level:'mid',rank:1,damage:7},
    'pink-high-hop':{name:'High hop kick',level:'high',rank:2,damage:8},
    'pink-martelo':{name:'Martelo',level:'high',rank:2,damage:8},
    'pink-rasteira':{name:'Rasteira',level:'low',rank:1,damage:6,key:'rasteira'},
    'pink-bencao':{name:'Bênção',level:'mid',rank:1,damage:7}
  };
  const standing=TerminalAminaPink.standing.concat(TerminalAminaPink.shoulders).map(build);
  const low=TerminalAminaPink.crouching.map(build);
  let installed=false;
  let alumniMoves;

  function build(clips,slot){
    const phases=clips.map((clip,index)=>{
      const art=TerminalAminaPink.frames[clip];
      return {
        key:clip,clip,...steps[clip],frames:Math.round(art.duration*45),range:art.reach*.89,
        travel:0,push:index===clips.length-1?3:0,knockdown:false
      };
    });
    return {
      ...phases[0],phases,button:buttons[slot],name:phases.map(step=>step.name).join(' → '),
      start:6,active:phases.reduce((sum,step)=>sum+step.frames,0),end:10,cost:0,power:false
    };
  }

  function install(){
    profiles[id]={...profiles[AMINA_ID],name:title,home:'Cairo, Egypt',
      personality:'Amina’s pink-and-black fighting style pairs compact hop kicks with low sweeps.',pitch:162};
    fighterTraits[id]={...fighterTraits[id],style:'Capoeira International'};
    fighterPlans[id]='A / LB: Martelo → Rasteira · B / Y: hop kicks · six combinations · no power moves';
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
    const art=TerminalAminaPink.frames[phase.clip];
    const distance=(opponent.x-p.x)*p.dir;
    return distance>=0&&distance<=phase.range&&frameIndex(phase,art)===art.contact;
  }

  function draw(p){
    const frames=TerminalAminaPink.frames;
    let art=frames.idle,index=0,lift=0,defenseFrame=null;
    if(p.hp<=0||p.down>0){
      art=frames.fall;
      index=p.hp>0&&p.down<13?1:Math.min(3,Math.floor(Math.max(0,tick-p.hitAt)/4));
    }else if(p.stun>0&&!p.guardStun){
      art=frames.hit;
    }else if(p.rollTime>0){
      const progress=Math.min(3,Math.floor((24-p.rollTime)/6));
      defenseFrame=p.rollDirection===p.dir?8+progress:11-progress;
    }else if(p.takeoff>0||p.y>0||p.vy||p.landing>0){
      defenseFrame=p.takeoff>0?3:p.landing>0?7:p.vy>5?4:p.vy>-4?5:6;
    }else if(p.block){
      defenseFrame=p.crouch?2:1;
    }else if(p.attack!==null){
      const attack=move(p.attack,p.attackCrouched);
      if(p.at>=attack.start&&p.at<attack.start+attack.active){
        const phase=attackPhase(attack,p.at);
        art=frames[phase.clip];
        index=frameIndex(phase,art);
        lift=art.lift?.[index]||0;
        if(art.lift&&index===art.rects.length-1){art=frames.land;index=0;}
      }else if(p.attackCrouched){art=frames.crouch;}
    }else if(p.crouch){
      art=frames.crouch;
    }else if(p.travelDirection){
      art=frames.walk;
      index=Math.floor((p.travelDistance||0)/14)%art.rects.length;
      if(p.travelDirection!==p.dir)index=art.rects.length-1-index;
    }

    const [x,y,w,h,px,py]=defenseFrame===null?art.rects[index]:
      [defenseFrame%4*480,Math.floor(defenseFrame/4)*368,480,368,186,350];
    ctx.save();
    ctx.fillStyle='#1d101580';
    ctx.beginPath();
    ctx.ellipse(p.x,592,Math.max(25,64-.2*(p.y+lift)),9,0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,590-p.y-lift);
    ctx.scale(p.dir,1);
    ctx.drawImage(defenseFrame===null?art.image:defense,x,y,w,h,-px,-py,w,h);
    ctx.restore();
  }

  function face(canvas){
    const g=canvas.getContext('2d');
    g.clearRect(0,0,canvas.width,canvas.height);
    g.drawImage(portrait,44,18,172,115,0,0,canvas.width,canvas.height);
  }

  return Object.freeze({ready,install,matches,plays,move,alumniMove:slot=>alumniMoves[slot],strike,draw,face});
})();
