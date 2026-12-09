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
  const walkCels=8;
  const walkStride=100;
  const portrait=load('card.jpg');
  const panels=Array.from({length:5},(_,index)=>load('panel-'+(index+1)+'.webp'));
  const ready=Promise.all([art,walk,portrait,...panels].map(image=>image.decode())).then(()=>true,()=>false);

  const punches = {
    jab:['Jab',4,137,'mid',3,10,2],
    cross:['Cross',5,154,'high',4,11,2.5],
    hook:['Hook',6,136,'high',4,11,1.5],
    uppercut:['Uppercut',7,136,'mid',5,13,1.75],
    body:['Body shot',8,146,'mid',4,10,1.75],
    overhand:['Overhand',9,171,'high',5,14,3]
  };
  const chains=[
    ['A','Glass City Rush',['jab','cross','hook'],[6,8,12]],
    ['B','Low Line',['body','body','uppercut'],[7,8,11]],
    ['X','Rocket Counter',['jab','hook','cross'],[6,9,12]],
    ['Y','Full Count',['cross','body','hook'],[7,8,13]],
    ['LB','Knockout Call',['jab','cross','overhand'],[8,11,17]],
    ['RB','Last Word',['body','uppercut','overhand'],[9,11,18]]
  ];
  const moves=chains.map(([button,signature,chain,damage],index)=>{
    const power=index>=4;
    const phases=chain.map((key,step)=>{
      const [name,pose,range,level,contact,frames,entry]=punches[key];
      return {name,key,pose,range,level,contact,frames,contactWindow:4,damage:damage[step],
        rank:power?3:2,hitStun:step===2?24:18,push:step===2?5:0,knockdown:power&&step===2,
        entry:step===0?entry:0,travel:0,visual:'punch'};
    });
    return {...phases[0],button,signature,phases,name:phases.map(hit=>hit.name).join(' → '),
      start:power?8:5,active:phases.reduce((sum,hit)=>sum+hit.frames,0),end:power?18:13,
      cost:power?35:0,power,label:power?'THREE-HIT POWER':'THREE-HIT PUNCH COMBINATION'};
  });

  let scale=1;
  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves},heatherHeight,standingPixels){
    roster[id]=[name,'University of Toledo · Bare-knuckle boxing'];
    profiles[id]={name,home,pitch:188,
      personality:'A University of Toledo cheerleader and bare-knuckle boxer on a mission trip to Bahia.',
      win:'I said I could hit.',lose:'I’ll be back on my feet.'};
    fighterTraits[id]={height:heatherHeight,build:1,speed:5.6,tempo:1,reach:1,power:1,accent:'#f0b84e'};
    fighterPlans[id]='Bare-knuckle boxing · A/B/X/Y three-hit chains · LB/RB knockout chains';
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
    if(gap<=171&&p.aiWait<=0){
      const first=p.meter>=35&&Math.random()<(normal?.55:.18)?4:0;
      requestAttack(p,first+Math.floor(Math.random()*(first?2:4)),false);
      p.aiWait=normal?30:54;
      return {x:0,y:0};
    }
    if(normal&&opponent.attack!==null&&gap<162)return {x:0,y:0,guard:true};
    return {x:gap>122?p.dir*(normal?.95:.75):0,y:0};
  }

  function frame(p,attackPhase){
    if(p.hp<=0)return 14;
    if(p.down>0)return p.down>36?13:p.down>12?14:15;
    if(p.stun>0)return p.guardStun?3:13;
    if(p.takeoff>0)return 10;
    if(p.y>0)return 11;
    if(p.landing>0)return 12;
    if(p.attack!==null){
      const move=moves[p.attack],phase=attackPhase(move,p.at);
      if(p.at<move.start)return move.power?3:0;
      if(p.at>=move.start+move.active)return 0;
      return phase.phaseFrame>=phase.contact&&phase.phaseFrame<phase.contact+phase.contactWindow
        ?phase.pose:phase.key==='body'?3:0;
    }
    return p.block||p.crouch?3:0;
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
    window.RODAAngolaSprites.draw(context,art,p,frame(p,attackPhase),scale);
  }

  function face(canvas){
    const width=portrait.naturalWidth*.76;
    const height=width*canvas.height/canvas.width;
    canvas.getContext('2d').drawImage(portrait,(portrait.naturalWidth-width)/2,portrait.naturalHeight*.12,
      width,height,0,0,canvas.width,canvas.height);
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

  window.RODAEyesland=Object.freeze({id,ready,install,portrait,face,draw,cpu,chapter,advanceChapter,
    move:(_p,index)=>moves[index],connects});
})();
