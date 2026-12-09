import { W, H, FLOOR, TORSOS, ARMS, LEGS } from './data.js';

const INK = '#160f18';
const PAPER = '#fff1c7';
const scene = new Image();
scene.src = 'assets/tunnel.webp';

function form(ctx, color, outline, width = 2.5) {
  ctx.beginPath();
  outline(ctx);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  if (width) {
    ctx.lineWidth = width;
    ctx.strokeStyle = INK;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

function polygon(ctx, color, points, width = 2.5) {
  form(ctx, color, c => {
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
  }, width);
}

function oval(ctx, color, x, y, rx, ry, width = 2) {
  form(ctx, color, c => c.ellipse(x, y, rx, ry, 0, 0, 7), width);
}

function stroke(ctx, color, width, points) {
  ctx.beginPath();
  ctx.moveTo(...points[0]);
  for (const p of points.slice(1)) ctx.lineTo(...p);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.stroke();
}

function hatch(ctx, x, y, count, color = '#482c3d') {
  for (let i = 0; i < count; i++) stroke(ctx, color, 1, [[x + i * 3, y], [x + i * 3 - 4, y + 7]]);
}

function robotLeg(ctx, x, sway, airborne, kit, distant) {
  const color = distant ? '#657577' : LEGS[kit].color;
  const knee = x + sway * .54;
  const foot = x + sway;
  const lift = airborne ? 11 : Math.max(0, sway * .32);
  polygon(ctx, color, [[x - 9,-49],[x + 8,-48],[knee + 7,-29 - lift],[knee + 3,-19-lift],[knee - 8,-22-lift],[x - 13,-38]]);
  polygon(ctx, distant ? '#354955' : '#776a66', [[x+4,-46],[x+8,-46],[knee+5,-23-lift],[knee-3,-21-lift]], 0);
  oval(ctx, INK, knee - 1, -25-lift, 6, 5);
  if (kit === 'mag') {
    polygon(ctx, color, [[knee-8,-24-lift],[knee+6,-24-lift],[foot+10,-9-lift],[foot+14,-6-lift],[foot+12,-1-lift],[foot-13,-1-lift],[foot-16,-8-lift]]);
    stroke(ctx, '#2d252c', 3, [[foot-11,-4-lift],[foot+9,-4-lift]]);
    for (let i = 0; i < 5; i++) stroke(ctx, PAPER, 1, [[foot-9+i*4,-8-lift],[foot-9+i*4,-5-lift]]);
  } else {
    polygon(ctx, color, [[knee-7,-24-lift],[knee+6,-24-lift],[foot+5,-9-lift],[foot+14,-5-lift],[foot+13,-1-lift],[foot-8,-1-lift],[foot-11,-7-lift]]);
    stroke(ctx, PAPER, 1.7, [[knee-4,-20-lift],[foot-5,-9-lift],[foot+6,-5-lift]]);
    if (kit === 'glide') polygon(ctx, '#34484b', [[foot-8,-16-lift],[foot-17,-11-lift],[foot-17,-4-lift],[foot-7,-6-lift]]);
  }
}

export function robot(ctx, actor, time, scale = 1, portrait = false) {
  const { kit } = actor;
  const step = portrait ? 0 : Math.sin(actor.walk ?? 0) * Math.min(13, Math.abs(actor.vx ?? 0) * .058);
  const airborne = !(actor.grounded ?? true);
  const blinkClock = (time + ((actor.max ?? 100) % 11) * .24) % 3.1;
  const eye = blinkClock > 2.92 ? 1 : 4;
  const color = TORSOS[kit.torso].color;
  const armColor = ARMS[kit.arm].color;
  ctx.save();
  ctx.translate(actor.x, actor.y);
  ctx.scale(scale * (actor.facing || 1), scale);
  if (actor.hurt > .25 && Math.floor(time * 25) % 2 === 0) ctx.globalAlpha = .58;
  if (airborne && !portrait) ctx.rotate(Math.max(-.13, Math.min(.13, (actor.vx ?? 0) * .00042)));
  const sway = airborne ? 9 : step;
  robotLeg(ctx, -9, -sway, airborne, kit.legs, true);
  robotLeg(ctx, 6, sway, airborne, kit.legs, false);
  if (actor.gliding) {
    polygon(ctx, '#f3a658', [[-13,-7],[-24,10],[-11,6],[-7,-6]], 1.5);
    polygon(ctx, '#f3a658', [[14,-5],[5,10],[18,6],[20,-2]], 1.5);
  }

  // Upper armor, narrow waist, and flared hip plates.
  form(ctx, color, c => {
    c.moveTo(-10,-89); c.bezierCurveTo(-22,-91,-25,-82,-21,-73);
    c.bezierCurveTo(-17,-65,-9,-62,-12,-56); c.bezierCurveTo(-18,-53,-24,-47,-22,-42);
    c.bezierCurveTo(-14,-38,-4,-40,-1,-44); c.bezierCurveTo(8,-39,17,-39,23,-43);
    c.bezierCurveTo(21,-48,15,-55,12,-58); c.bezierCurveTo(11,-63,19,-66,21,-75);
    c.bezierCurveTo(24,-84,16,-91,9,-88); c.lineTo(-10,-89);
  });
  form(ctx, '#554956', c => {
    c.moveTo(12,-87); c.quadraticCurveTo(22,-84,19,-75); c.quadraticCurveTo(18,-69,10,-66);
    c.quadraticCurveTo(6,-57,12,-54); c.lineTo(21,-45); c.quadraticCurveTo(13,-40,6,-44); c.lineTo(1,-54); c.quadraticCurveTo(-3,-61,0,-68); c.closePath();
  }, 0);
  stroke(ctx, '#2a242c', 1.3, [[-19,-51],[-10,-54],[-1,-55],[10,-52],[20,-46]]);
  stroke(ctx, '#392932', 1.5, [[-17,-73],[-10,-68],[-2,-68],[2,-70],[12,-68],[18,-74]]);
  stroke(ctx, PAPER, 2, [[-16,-82],[-9,-85],[-3,-83]]);
  stroke(ctx, PAPER, 1.5, [[-19,-48],[-13,-50],[-8,-50]]);
  oval(ctx, '#52d9cc', 1, -75, 3, 3, 1.4);
  hatch(ctx, -9, -65, 4);
  if (kit.torso === 'bulwark') {
    polygon(ctx, color, [[-24,-84],[-17,-89],[-12,-84],[-15,-76],[-25,-77]]);
    polygon(ctx, color, [[14,-88],[23,-85],[26,-78],[18,-76]]);
  } else if (kit.torso === 'flux') {
    stroke(ctx, '#34a493', 3, [[-13,-58],[-6,-61],[1,-61]]);
  }

  const recoil = actor.recoil ? -actor.recoil * 31 : 0;
  ctx.save();
  ctx.translate(recoil, 0);
  oval(ctx, color, 15,-77,8,10);
  polygon(ctx, '#6e6871', [[14,-76],[23,-74],[23,-63],[19,-54],[11,-57],[13,-68]]);
  polygon(ctx, armColor, [[17,-66],[31,-68],[42,-65],[44,-58],[42,-52],[24,-50],[16,-54]]);
  if (kit.arm === 'scatter') {
    polygon(ctx, '#454251', [[31,-69],[45,-69],[47,-64],[45,-54],[33,-53]]);
    stroke(ctx, '#ffe8a1', 2, [[36,-66],[44,-66]]);
  } else if (kit.arm === 'ion') {
    oval(ctx, '#95ffeb', 34,-59,6,4, 1.5);
    stroke(ctx, '#e7fff3', 1, [[25,-65],[30,-66],[39,-64]]);
  } else {
    stroke(ctx, '#fdf2b4', 1.8, [[20,-62],[28,-65],[40,-63]]);
    hatch(ctx, 25,-59,4, '#943d39');
  }
  polygon(ctx, '#292735', [[43,-65],[47,-63],[47,-55],[43,-53]], 1.6);
  ctx.restore();

  polygon(ctx, '#4d4b55', [[-7,-91],[7,-91],[8,-86],[-9,-86]], 2);
  form(ctx, color, c => {
    c.moveTo(-14,-98); c.quadraticCurveTo(-17,-109,-4,-115); c.quadraticCurveTo(8,-117,15,-108);
    c.lineTo(18,-101); c.lineTo(15,-92); c.lineTo(8,-88); c.lineTo(-5,-89);
    c.quadraticCurveTo(-14,-91,-14,-98);
  });
  polygon(ctx, '#655d67', [[-12,-109],[-3,-114],[5,-114],[-1,-108],[-7,-97],[-13,-99]], 0);
  oval(ctx, '#81989a', -12,-101,4,6,1.5);
  stroke(ctx, PAPER, 2, [[-4,-110],[3,-112],[8,-110]]);
  // Separate sockets and lids keep the face legible in silhouette and during blinks.
  oval(ctx, '#292131', 1,-103,4.4,4.8,0);
  oval(ctx, '#292131', 12,-103,3.9,4.6,0);
  oval(ctx, '#c5fff0', 1.6,-103,2.3,eye,0);
  oval(ctx, '#c5fff0', 12.4,-103,1.9,eye * .93,0);
  stroke(ctx, '#574855', 1.6, [[4,-94],[10,-93],[13,-95]]);
  ctx.restore();
}

function boss(ctx, actor, time) {
  ctx.save();
  ctx.translate(actor.x, actor.y);
  ctx.scale(actor.facing, 1);
  if (!actor.grounded) ctx.rotate(Math.sin(time * 8) * .22);
  const walk = Math.sin(actor.walk) * Math.min(Math.abs(actor.vx) * .10, 20);
  polygon(ctx, '#462535', [[-15,-62],[8,-59],[4+walk,-34],[6+walk,-4],[-7+walk,-2],[-9+walk,-31]]);
  polygon(ctx, '#6d384d', [[4,-60],[19,-60],[16-walk,-29],[20-walk,-5],[4-walk,-2],[1-walk,-28]]);
  stroke(ctx, '#bd6770', 2, [[7,-53],[10-walk,-31],[12-walk,-10]]);
  polygon(ctx, '#171521', [[-8+walk,-10],[3+walk,-10],[11+walk,-3],[7+walk,0],[-10+walk,-1]]);
  polygon(ctx, '#171521', [[4-walk,-10],[17-walk,-10],[27-walk,-3],[22-walk,0],[3-walk,0]]);
  form(ctx, '#6d384d', c => {
    c.moveTo(-13,-99); c.quadraticCurveTo(-27,-93,-20,-77); c.lineTo(-11,-64); c.lineTo(-17,-54);
    c.quadraticCurveTo(0,-49,19,-55); c.lineTo(12,-70); c.quadraticCurveTo(25,-83,17,-94);
    c.lineTo(9,-100); c.lineTo(-13,-99);
  });
  stroke(ctx, '#f1b758', 4, [[-15,-58],[-3,-56],[17,-58]]);
  stroke(ctx, '#bd6770', 2, [[-12,-91],[-5,-86],[-5,-70],[-2,-64]]);
  oval(ctx, '#3a2633', 15,-86,9,11);
  polygon(ctx, '#986345', [[17,-88],[28,-77],[36,-72],[33,-63],[19,-67],[13,-73]]);
  polygon(ctx, '#383c53', [[26,-77],[43,-80],[50,-77],[49,-69],[39,-68],[34,-62],[29,-65]], 2);
  stroke(ctx, '#f29a64', 2, [[32,-76],[44,-76]]);
  polygon(ctx, '#6d412f', [[-6,-103],[8,-103],[9,-94],[-7,-92]]);
  oval(ctx, '#17121b', -3,-120,19,16,2);
  for (let i = 0; i < 9; i++) {
    const t = (i / 8) * Math.PI;
    oval(ctx, '#281b27', -3 - Math.cos(t) * 16, -120 - Math.sin(t) * 12, 4, 4, 1);
  }
  form(ctx, '#a96c4c', c => {
    c.moveTo(-9,-121); c.quadraticCurveTo(2,-129,11,-121); c.lineTo(15,-114); c.lineTo(19,-111);
    c.lineTo(14,-109); c.lineTo(13,-102); c.lineTo(7,-100); c.lineTo(-4,-103); c.lineTo(-12,-114);
  });
  oval(ctx, '#eabb67', -7,-106,3,4,1.3);
  stroke(ctx, '#241721', 1.8, [[6,-117],[12,-118],[14,-116]]);
  stroke(ctx, PAPER, 1.2, [[8,-115],[11,-115]]);
  stroke(ctx, '#642e32', 1.5, [[9,-105],[13,-105]]);
  ctx.restore();
}

function orb(ctx, x, y, t) {
  const b = y + Math.sin(t * 4) * 7;
  oval(ctx, '#358986', x,b,13,12,2.2);
  oval(ctx, '#264952', x+1,b+5,10,6,0);
  oval(ctx, '#f5ac58', x+3,b-1,6.7,6,1.8);
  oval(ctx, '#fff4bf', x+4,b-2,2,2,0);
  stroke(ctx, '#adfff1', 1.4, [[x-7,b-6],[x-4,b-8],[x,b-9]]);
  stroke(ctx, '#60cfc4', 1.2, [[x-8,b+11],[x-10,b+17]]);
}

function hoverCar(ctx, x, t) {
  const y = FLOOR - 17 + Math.sin(t * 17) * 3;
  polygon(ctx, '#aa3c3b', [[x-100,y-15],[x-84,y-36],[x-15,y-40],[x+60,y-29],[x+104,y-20],[x+101,y-7],[x+62,y-1],[x-63,y+1],[x-93,y-6]], 4);
  polygon(ctx, '#214b51', [[x-62,y-35],[x-38,y-62],[x+8,y-65],[x+37,y-55],[x+58,y-31],[x-61,y-27]], 3);
  stroke(ctx, '#86c8bd', 2, [[x-52,y-37],[x-34,y-57],[x+1,y-60],[x+23,y-54]]);
  stroke(ctx, '#ffd181', 3, [[x-89,y-17],[x-42,y-20],[x+62,y-18],[x+100,y-17]]);
  oval(ctx, '#f1b65b', x-66,y-1,16,5,2);
  oval(ctx, '#f1b65b', x+60,y-3,16,5,2);
  stroke(ctx, '#eaa85a', 2, [[x-84,y+9],[x-21,y+10],[x+77,y+8]]);
}

function background(ctx, game) {
  ctx.fillStyle = '#193338';
  ctx.fillRect(0, 0, ctx.canvas.width, H);
  if (scene.complete && scene.naturalWidth) {
    const width = H * scene.naturalWidth / scene.naturalHeight;
    const origin = -((game.camera * .28) % width);
    for (let x = origin; x < ctx.canvas.width; x += width) ctx.drawImage(scene, x, 0, width + 1, H);
  }
  ctx.globalAlpha = .27;
  ctx.fillStyle = game.sector.district.tint;
  ctx.fillRect(0, 0, ctx.canvas.width, H);
  ctx.globalAlpha = 1;
}

function floor(ctx, game) {
  const camera = game.camera;
  const width = ctx.canvas.width;
  const gaps = game.sector.checkpoints.filter(h => h.hazard === 'gap');
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, FLOOR, width, H - FLOOR);
  for (const h of gaps) ctx.rect(h.x - camera, FLOOR, h.hazardWidth, H - FLOOR);
  ctx.clip('evenodd');
  ctx.fillStyle = '#364752';
  ctx.fillRect(0, FLOOR, width, H - FLOOR);
  ctx.fillStyle = '#b99d69';
  ctx.fillRect(0, FLOOR, width, 6);
  ctx.fillStyle = '#23303b';
  ctx.fillRect(0, FLOOR + 18, width, 49);
  stroke(ctx, INK, 3, [[0,FLOOR+7],[width,FLOOR+7]]);
  for (let x = -(camera % 93); x < width; x += 93) {
    polygon(ctx, '#56626b', [[x,FLOOR+13],[x+83,FLOOR+13],[x+75,FLOOR+40],[x+7,FLOOR+40]], 2);
    stroke(ctx, '#a79d81', 1.3, [[x+7,FLOOR+15],[x+74,FLOOR+15]]);
    oval(ctx, '#161c29', x+19,FLOOR+30,3,3,0);
    oval(ctx, '#161c29', x+64,FLOOR+30,3,3,0);
    hatch(ctx, x+34, FLOOR+26, 6, '#374653');
  }
  ctx.restore();
  for (const h of gaps) {
    if (h.x - camera > width || h.x + h.hazardWidth - camera < 0) continue;
    for (const x of [h.x - camera, h.x + h.hazardWidth - camera - 5]) {
      ctx.fillStyle = '#eea963';
      ctx.fillRect(x, FLOOR, 5, 15);
      stroke(ctx, '#5b3444', 2, [[x + 2,FLOOR+15],[x+2,FLOOR+59]]);
    }
  }
}

function node(ctx, x, h, time, accent) {
  const w = h.hazardWidth;
  polygon(ctx, '#26353e', [[x,FLOOR],[x+8,FLOOR-19],[x+w-8,FLOOR-19],[x+w,FLOOR]], 3);
  for (let i = 10; i < w - 6; i += 12) stroke(ctx, '#f3b664', 2, [[x+i,FLOOR-15],[x+i-5,FLOOR-5]]);
  stroke(ctx, '#253139', 6, [[x+w*.5,FLOOR-22],[x+w*.5,FLOOR-118]]);
  oval(ctx, '#533c49', x+w/2,FLOOR-126,22,23,3);
  oval(ctx, h.charged ? '#ff5c50' : accent, x+w/2,FLOOR-126,10,10,2.8);
  oval(ctx, PAPER, x+w/2-3,FLOOR-130,3,3,0);
  if (h.charged) {
    for (let i = 0; i < 3; i++) {
      const s = x + 12 + i * 25;
      const a = Math.sin(time * 18+i) * 7;
      stroke(ctx, '#ed774c', 4.2, [[s,FLOOR-17],[s+8+a,FLOOR-28],[s+3,FLOOR-37],[s+9+a,FLOOR-52]]);
      stroke(ctx, '#fff4b9', 1.2, [[s,FLOOR-17],[s+8+a,FLOOR-28],[s+3,FLOOR-37],[s+9+a,FLOOR-52]]);
    }
  }
}

function environment(ctx, game) {
  const camera = game.camera;
  const accent = game.sector.district.light;
  for (const [index,h] of game.sector.checkpoints.entries()) {
    const x = h.x - camera, gate = h.gate - camera;
    if (gate < -170 || x > ctx.canvas.width + 150) continue;
    if (h.hazard === 'platform') {
      polygon(ctx,'#3a5256', [[x,FLOOR-h.raised],[x+h.hazardWidth,FLOOR-h.raised],[x+h.hazardWidth-10,FLOOR-h.raised+18],[x+7,FLOOR-h.raised+18]]);
      stroke(ctx, accent, 4, [[x+3,FLOOR-h.raised],[x+h.hazardWidth-3,FLOOR-h.raised]]);
      hatch(ctx,x+15,FLOOR-h.raised+6,18,INK);
      stroke(ctx,'#55686a',4, [[x+12,FLOOR-6],[x+19,FLOOR-h.raised+16]]);
    }
    if (h.hazard === 'slick') {
      polygon(ctx,'#8aa9a7',[[x-5,FLOOR],[x+7,FLOOR-7],[x+h.hazardWidth-5,FLOOR-6],[x+h.hazardWidth+5,FLOOR]],2);
      stroke(ctx,'#d9f2dd',2,[[x+15,FLOOR-3],[x+h.hazardWidth-10,FLOOR-4]]);
    }
    if (h.hazard === 'node') node(ctx,x,h,game.time,accent);
    if (h.hazard === 'vent') {
      const energized = game.ventActive(h);
      polygon(ctx,'#362832',[[x,FLOOR],[x+8,FLOOR-13],[x+86,FLOOR-13],[x+94,FLOOR]],2);
      for (let i = 12; i <= 82; i += 11) {
        oval(ctx,energized ? '#fc8c59' : '#ad5354',x+i,FLOOR-6,3,2,0);
        if (energized) polygon(ctx,'#e77741',[[x+i-5,FLOOR-8],[x+i-2,FLOOR-26],[x+i+2+Math.cos(game.time*19+i)*4,FLOOR-43],[x+i+5,FLOOR-7]],1);
      }
    }
    const cleared = index < game.checkpoint || (index === game.checkpoint && !game.enemy);
    polygon(ctx,'#2c3942',[[gate-12,FLOOR],[gate-10,FLOOR-177],[gate-22,FLOOR-196],[gate+9,FLOOR-196],[gate+12,FLOOR]],3);
    stroke(ctx,cleared ? accent : '#d45b55',5,[[gate-2,FLOOR-174],[gate-2,FLOOR-19]]);
    oval(ctx,cleared ? '#e8f9c8' : '#fab481',gate-3,FLOOR-182,6,6,2);
    if (!cleared && index === game.checkpoint) {
      ctx.globalAlpha = .53 + Math.sin(game.time * 6) * .13;
      stroke(ctx,'#ff7967',2,[[gate-7,FLOOR-153],[gate-7,FLOOR]]);
      stroke(ctx,'#ffe3a4',1.3,[[gate+4,FLOOR-145],[gate+4,FLOOR]]);
      ctx.globalAlpha = 1;
    }
  }
  if (game.isBoss) {
    const c = '#8c5265';
    for (const worldX of [47,W-47]) {
      const x = worldX - camera;
      polygon(ctx,'#292133',[[x-25,FLOOR],[x-20,127],[x-30,103],[x+29,103],[x+21,129],[x+28,FLOOR]],4);
      stroke(ctx,c,6,[[x,133],[x,FLOOR-25]]);
      oval(ctx,'#ef9a7a',x,121,10,8,2);
    }
  } else if (game.checkpoint === 10 && game.mode !== 'transit') {
    hoverCar(ctx,game.sector.end - camera + 13,game.time);
  }
}

export function draw(ctx, game) {
  background(ctx, game);
  floor(ctx, game);
  environment(ctx, game);
  ctx.save();
  ctx.translate(-game.camera, 0);
  if (game.mode === 'transit') {
    const begin = game.player.x + 108;
    const meet = Math.max(0, .46 - game.timer) * 110;
    const depart = Math.max(0, game.timer - .65);
    if (game.timer < .6) {
      const rider = { ...game.player, x: game.player.x + 70 * game.timer / .6, y: FLOOR - 54 * Math.sin(game.timer * Math.PI / 1.2), vx: 36 };
      robot(ctx, rider, game.time + game.timer);
    }
    hoverCar(ctx, begin + meet + depart * (290 + depart * 700), game.timer);
  } else {
    if (game.player.hp > 0) robot(ctx, game.player, game.time);
    else {
      ctx.save();
      ctx.translate(game.player.x,FLOOR-15);
      ctx.rotate(Math.PI/2);
      robot(ctx,{...game.player,x:0,y:0,vx:0,hurt:0},game.time);
      ctx.restore();
    }
    if (game.enemy) {
      if (game.enemy.boss) boss(ctx, game.enemy, game.time);
      else robot(ctx, game.enemy, game.time + 1.45);
    }
    orb(ctx, game.orb.x, game.orb.y, game.time);
  }

  for (const shot of game.bullets) {
    const sign = Math.sign(shot.vx);
    const r = shot.radius;
    polygon(ctx,shot.color,[[shot.x-sign*r*4,shot.y-sign*2],[shot.x,shot.y-r],[shot.x+sign*r*2,shot.y],[shot.x,shot.y+r]],1.5);
    stroke(ctx,PAPER,1.65,[[shot.x-sign*r,shot.y],[shot.x+sign*r,shot.y]]);
  }
  for (const s of game.sparks) {
    ctx.strokeStyle = s.color;
    stroke(ctx,s.color,2,[[s.x,s.y],[s.x - s.vx * .027,s.y - s.vy * .027]]);
  }
  ctx.restore();
  ctx.lineWidth = 8;
  ctx.strokeStyle = INK;
  ctx.strokeRect(0, 0, ctx.canvas.width, H);
}

export function drawWorkshop(ctx, kit) {
  ctx.fillStyle = '#204247';
  ctx.fillRect(0, 0, 272, 240);
  for (let y = 8; y < 240; y += 8) {
    for (let x = 8; x < 272; x += 8) {
      ctx.fillStyle = '#5d8581';
      ctx.fillRect(x,y,1.1,1.1);
    }
  }
  stroke(ctx,'#5d8581',1,[[27,204],[241,204]]);
  oval(ctx, '#17282f', 141,204,67,9,1.2);
  robot(ctx, { x:134,y:202,kit,grounded:true, facing:1 }, performance.now()/1000, 1.53, true);
}
