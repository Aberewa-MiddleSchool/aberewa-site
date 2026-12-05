(() => {
  'use strict';

  const width = 448, height = 352, columns = 6;
  const anchorX = 184, anchorY = 320;

  function cell(context, atlas, frame) {
    context.drawImage(atlas, frame%columns*width, Math.floor(frame/columns)*height,
      width,height,-anchorX,-anchorY,width,height);
  }

  function draw(context, atlas, player, frame, scale, rollFacing) {
    const lift = Math.max(0,player.y);
    context.save();
    context.fillStyle = '#10190f66';
    context.beginPath();
    context.ellipse(player.x,592,Math.max(24,66-lift*.13)*scale,Math.max(5,10-lift*.035),0,0,Math.PI*2);
    context.fill();
    context.translate(player.x,590-lift);
    const facing = player.rollTime>0 ? (rollFacing??player.dir) : player.dir;
    context.scale(facing*scale,scale);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = 'high';
    cell(context,atlas,frame);
    context.restore();
  }

  function heelGlow(context, player, x, y, energy) {
    const cx=player.x+player.dir*(x-anchorX);
    const cy=590-player.y+y-anchorY;
    const radius=22;
    const light=context.createRadialGradient(cx,cy,0,cx,cy,radius);
    light.addColorStop(0,'#ffe5f6cc');
    light.addColorStop(.45,'#ff84bf9a');
    light.addColorStop(1,'#ff469700');
    context.save();
    context.globalAlpha=energy;
    context.globalCompositeOperation='screen';
    context.fillStyle=light;
    context.fillRect(cx-radius,cy-radius,radius*2,radius*2);
    context.restore();
  }

  function eliteCombos(chains,kicks,art,scale,damage,low) {
    const buttons=['A','B','X','Y','LB','RB'];
    return chains.map((chain,slot)=>{
      const power=slot>=4;
      const phases=chain.map((index,i)=>{
        const [name,key,level,contact]=kicks[index];
        const final=i===chain.length-1;
        const sweep=key==='rasteira';
        return {
          name,key,level,contact,index,frames:contact+12,
          damage:(power?damage.power:damage.normal)[i],
          range:Math.min(207,Math.round(art.reach[index]*scale)+34),
          rank:final&&power?3:2,hitStun:final?25:29,
          travel:i===0?(power?1.25:.95):0,push:final?5:0,
          knockdown:final&&(power||sweep),visual:sweep?'sweep':'kick'
        };
      });
      return {
        ...phases[0],name:phases.map(phase=>phase.name).join(' → '),
        button:buttons[slot],phases,active:phases.reduce((n,phase)=>n+phase.frames,0),
        start:power?8:6,end:power?15:11,cost:power?25:0,
        label:power?'THREE-HIT POWER':'THREE-HIT COMBO',crouching:low
      };
    });
  }

  function connects(player,other,phase) {
    return phase.phaseFrame>=phase.contact && phase.phaseFrame<phase.contact+7 &&
      Math.abs(other.x-player.x)<=phase.range;
  }

  function attackCel(attack,age,attackPhase,transitions) {
    const elapsed=age-attack.start;
    const {index,contact,phaseFrame:frame}=attackPhase(attack,age);
    const base=index*4;
    const [prepare,extend,recover]=transitions[index];
    if(elapsed<0)return base;
    if(elapsed>=attack.active){
      return elapsed<attack.active+attack.end/2?base+3:null;
    }
    if(frame<contact){
      if(frame>=contact*.74)return extend;
      if(frame>=contact*.47)return base+1;
      return frame>=contact*.24?prepare:base;
    }
    if(frame<contact+7)return base+2;
    return frame<contact+11?recover:base+3;
  }

  function acrobaticCel(player,duration) {
    const count=10;
    const elapsed=Math.max(0,duration-player.rollTime);
    const step=Math.min(count-1,Math.floor(elapsed*count/duration));
    const facing=player.groundRollFacing??player.dir;
    return player.rollDirection===facing?step:count+step;
  }

  function movementCel(player,tick) {
    if(player.hp<=0||player.down>0){
      const fallAge=tick-player.hitAt;
      if(fallAge<8)return 13;
      if(fallAge<14)return 24;
      if(player.hp<=0||player.down>17)return 14;
      if(player.down>12)return 25;
      return player.down>5?15:26;
    }
    if(player.stun>0&&!player.guardStun)return player.stun>6?12:23;
    if(player.takeoff>0)return 4;
    if(player.y>0)return player.vy>4?5:player.vy>=-4?18:6;
    if(player.landing>0)return 7;
    if(player.block)return player.crouch?2:3;
    if(player.crouch)return 2;
    if(player.travelDirection)return [1,19,0,19][Math.floor(player.travelDistance/17)%4];
    return 0;
  }

  function spitBlood(player,particles,mouth) {
    const facing=player.dir;
    const x=player.x+mouth[0]*facing;
    const y=590-Math.max(0,player.y)+mouth[1];
    for(let i=0;i<8;i++){
      particles.push({
        x,y,vx:facing*(4+Math.random()*7),vy:-1-Math.random()*3,gravity:.43,
        life:16+Math.random()*9,size:3.5+Math.random()*3,color:i%3?'#a71930':'#db3449'
      });
    }
  }

  window.RODAAngolaSprites = Object.freeze({draw,heelGlow,anchorX,anchorY,eliteCombos,connects,attackCel,movementCel,acrobaticCel,spitBlood});
})();
