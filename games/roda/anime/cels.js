'use strict';

// Source rectangles on the two painted sheets. Last two entries are the
// planted height and lateral offset in arena pixels at 1280 x 660.
const rodaAnime=(()=>{
  const directory=new URL('.',document.currentScript.src);
  const layouts=[
    {0:[26,21,285,424,299,-29],1:[398,11,265,435,306,-20],4:[709,10,302,435,310,-39],
     5:[1080,20,310,425,295,0],6:[1458,23,269,421,290,-21],10:[8,455,298,417,304,-44],
     16:[353,454,299,418,300,0],17:[674,454,381,419,305,0],19:[1044,454,366,420,305,-21],
     20:[1430,494,315,379,258,2]},
    {21:[18,18,336,422,319,0],24:[382,15,291,424,323,-9],30:[728,36,284,403,299,-2],
     31:[1077,36,299,405,303,1],32:[1436,42,294,399,294,2],33:[8,458,305,418,307,1],
     35:[394,454,281,425,304,17],41:[726,454,302,425,301,0],42:[1074,460,308,418,291,5]}
  ];
  const models=new Map();
  const scratch=document.createElement('canvas');
  const brush=scratch.getContext('2d',{willReadFrequently:true});
  const makeSurface=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  // Each fighter has a single paint box sampled from her new ginga cel.
  // Reserve the darkest ink and highest lights, then learn the costume,
  // hair and skin tones once. Never recompute colors from a moving pose.
  function makePaint(sheet){
    const raw=sheet.getContext('2d').getImageData(0,0,sheet.width,sheet.height).data;
    const samples=new Map();
    for(let i=0;i<raw.length;i+=16){
      if(raw[i+3]<225)continue;
      const rgb=(raw[i]>>4)*256+(raw[i+1]>>4)*16+(raw[i+2]>>4);
      samples.set(rgb,(samples.get(rgb)||0)+1);
    }
    const bins=[...samples].map(([c,n])=>[(c>>8)*16+8,((c>>4)&15)*16+8,(c&15)*16+8,n,Infinity]);
    const pens=[[20,12,32],[255,242,211]];
    while(pens.length<38&&pens.length<bins.length){
      const pen=pens[pens.length-1];
      let winner=0,score=-1;
      for(const bin of bins){
        const dist=(bin[0]-pen[0])**2+(bin[1]-pen[1])**2+(bin[2]-pen[2])**2;
        bin[4]=Math.min(dist,bin[4]);
        const weight=bin[4]*Math.sqrt(bin[3]);
        if(weight>score){winner=bin;score=weight;}
      }
      pens.push(winner.slice(0,3));
    }
    const table=new Uint32Array(32768);
    return (r,g,b)=>{
      const key=((r>>3)<<10)|((g>>3)<<5)|(b>>3);
      if(table[key])return table[key];
      let best=Infinity,ink;
      for(const p of pens){
        const d=(r-p[0])**2+1.3*(g-p[1])**2+(b-p[2])**2;
        if(d<best){best=d;ink=p;}
      }
      return table[key]=ink[0]*65536+ink[1]*256+ink[2];
    };
  }
  async function load(layout,index){
    const art=new Image();
    art.src=new URL('ginga-'+(index+1)+'.webp',directory).href;
    await art.decode();
    for(const [key,[x,y,w,h,size,offset]] of Object.entries(layout)){
      const id=Number(key),cel=makeSurface(w,h),g=cel.getContext('2d');
      // The edge of Prisma’s cape curves around Coxa’s boot on sheet one.
      if(id===17||id===19){
        g.beginPath();
        const outer=id===17?-1:w+1;
        g.moveTo(outer,0);
        for(const [u,v] of [[1056,453],[1055,672],[1027,696],[1027,800],[1055,822],[1055,875]])g.lineTo(u-x,v-y);
        g.lineTo(outer,h);g.closePath();g.clip();
      }
      g.drawImage(art,x,y,w,h,0,0,w,h);
      models.set(id,{cel,paint:makePaint(cel),size,offset,frames:new Map()});
    }
  }
  const ready=Promise.allSettled(layouts.map(load));
  const keys=new WeakMap();
  let serial=0;
  // Build transparent action cels from the authored pose masks. Inked
  // contours survive the reduction of printed dots into solid paint shapes.
  function action(model,source,x,y,w,h){
    if(!keys.has(source))keys.set(source,++serial);
    const key=[keys.get(source),x,y,w,h].join('/');
    const cached=model.frames.get(key);
    if(cached)return cached;
    const width=Math.ceil(w),height=Math.ceil(h);
    if(width<1||height<1||width*height>1400000||!source.naturalWidth)return null;
    scratch.width=width;scratch.height=height;
    brush.drawImage(source,x,y,w,h,0,0,width,height);
    const pixels=brush.getImageData(0,0,width,height),a=pixels.data;
    const out=brush.createImageData(width,height),b=out.data;
    const stride=4*width,paint=model.paint;
    for(let i=0;i<a.length;i+=4){
      if(a[i+3]<18)continue;
      let r=a[i],g=a[i+1],blue=a[i+2];
      const edge=i<stride||i>=a.length-stride||i%stride===0||i%stride===stride-4;
      if(!edge&&r+g+blue>145){
        let n=3,red=3*r,green=3*g,indigo=3*blue;
        for(let k=0;k<4;k++){
          const j=i+(k===0?-4:k===1?4:k===2?stride:-stride);
          if(a[j+3]<128||Math.abs(r-a[j])+Math.abs(g-a[j+1])+Math.abs(blue-a[j+2])>162)continue;
          red+=a[j];green+=a[j+1];indigo+=a[j+2];n++;
        }
        r=red/n;g=green/n;blue=indigo/n;
      }
      const color=r+g+blue<105?0x150e22:paint(r,g,blue);
      b[i]=color>>16;b[i+1]=(color>>8)&255;b[i+2]=color&255;b[i+3]=a[i+3];
    }
    const cel=makeSurface(width,height);
    cel.getContext('2d').putImageData(out,0,0);
    if(model.frames.size>=48)model.frames.delete(model.frames.keys().next().value);
    model.frames.set(key,cel);
    return cel;
  }
  let lastPair='';
  function draw(p,render){
    const model=models.get(p.id);
    if(!model)return render(p);
    const pair=chosen.join('/');
    if(pair!==lastPair){
      lastPair=pair;
      for(const [id,m] of models)if(!chosen.includes(id))m.frames.clear();
    }
    const still=p.hp>0&&p.attack===null&&!p.block&&!p.crouch&&!p.travelDirection&&
      !p.takeoff&&!p.landing&&!p.y&&!p.down&&!p.stun&&!p.rollTime&&!p.flipTime&&!p.handspringTime;
    if(still){
      const {cel,size,offset}=model,w=cel.width*size/cel.height;
      ctx.save();ctx.translate(p.x,590);ctx.scale(p.dir,1);
      ctx.fillStyle='#1d0c2466';ctx.beginPath();ctx.ellipse(0,2,Math.min(102,w*.43),12,0,0,7);ctx.fill();
      ctx.drawImage(cel,offset-w/2,-size+3,w,size);ctx.restore();
      if(p.combo>=2&&p.comboTimer>0)text(p.combo+' HIT',p.x,205,34,'#ffdb6e','center');
      return;
    }
    // Limit cel substitution to this fighter's own atlas draw calls.
    const native=ctx.drawImage;
    ctx.drawImage=function(source,...rect){
      if(rect.length===8){
        const cel=action(model,source,...rect.slice(0,4));
        if(cel)return native.call(this,cel,...rect.slice(4));
      }
      return native.call(this,source,...rect);
    };
    try{render(p);}finally{ctx.drawImage=native;}
  }
  return {ready,draw};
})();
