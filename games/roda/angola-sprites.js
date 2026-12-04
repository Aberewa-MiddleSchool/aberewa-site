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

  window.RODAAngolaSprites = Object.freeze({draw,heelGlow,anchorX,anchorY});
})();
