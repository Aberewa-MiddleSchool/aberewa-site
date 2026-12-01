'use strict';
// Original, synthesized Egyptian-inspired percussion and instrumental loops.
// No recorded music, network service, or external samples are required.
const CairoBeats=(()=>{
  const grooves=[
    {name:'Baladi-inspired',bpm:106,drum:'D.D.T...D.T.T...',notes:[0,0,1,3,5,3,1,0],root:146.83},
    {name:'Maqsoum-inspired',bpm:124,drum:'D.T.D.T...T.D.T.',notes:[0,3,1,0,5,3,6,5],root:164.81},
    {name:'Saidi-inspired',bpm:116,drum:'D.T.D.D.T...T...',notes:[0,5,3,1,0,1,3,0],root:130.81},
    {name:'Malfuf-inspired',bpm:140,drum:'D.....T.....T...',notes:[0,1,3,5,3,6,5,1],root:146.83}
  ];
  const cache=new Map(), rate=22050, TAU=Math.PI*2;
  const scale=[0,1,4,5,7,8,10];
  function choose(previous,random=Math.random){
    const options=[0,1,2,3,4].filter(i=>i!==previous);
    return options[Math.min(options.length-1,Math.floor(random()*options.length))];
  }
  function render(index){
    const g=grooves[index-1];if(!g)throw new Error('Unknown beat');
    const beat=60/g.bpm, step=beat/4, bars=8, len=Math.round(bars*16*step*rate);
    const samples=new Float32Array(len);
    let seed=123456789+index*104729;
    const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296*2-1;};
    function voice(start,duration,fn){
      const begin=Math.round(start*rate),count=Math.ceil(duration*rate);
      for(let i=0;i<count;i++){const t=i/rate;samples[(begin+i)%len]+=fn(t,i);}
    }
    function dum(at,volume){
      voice(at,.28,t=>volume*(Math.sin(TAU*(63*t+5.5*(1-Math.exp(-30*t))))*.87+random()*.13*Math.exp(-55*t))*Math.exp(-t*15)*Math.min(1,t*400));
    }
    function tak(at,volume){
      voice(at,.115,t=>volume*(random()*.58+Math.sin(TAU*820*t)*.22+Math.sin(TAU*1260*t)*.2)*Math.exp(-t*36)*Math.min(1,t*600));
    }
    function riq(at,volume){
      let last=0;
      voice(at,.095,t=>{const n=random(),high=(n-last)*.6;last=n;return volume*(high+.28*Math.sin(TAU*4300*t))*Math.exp(-t*31)*Math.min(1,t*1000);});
    }
    function pluck(at,hz,volume,duration){
      voice(at,duration,t=>{const a=TAU*hz*t;return volume*(Math.sin(a+.13*Math.sin(2*a))+.45*Math.sin(2*a)+.22*Math.sin(3*a)+.08*Math.sin(5*a))*Math.exp(-t*8)*Math.min(1,t*300);});
    }
    for(let bar=0;bar<bars;bar++){
      for(let k=0;k<16;k++){
        const at=(bar*16+k)*step, stroke=g.drum[k];
        if(stroke==='D')dum(at,k===0?.31:.25);
        if(stroke==='T')tak(at,.19);
        if(k%2===0||((bar+k)%5===0))riq(at,k%4===0?.10:.055);
        if((bar%2===1)&&k===15)tak(at,.10);
        if(k%4===0){
          const n=g.notes[(bar*4+k/4)%g.notes.length],hz=g.root*2**(scale[n]/12);
          pluck(at,hz*(bar%4===3?2:1),.10,beat*.9);
        }
        if(k===0||k===8)pluck(at,g.root/2,.14,beat*1.6);
        if(k===10&&bar%2===1)pluck(at,g.root*2**(scale[g.notes[(bar+2)%8]]/12)*2,.065,beat*.55);
      }
    }
    const bytes=new ArrayBuffer(44+len*2),v=new DataView(bytes);
    const str=(at,s)=>{for(let i=0;i<s.length;i++)v.setUint8(at+i,s.charCodeAt(i));};
    str(0,'RIFF');v.setUint32(4,36+len*2,true);str(8,'WAVE');str(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);str(36,'data');v.setUint32(40,len*2,true);
    for(let i=0;i<len;i++)v.setInt16(44+2*i,Math.round(Math.tanh(samples[i]*1.55)*30000),true);
    return new Blob([bytes],{type:'audio/wav'});
  }
  function source(index){
    if(index===0)return 'stage-music.mp3';
    if(!cache.has(index))cache.set(index,URL.createObjectURL(render(index)));
    return cache.get(index);
  }
  function name(index){return index===0?'Original stage music':grooves[index-1].name;}
  return Object.freeze({choose,render,source,name});
})();
