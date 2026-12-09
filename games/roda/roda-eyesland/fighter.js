(() => {
  'use strict';

  const id=41;
  const name='Eyesland Shabazz';
  const home='Toledo, Ohio · visiting Salvador, Bahia, Brasil';
  const university='Universidade da Baía do Sol · Salvador, Bahia';
  const root=new URL('.',document.currentScript.src);
  const asset=file=>new URL(file,root).href;
  function load(file){
    const image=new Image();
    image.src=asset(file);
    return image;
  }
  const art=load('combat.webp');
  const walk=load('walk.webp');
  const footworkPunches=load('footwork-punches.webp');
  const walkCels=8;
  const walkStride=100;
  const portrait=load('front-card.jpg');
  const stage=load('empty-gym.webp');
  const arena=Object.freeze({name:'EMPTY BOXING GYM · SALVADOR',file:stage.src,owner:id,paintedRoda:true});
  const panels=Array.from({length:5},(_,index)=>load('panel-'+(index+1)+'.webp'));
  const ready=Promise.all([art,walk,footworkPunches,portrait,stage,...panels].map(image=>image.decode())).then(()=>true,()=>false);

  const punches={
    jab:['Jab',4,164,'mid',3,10,3.8],
    cross:['Cross',5,177,'high',4,11,3],
    hook:['Hook',6,152,'high',4,11,2],
    uppercut:['Uppercut',7,150,'mid',5,13,2.5],
    body:['Body shot',8,164,'mid',4,10,2.4],
    overhand:['Overhand',9,185,'high',5,14,3],
    lunge:['Lunge straight',2,175,'mid',6,14,5.9],
    lowJab:['Crouching jab',5,164,'mid',4,11,2.4],
    lowCross:['Crouching cross',6,177,'mid',5,12,2.4],
    lowHook:['Body hook',7,145,'low',5,12,2],
    rising:['Rising uppercut',9,151,'mid',5,13,2.6]
  };
  const standing=[
    ['A','Lunge punch combo',['lunge','jab','cross'],[7,8,12]],
    ['B','Uppercut to jab',['uppercut','jab'],[12,14]],
    ['X','Rocket Counter',['jab','hook','cross'],[6,9,12]],
    ['Y','Full Count',['cross','body','hook'],[7,8,13]],
    ['LB','Knockout Call',['jab','cross','overhand'],[8,11,17]],
    ['RB','Last Word',['body','uppercut','overhand'],[9,11,18]]
  ];
  const crouching=[
    ['↓ + A','Low Line',['lowJab','lowCross','lowHook'],[6,8,12]],
    ['↓ + B','Body hook to uppercut',['lowHook','rising'],[11,15]],
    ['↓ + X','Crouching jab to uppercut',['lowJab','rising'],[10,16]],
    ['↓ + Y','Crouching cross combo',['lowCross','lowJab','lowHook'],[7,8,13]]
  ];
  function buildMoves(definitions,low=false){
    return definitions.map(([button,signature,chain,damage],index)=>{
      const power=!low&&index>=4;
      const phases=chain.map((key,step)=>{
        const [name,pose,range,level,contact,frames,entry]=punches[key];
        const last=step===chain.length-1;
        return {name,key,pose,range,level,contact:contact+1,frames:frames+2,contactWindow:5,damage:damage[step],
          rank:power?3:2,hitStun:last?24:18,push:last?5:0,knockdown:power&&last,
          entry:step===0||(index===0&&!power&&!low&&step===1)?entry:0,travel:0,visual:'punch'};
      });
      return {...phases[0],button,signature,phases,crouching:low,name:phases.map(hit=>hit.name).join(' → '),
        start:power?9:6,active:phases.reduce((sum,hit)=>sum+hit.frames,0),end:power?19:14,
        cost:power?35:0,power,label:power?'THREE-HIT POWER':chain.length+'-HIT PUNCH COMBINATION'};
    });
  }
  const moves=buildMoves(standing);
  const lowMoves=buildMoves(crouching,true);
  const movesForCard=moves.concat(lowMoves);
  const move=(p,index)=>(p.attackCrouched&&lowMoves[index])||moves[index];

  let scale=1;
  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves},heatherHeight,standingPixels){
    roster[id]=[name,'University of Toledo · Bare-knuckle boxing'];
    profiles[id]={name,home,pitch:188,
      personality:'A University of Toledo cheerleader and bare-knuckle boxer on a mission trip to Bahia.',
      win:'I said I could hit.',lose:'I’ll be back on my feet.'};
    fighterTraits[id]={height:heatherHeight,build:1,speed:5.6,tempo:1,reach:1,power:1,accent:'#f0b84e'};
    fighterPlans[id]='Bare-knuckle boxing · Lunge, uppercut and crouching combos';
    characterMoves[id]=moves;
    scale=standingPixels/303;
  }

  function connects(player,opponent,hit){
    return hit.phaseFrame>=hit.contact&&hit.phaseFrame<hit.contact+hit.contactWindow&&
      Math.abs(opponent.x-player.x)<=hit.range;
  }

  function cpu(p,opponent,dt,normal,requestAttack){
    p.aiWait-=dt;
    const gap=Math.abs(p.x-opponent.x);
    if(p.attack!==null||p.stun>0||p.down>0)return {x:0,y:0};
    if(gap>165&&gap<=206&&p.aiWait<=0){
      requestAttack(p,0,false);
      p.aiWait=normal?30:54;
      return {x:0,y:0};
    }
    if(gap<=165&&p.aiWait<=0){
      const first=p.meter>=35&&Math.random()<(normal?.55:.18)?4:0;
      requestAttack(p,first+Math.floor(Math.random()*(first?2:4)),false);
      p.aiWait=normal?30:54;
      return {x:0,y:0};
    }
    if(normal&&opponent.attack!==null&&gap<162)return {x:0,y:0,guard:true};
    return {x:gap>122?p.dir*(normal?.95:.75):0,y:0};
  }

  function frame(p){
    if(p.hp<=0)return 14;
    if(p.down>0)return p.down>36?13:p.down>12?14:15;
    if(p.stun>0)return p.guardStun?3:13;
    if(p.takeoff>0)return 10;
    if(p.y>0)return 11;
    if(p.landing>0)return 12;
    return p.block||p.crouch?3:0;
  }

  function punchFrame(base,t,attackPhase){
    if(t<base.start)return base.crouching?[footworkPunches,4]:base.key==='lunge'?[footworkPunches,0]:[art,base.power?3:0];
    if(t>=base.start+base.active){
      if(base.crouching)return [footworkPunches,t<base.start+base.active+5?11:4];
      return [art,0];
    }

    const hit=attackPhase(base,t);
    const contact=hit.phaseFrame>=hit.contact&&hit.phaseFrame<hit.contact+hit.contactWindow;
    if(hit.key==='lunge')return [footworkPunches,hit.phaseFrame<hit.contact?1:contact?2:3];
    if(base.crouching){
      if(contact)return [footworkPunches,hit.pose];
      return [footworkPunches,hit.phaseFrame<hit.contact?(hit.key==='lowHook'||hit.key==='rising'?8:4):hit.key==='lowHook'?10:11];
    }
    return [art,contact?hit.pose:hit.key==='body'?3:0];
  }

  function draw(context,p,tick,attackPhase){
    const moving=p.hp>0&&p.down<=0&&p.stun<=0&&p.attack===null&&p.y===0&&
      p.takeoff<=0&&p.landing<=0&&!p.crouch&&p.travelDirection;
    if(moving){
      const step=Math.floor(p.travelDistance*walkCels/walkStride)%walkCels;
      const cel=p.travelDirection===p.dir?step:walkCels-1-step;
      window.RODAAngolaSprites.draw(context,walk,p,cel,scale);
      return;
    }
    const attacking=p.hp>0&&p.down<=0&&p.stun<=0&&p.takeoff<=0&&p.y===0&&p.landing<=0&&p.attack!==null;
    const [sheet,cel]=attacking?punchFrame(move(p,p.attack),p.at,attackPhase):[art,frame(p)];
    window.RODAAngolaSprites.draw(context,sheet,p,cel,scale);
  }

  function face(canvas){
    return rodaInkPortraits.drawFace(canvas,portrait,.50,.215,.48);
  }

  const impactBuffers=new WeakMap();
  function impact(context,rank){
    let buffers=impactBuffers.get(context);
    if(!buffers){
      buffers=new Map();
      impactBuffers.set(context,buffers);
    }
    const heavy=rank>=3;
    if(!buffers.has(heavy)){
      const rate=context.sampleRate;
      const buffer=context.createBuffer(1,Math.round(rate*(heavy?.205:.155)),rate);
      const samples=buffer.getChannelData(0);
      let seed=9127,previous=0,peak=0;
      for(let i=0;i<samples.length;i++){
        const t=i/rate;
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const noise=seed/2147483648-1;
        const crack=(noise-previous*.85)*Math.exp(-t*300)*.66;
        previous=noise;
        const pitch=heavy?93:119;
        const thud=Math.sin(2*Math.PI*(pitch*t+1.4*(1-Math.exp(-t*42))))*Math.exp(-t*(heavy?31:38));
        const snap=Math.sin(2*Math.PI*832*t)*Math.exp(-t*115)*.31;
        samples[i]=(crack+thud*.85+snap)*Math.min(1,t*1600);
        peak=Math.max(peak,Math.abs(samples[i]));
      }
      const gain=(heavy?.96:.82)/peak;
      for(let i=0;i<samples.length;i++)samples[i]*=gain;
      buffers.set(heavy,buffer);
    }
    const source=context.createBufferSource();
    source.buffer=buffers.get(heavy);
    source.connect(context.destination);
    source.start();
  }

  const pages=[
    {
      title:'A visitor from Toledo',
      alt:['Eyesland jogs past a Brazilian university building.','She slows and sees Mestre Maré practicing inside the studio.'],
      captions:[
        'Eyesland Shabazz, a University of Toledo cheerleader from Toledo, Ohio, is in Brasil on a mission trip. She goes for a jog near the Universidade da Baía do Sol, where Mestre Maré is staying.',
        'Through an open door she sees Maré practicing alone. Eyesland slows to a stop, then walks into the studio.'
      ]
    },{
      title:'Inside the roda',
      alt:['Maré greets Eyesland as she steps into the studio.','Maré laughs and explains the roda and Capoeira Angola.'],
      captions:[
        '“Can I help you, ma’am?” Maré asks. Eyesland looks around. “So this some kinda karate?”',
        'Maré laughs. “Not quite. Right now you’re in the roda circle. This is Capoeira Angola. Come join us tomorrow and Monday for our community exercise.”'
      ]
    },{
      title:'Stick to boxing',
      alt:['Eyesland laughs and walks out of Maré’s studio.'],
      captions:['Eyesland laughs. “Naw, I’d rather stick to knocking bitches out.” She walks out.']
    }
  ];
  let current=0;
  let label='';
  let opponent='';
  function paint(){
    const {title,alt,captions}=pages[current];
    const chapter='EYESLAND SHABAZZ · '+(current+1)+' / '+pages.length;
    if(captions.length===1){
      openCoxaPage({title,alt:alt[0],source:panels[current*2].src},chapter,'NEXT: '+opponent,label,'eyesland-comic');
      const caption=document.createElement('p');
      caption.className='nathan-comic-dialogue';
      caption.textContent=captions[0];
      document.querySelector('#story .family-comic').append(caption);
      document.getElementById('storyplace').textContent=university;
    }else{
      openShortChapter(title,university,captions.map((caption,index)=>[panels[current*2+index].src,caption]),
        chapter,'NEXT: '+opponent,label,'eyesland-comic');
      document.querySelectorAll('#story .roda-story-art').forEach((image,index)=>{image.alt=alt[index];});
    }
    if(current===pages.length-1)document.getElementById('storyadvance').textContent='A · ENTER THE RODA';
  }
  function chapter(bout,next){
    current=0;
    label=bout;
    opponent=next;
    paint();
  }
  function advanceChapter(){
    if(current+1>=pages.length)return false;
    current++;
    paint();
    return true;
  }

  window.RODAEyesland=Object.freeze({id,ready,install,portrait,arena,face,draw,impact,cpu,chapter,advanceChapter,
    move,movesForCard,connects});
})();
