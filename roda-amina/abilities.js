'use strict';

const aminaAbilities = (() => {
  const types = [
    {symbol:'+', color:'#8dffa5', label:'HEALTH DRINK'},
    {symbol:'G', color:'#a7f2ff', label:'GUARD BOOST'},
    {symbol:'»', color:'#ffce84', label:'QUICK KICKS'}
  ];
  let owner;
  let item;
  let untilDrop;
  let guard;
  let quick;
  let notice;
  let noticeFrames;

  function reset() {
    owner = mode === 'solo' && !arcadeAutoplay && players[0]?.id === AMINA_ID ? players[0] : null;
    untilDrop = 420;
    item = null;
    guard = 0;
    quick = 0;
    noticeFrames = 0;
  }

  function update(dt) {
    if (!owner || owner !== players[0] || owner.hp <= 0 || inFearDuel()) return;
    quick = Math.max(0, quick - dt);
    noticeFrames = Math.max(0, noticeFrames - dt);
    if (item) {
      item.life -= dt;
      if (item.life <= 0) item = null;
      else if (owner.y < 30 && Math.abs(owner.x - item.x) <= 45 &&
               (item.type !== types[0] || owner.hp < owner.maxHp)) {
        if (item.type === types[0]) owner.hp = Math.min(owner.maxHp, owner.hp + owner.maxHp * .15);
        if (item.type === types[1]) guard = 1;
        if (item.type === types[2]) quick = 300;
        notice = item.type.label;
        noticeFrames = 110;
        burst(item.x, 548, item.type.color, 12);
        tone(620, .13, .05);
        item = null;
      }
      return;
    }
    untilDrop -= dt;
    if (untilDrop > 0) return;
    const available = types.filter((type, i) => i !== 0 || owner.hp < owner.maxHp);
    const towards = Math.sign(players[1].x - owner.x) || 1;
    let x = owner.x + towards * 124;
    if (x < 145 || x > 1135) x = owner.x - towards * 124;
    item = {type:available[Math.floor(Math.random() * available.length)], x, life:480};
    untilDrop = 840;
  }

  function tempo(player) {
    return player === owner && quick > 0 ? 1.2 : 1;
  }

  function damage(player, amount) {
    if (player !== owner || guard === 0) return amount;
    guard = 0;
    notice = 'GUARD ABSORBED HALF';
    noticeFrames = 100;
    return amount * .5;
  }

  function draw() {
    if (!owner || owner !== players[0] || owner.hp <= 0 || endWait > 0 || inFearDuel()) return;
    ctx.save();
    if (item) {
      ctx.globalAlpha = item.life < 105 && Math.floor(item.life / 8) % 2 ? .42 : 1;
      const y = 561 - Math.sin(tick * .13) * 3;
      rect(item.x - 21, y - 20, 42, 36, '#18231f');
      ctx.strokeStyle = item.type.color;
      ctx.lineWidth = 2;
      ctx.strokeRect(item.x - 21, y - 20, 42, 36);
      text(item.type.symbol, item.x, y + 7, 25, item.type.color, 'center', 'system-ui');
      text(item.type.label, item.x, y + 34, 17, item.type.color, 'center', 'system-ui');
    }
    ctx.globalAlpha = 1;
    if (noticeFrames > 0) text(notice, W / 2, H - 22, 21, '#ffd788', 'center', 'system-ui');
    const boosts = [guard ? 'GUARD READY' : '', quick > 0 ? 'QUICK KICKS ' + Math.ceil(quick / 60) + 's' : ''].filter(Boolean);
    if (boosts.length) text(boosts.join(' · '), W / 2, H - 47, 17, '#9deeff', 'center', 'system-ui');
    ctx.restore();
  }

  return {reset, update, tempo, damage, draw};
})();
