/* Keisha Ellis • Toledo, Ohio. The planted cel never advances on the idle clock. */
const keisha = (() => {
  'use strict';
  const id=43, name='Keisha Ellis', home='Toledo, Ohio';
  const root=new URL('.',document.currentScript.src);
  const asset=file=>new URL(file,root).href;
  const sprites=window.RODAAngolaSprites;
  const arena={name:'KEISHA’S LIVING ROOM · TOLEDO, OHIO',owner:id,file:asset('../anime/arenas/28.webp')};
  const traversal={duration:32,distance:180,backwardDistance:156,evasion:'low',
    defaultMovement:false,forward:'AÚ',backward:'AÚ DE VOLTA'};

  // Atlas coordinates and the weight-bearing pivot in the original sheet.
  // Each sheet uses one fixed pixel scale, including airborne and floor poses.
  function sheet(file,scale,cells){
    const image=new Image();
    image.src=asset(file);
    return {image,scale,cells};
  }
  const motion=sheet('motion.webp',.91,[
    [35,7,324,349,182,349], [412,7,273,350,545,350],
    [771,15,270,338,914,346], [1107,64,303,292,1250,350],
    [43,361,298,364,191,719], [403,424,255,296,543,713],
    [761,357,271,265,897,615], [1127,442,292,280,1270,715],
    [7,731,306,342,201,1066], [339,932,386,126,534,1051],
    [741,839,324,199,895,1031], [1067,778,374,290,1260,1061]
  ]);
  // Each technique has a loaded position followed by a contact drawing.
  const kicks=sheet('kicks.webp',.99,[
    [48,2,208,358,174,353], [373,4,335,355,487,352],
    [771,3,257,354,879,350], [1099,7,300,351,1208,351],
    [54,424,240,255,176,672], [355,432,356,240,495,665],
    [742,363,251,346,879,702], [1080,363,355,347,1209,703],
    [30,732,269,345,179,1070], [356,718,323,360,472,1071],
    [738,792,256,269,854,1054], [1045,742,391,319,1227,1054]
  ]);
  const cartwheel=sheet('au.webp',.94,[
    [42,0,255,358,157,352], [368,44,348,313,494,350],
    [725,39,355,316,882,348], [1115,46,297,312,1274,351],
    [38,371,275,346,171,710], [389,363,299,352,519,708],
    [720,434,368,281,904,708], [1094,401,346,311,1260,705],
    [8,783,335,288,194,1064], [398,780,286,294,524,1067],
    [771,765,282,312,901,1070], [1111,745,300,335,1257,1073]
  ]);
  const ready=Promise.all([motion,kicks,cartwheel].map(s=>s.image.decode())).then(()=>true,error=>{
    console.error('Keisha’s artwork could not load',error);
    return false;
  });
  const techniques=[
    ['Bênção','bencao','mid',204],
    ['Meia-lua de frente','frente','high',195],
    ['Rasteira','rasteira','low',199],
    ['Chapa lateral','chapa','mid',207],
    ['Queixada','queixada','high',194],
    ['Meia-lua de compasso','compasso','high',201]
  ];
  const chains=[[0,4,3],[1,3,5],[2,0,2],[3,1,4],[4,2,5],[0,5,3]];
  const moves=chains.map((chain,slot)=>{
    const phases=chain.map((index,i)=>{
      const [name,key,level,range]=techniques[index];
      const last=i===chain.length-1;
      return {name,key,level,range,index,pose:index,frames:last?17:14,contact:last?6:5,contactWindow:5,
        damage:last?5:4,rank:last?3:2,travel:i===0?1.05:.42,push:last?5:0,hitStun:last?20:17,
        knockdown:last&&(level==='low'||slot>=4),visual:level==='low'?'sweep':'kick'};
    });
    return {...phases[0],phases,button:['A','B','X','Y','LB','RB'][slot],
      name:phases.map(m=>m.name).join(' → '),label:'THREE-HIT COMBINATION',
      start:5,active:phases.reduce((n,m)=>n+m.frames,0),end:slot>=4?12:9,cost:0};
  });

  function pose(p,tick,attackPhase){
    if(p.down>0||p.hp<=0){
      if(tick-p.hitAt<8)return [motion,8];
      if(p.hp>0&&p.down<12)return [motion,p.down<6?3:10];
      return [motion,9];
    }
    if(p.stun>0)return [motion,p.guardStun?(p.crouch?3:4):8];
    if(p.rollTime>0){
      const frame=Math.min(11,Math.floor(12*(1-p.rollTime/traversal.duration)));
      return [cartwheel,p.rollDirection===p.groundRollFacing?frame:11-frame];
    }
    if(p.takeoff>0)return [motion,5];
    if(p.y>0)return [motion,6];
    if(p.landing>0)return [motion,7];
    if(p.attack!==null){
      const move=moves[p.attack];
      if(p.at<move.start-2)return [motion,11];
      if(p.at>=move.start+move.active)return [motion,p.at<move.start+move.active+4?2:0];
      const m=attackPhase(move,p.at);
      const strike=m.phaseFrame>=m.contact&&m.phaseFrame<m.contact+m.contactWindow;
      if(m.phaseFrame>=m.frames-2)return [motion,m.level==='low'?3:2];
      return [kicks,m.index*2+(strike?1:0)];
    }
    if(p.crouch)return [motion,3];
    if(p.block)return [motion,4];
    if(p.travelDirection)return [motion,[1,2,11,2][Math.floor(p.travelDistance/26)%4]];
    return [motion,0];
  }
  function draw(ctx,p,tick,attackPhase){
    const [atlas,index]=pose(p,tick,attackPhase);
    const [x,y,w,h,pivot,floor]=atlas.cells[index];
    const lift=Math.max(0,p.y);
    ctx.save();
    ctx.fillStyle='#160f2666';
    ctx.beginPath();
    ctx.ellipse(p.x,592,Math.max(38,92-lift*.23),Math.max(5,12-lift*.03),0,0,Math.PI*2);
    ctx.fill();
    ctx.translate(p.x,592-lift);
    ctx.scale((p.groundRollFacing??p.dir)*atlas.scale,atlas.scale);
    ctx.drawImage(atlas.image,x,y,w,h,x-pivot,y-floor,w,h);
    ctx.restore();
  }
  function install({roster,profiles,fighterTraits,fighterPlans,characterMoves,groundedAtlasFighters,portraitImages}){
    roster[id]=[name,'Capoeira Angola · Toledo, Ohio'];
    profiles[id]={name,home,age:26,pitch:189,
      personality:'A former cheerleader and spotter, Keisha teaches Capoeira Angola in the living room she cleared for her Toledo roda.',
      win:'Take it from the top. This time you lead.',lose:'You caught me counting. Again?'};
    fighterTraits[id]={height:174,build:1,speed:5.7,tempo:1,reach:1,power:1,accent:'#ffcc37',style:'Capoeira Angola'};
    fighterPlans[id]='TOLEDO, OHIO · CAPOEIRA ANGOLA · AGE 26';
    characterMoves[id]=moves;
    portraitImages[id]=rodaInkPortraits.portrait(id);
    groundedAtlasFighters.set(id,{draw,traversal,move:(_,slot)=>moves[slot],connects:sprites.connects,
      face:canvas=>rodaInkPortraits.face(canvas,id)});
  }
  return Object.freeze({id,name,arena,install,ready});
})();
