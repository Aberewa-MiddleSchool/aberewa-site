'use strict';

const TerminalRodaGuests = (() => {
  const juremaSource = new Image();
  juremaSource.src = '../roda-coxa-update/assets/jurema-fresh.webp';
  // Original RODA crops with their planted-foot anchors.
  const juremaFrames = {
    idle: [[2,2,171,302,122], [177,2,180,300,133]],
    move: [[2,308,215,302,159], [221,308,161,301,89], [386,308,225,284,174], [615,308,166,299,114]],
    guard: [[361,2,158,225,109]],
    wind: [[357,1226,197,235,26]],
    windHigh: [[479,614,183,298,73]],
    low: [[755,1226,303,194,51], [1062,1226,278,200,46], [1344,1226,186,222,67]],
    high: [[666,614,236,298,84], [906,614,235,298,84], [1145,614,171,298,79]],
    hit: [[689,2,215,289,160]],
    down: [[908,2,320,71,160]]
  };
  const meilinSheets = {};
  for (const [name, columns, rows, height] of [['low',3,2,471], ['high',3,2,476], ['hit',2,2,596], ['down',3,2,470], ['roll',6,2,310]]) {
    const source = new Image();
    source.src = '../roda-meilin-update/hd2/meilin-'+name+'-hd.webp';
    meilinSheets[name] = {source, columns, rows, height};
  }

  function jurema(pose, frame) {
    const [x,y,w,h,pivot] = juremaFrames[pose][frame % juremaFrames[pose].length];
    return {source:juremaSource, rect:[x,y,w,h,pivot,h], size:250/305};
  }

  function meilin(name, frame) {
    const {source, columns, height} = meilinSheets[name];
    return {source, rect:[frame%columns*800, Math.floor(frame/columns)*680, 800, 680, 400, 640], size:250/height};
  }

  const guests = [];
  const ready = Promise.all([
    juremaSource.decode().then(() => {
      if (Object.values(juremaFrames).flat().every(([x,y,w,h]) => x+w<=juremaSource.naturalWidth && y+h<=juremaSource.naturalHeight)) guests.push('Jurema');
    }).catch(() => {}),
    Promise.all(Object.values(meilinSheets).map(async ({source,columns,rows}) => {
      await source.decode();
      return source.naturalWidth===columns*800 && source.naturalHeight===rows*680;
    })).then(results => { if (results.every(Boolean)) guests.push('Meilin'); }).catch(() => {})
  ]);

  function pick(run, random) {
    if (!guests.length) return null;
    if (!run.guestBag?.length) run.guestBag = guests.slice();
    const choices = run.guestBag.filter(guest => guest!==run.lastGuest);
    const pool = choices.length ? choices : run.guestBag;
    const guest = pool[Math.floor(random()*pool.length)];
    run.guestBag.splice(run.guestBag.indexOf(guest),1);
    run.lastGuest = guest;
    return guest;
  }

  function pose(mob, time, koDuration) {
    const isJurema = mob.guest==='Jurema';
    const high = mob.attackPose==='high';
    if (mob.hp<=0) {
      const age = koDuration-mob.fade;
      return isJurema ? jurema(age<.15?'hit':'down',0) : meilin('down',Math.min(3,Math.floor(age*10)));
    }
    if (mob.stun>0) return isJurema ? jurema('hit',0) : meilin('hit',0);
    if (mob.guardTime>0) return isJurema ? jurema('guard',0) : meilin('low',1);
    if (mob.windup>0) return isJurema ? jurema(high?'windHigh':'wind',0) : meilin(high?'high':'low',1);
    if (mob.recovery>0) {
      const frame = Math.min(2,Math.floor(3*(1-mob.recovery/mob.role.recovery)));
      return isJurema ? jurema(high?'high':'low',frame) : meilin(high?'high':'low',frame+2);
    }
    if (mob.moving) {
      const frame = Math.floor(mob.steps/18);
      return isJurema ? jurema('move',frame) : meilin('roll',frame%5);
    }
    return isJurema ? jurema('idle',Math.floor(time*3)) : meilin('low',0);
  }

  return Object.freeze({ready, pick, pose, get available(){return guests.length>0;}});
})();
