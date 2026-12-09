(() => {
  'use strict';

  const id = 5;
  const root = new URL('.', document.currentScript.src);
  const atlas = new Image();
  atlas.src = new URL('iara-angola-ink.webp', root).href;
  const ready = atlas.decode().then(() => true, error => {
    console.error('Iara’s combat atlas failed to load', error);
    return false;
  });
  const body = window.RODAAngolaSprites;
  const art = window.RODAAngolaFrames.iara;
  const buttons = ['A', 'B', 'X', 'Y', 'LB', 'RB'];
  const kicks = [
    {name:'Rasteira de mão', key:'rasteira', level:'low', rank:1, damage:7, start:5, contact:8, recovery:8, cells:[16,17,18,19]},
    {name:'Bênção', key:'bencao', level:'mid', rank:1, damage:8, start:5, contact:8, recovery:9, cells:[20,21,22,23]},
    {name:'Meia-lua de costas', key:'costas', level:'high', rank:2, damage:11, start:6, contact:9, recovery:11, cells:[24,25,26,27]},
    {name:'Rabo de arraia', key:'rabo', level:'high', rank:2, damage:12, start:6, contact:10, recovery:11, cells:[28,29,30,31]},
    {name:'Meia-lua de compasso', key:'compasso', level:'high', rank:3, damage:18, start:7, contact:13, recovery:14, cost:35, cells:[32,33,34,35,36]},
    {name:'Chapa de costas da negativa', key:'chapa-negativa', level:'low', rank:3, damage:16, start:7, contact:12, recovery:15, cost:40, cells:[37,38,39,40]}
  ].map((definition, slot) => {
    const {rank, key, level, damage, contact, cells, recovery} = definition;
    const strikingCell = cells.at(-2);
    const range = Math.round(art.feet[strikingCell][0] - body.anchorX + 40);
    const phase = {
      key, level, rank, damage, range, contact, cells, frames:contact + 12,
      push:rank===3?5:3, travel:0, knockdown:rank===3||key==='rasteira',
      visual:key==='rasteira'?'sweep':'kick'
    };
    return {...definition, ...phase, button:buttons[slot], cost:definition.cost??0,
      active:phase.frames, end:recovery, phases:[phase], label:rank===3?'POWER KICK':'ANGOLA KICK'};
  });

  function twoKickCombo(button, opening, followup, damage) {
    const first={...opening.phases[0],damage:damage[0],push:0,knockdown:false};
    const second={...followup.phases[0],damage:damage[1]};
    return {...opening, ...first, button, label:'TWO-HIT COMBO',
      name:opening.name+' → '+followup.name, phases:[first,second],
      active:first.frames+second.frames, end:followup.end};
  }

  const moves = [
    twoKickCombo('A',kicks[1],kicks[0],[5,7]),
    twoKickCombo('B',kicks[2],kicks[3],[6,8]),
    ...kicks.slice(2)
  ];

  function install(traits, plans, characterMoves) {
    Object.assign(traits[id], {height:174, build:1, speed:5.05, accent:'#f16c9f'});
    characterMoves[id] = moves;
    plans[id] = 'A / B: TWO-HIT COMBOS · LB / RB: AXÉ POWER KICKS';
  }

  function move(player, slot) {
    if (player.attackCrouched && slot < 4) return slot % 2 ? lowChapa : kicks[0];
    return moves[slot];
  }

  const lowChapa = {
    ...moves[5], button:'↓ + B / Y', cost:0, rank:1, damage:7, label:'LOW KICK',
    phases:moves[5].phases.map(phase=>({...phase,rank:1,damage:7,push:2,knockdown:false}))
  };

  function connects(player, other, phase) {
    return phase.phaseFrame >= phase.contact && phase.phaseFrame < phase.contact + 6 &&
      Math.abs(other.x-player.x) <= phase.range;
  }
  function attackFrame(player, attackPhase) {
    const attack = move(player, player.attack);
    const elapsed = player.at - attack.start;
    const phase = attackPhase(attack,player.at);
    const {cells, contact, phaseFrame:age} = phase;
    const [commit,extend,retract]=art.transitions[cells.at(-2)];
    if (elapsed < 0) return {cell:cells[0], glow:0};
    if (elapsed >= attack.active) {
      return {cell:elapsed<attack.active+Math.floor(attack.end/2)?cells.at(-1):0, glow:0};
    }
    if (age < contact) {
      if (age>=contact*.75) return {cell:extend,glow:0};
      if (cells.length===5&&age>=contact*.57) return {cell:cells[2],glow:0};
      if (age>=contact*.43) return {cell:cells[1],glow:0};
      if (age>=contact*.26) return {cell:commit,glow:0};
      return {cell:cells[0],glow:0};
    }
    if (age < contact+6) return {cell:cells.at(-2), glow:1-(age-contact)/8};
    return {cell:age<contact+9?retract:cells.at(-1),glow:0};
  }

  function pose(player, tick) {
    if (player.hp<=0||player.down>0) return player.hp>0&&player.down<13 ? 47 : tick-player.hitAt<11 ? 45 : 46;
    if (player.stun>0&&!player.guardStun) return player.crouch ? 44 : player.reaction===4 ? 43 : 42;
    if (player.rollTime>0) {
      const forward=[0,12,13,14,15,0];
      const step=Math.min(5,Math.floor((24-player.rollTime)/4));
      return forward[player.rollDirection===(player.groundRollFacing??player.dir)?step:5-step];
    }
    if (player.takeoff>0) return 8;
    if (player.y>0) return player.vy>4?9:player.vy>-5?10:11;
    if (player.landing>0) return 11;
    if (player.block) return player.crouch?6:4;
    if (player.crouch) return 5;
    if (player.travelDirection) return [1,2,3,2][Math.floor(player.travelDistance/18)%4];
    return 0;
  }

  // The stepping and blocking drawings were painted slightly smaller than the guard.
  const stanceCalibration = {size:{stance:{3:1.08,4:1.08}}};

  function draw(context, player, tick, attackPhase) {
    const attacking = player.attack!==null&&player.hp>0&&!player.down&&!player.stun&&!player.rollTime;
    const {cell, glow} = attacking ? attackFrame(player,attackPhase) : {cell:pose(player,tick),glow:0};
    body.draw(context, atlas, player, cell, 1, player.groundRollFacing, stanceCalibration, attacking?undefined:'stance');
    if (glow>0) {
      const [x,y] = art.feet[cell];
      const confirmed = tick - (player.iaraKickAt??-100) < 6;
      body.heelGlow(context,player,x,y,glow*(confirmed?.82:.55));
    }
  }

  window.RODAIara = Object.freeze({id, ready, install, move, connects, draw});
})();
