'use strict';

const AMINA_ID = 23;
const amina = (() => {
  const name = 'Amina Djinn';
  const root = new URL('.', document.currentScript.src);
  const asset = file => new URL(file, root).href;
  const load = file => {
    const image = new Image();
    image.src = asset(file);
    return image;
  };
  const stage = load('studio.webp');
  const portrait = load('profile.jpg');
  const comic = load('departure.webp');
  const clips = Object.fromEntries(Object.keys(aminaFrames).map(key => [key, load(key + '.webp')]));
  const ready = Promise.all([stage, portrait, comic, ...Object.values(clips)].map(image => image.decode()))
    .then(() => true)
    .catch(error => {
      console.error('Amina artwork unavailable:', error);
      return false;
    });
  const arena = {
    name: 'AMINA’S TRAINING STUDIO · CAIRO',
    owner: AMINA_ID,
    file: stage.src,
    theme: { title: 'Amina Stage Music', src: asset('stage-music.mp3') }
  };
  const kicks = {
    straight: { name: 'Chapa de Frente', level: 'mid', frames: 20, damage: 7, advance: 70 },
    high: { name: 'Martelo Alto', level: 'high', frames: 24, damage: 8 },
    low: { name: 'Chapa Baixa', level: 'low', frames: 20, damage: 6 },
    outside: { name: 'Rasteira por Fora', level: 'low', frames: 25, damage: 10 },
    hook: { name: 'Rasteira de Gancho', level: 'low', frames: 25, damage: 9 },
    turning: { name: 'Rasteira Giratória', level: 'low', frames: 28, damage: 11 },
    scissor: { name: 'Rasteira em Tesoura', level: 'low', frames: 28, damage: 11 }
  };
  const buttons = ['A', 'B', 'X', 'Y', 'LB', 'RB'];
  const standing = [
    ['straight','low'], ['high','outside'], ['hook','high'], ['turning','straight'],
    ['low','scissor'], ['high','straight']
  ];
  const sweeps = ['outside','hook','turning','scissor'];
  let crouchedMoves;
  let departureShown = false;

  function build(sequence, slot, crouching) {
    const phases = sequence.map((key, index) => {
      const technique = kicks[key];
      const metadata = aminaFrames[key];
      return {
        ...technique, clip: key, key: sweeps.includes(key) ? 'rasteira' : key,
        rank: slot >= 2 ? 2 : 1, range: metadata.reach,
        push: index === sequence.length - 1 ? 3 : 0,
        travel: 0, knockdown: crouching && slot >= 2
      };
    });
    return {
      ...phases[0], phases, button: buttons[slot], crouching,
      name: phases.map(phase => phase.name).join(' → '),
      start: 6, active: phases.reduce((total, phase) => total + phase.frames, 0),
      end: 11, cost: 0, power: false
    };
  }

  function install() {
    profiles[AMINA_ID] = {
      name, home: 'Cairo, Egypt', personality: 'A specialist in long-range kicking and Capoeira International.',
      win: 'I didn’t come all this way to miss.', lose: 'I’m done. I’m going back to Cairo.', pitch: 162
    };
    fighterTraits[AMINA_ID] = {
      height: 189, build: 1, speed: 5.35, tempo: 1, reach: 1, power: 1,
      style: 'Capoeira International', accent: '#ca3039', variant: 0
    };
    fighterPlans[AMINA_ID] = 'A/B/X/Y two-kick combos · Down + A/B/X/Y single low sweeps';
    characterMoves[AMINA_ID] = standing.map((sequence, slot) => build(sequence, slot, false));
    crouchedMoves = sweeps.map((key, slot) => build([key], slot, true));
    roster[AMINA_ID] = [name, 'Capoeira International · Cairo'];
    playableIds.push(AMINA_ID);
  }

  function move(slot, crouched) {
    return (crouched && crouchedMoves[slot]) || characterMoves[AMINA_ID][slot];
  }

  function inContact(phase) {
    const { contact, rects } = aminaFrames[phase.clip];
    return Math.floor(phase.phaseFrame / phase.frames * rects.length) === contact;
  }

  function strike(player, opponent, phase) {
    const distance = (opponent.x - player.x) * player.dir;
    return distance >= 0 && distance <= phase.range && inContact(phase);
  }

  function moveReach(move) {
    return move.range + (move.advance || 0);
  }

  function step(player, opponent, phase, dt) {
    if (!phase.advance) return;
    const contactStarts = phase.frames * aminaFrames[phase.clip].contact / aminaFrames[phase.clip].rects.length;
    if (phase.phaseFrame >= contactStarts) return;
    const remainingGap = (opponent.x - player.x) * player.dir - phase.range + 4;
    player.x += player.dir * Math.min(Math.max(remainingGap, 0), phase.advance / (contactStarts - 1) * dt);
  }

  function cpuMove(distance, crouched) {
    const moves = crouched ? crouchedMoves : characterMoves[AMINA_ID];
    const slots = moves.flatMap((move, slot) => distance <= moveReach(move) ? [slot] : []);
    return slots[Math.floor(Math.random() * slots.length)];
  }

  function draw(player) {
    let key = 'forward', frame = 0;
    const elapsedAfterHit = tick - player.hitAt;
    if (player.hp <= 0 || player.down > 0) {
      key = player.hp > 0 && player.down <= 19 ? 'getup' : 'fall';
      frame = key === 'getup' ? Math.floor((19 - player.down) / 3) : Math.floor(elapsedAfterHit / 3);
    } else if (player.stun > 0 && !player.guardStun) {
      key = 'hit';frame = Math.floor(elapsedAfterHit / 3);
    } else if (inJump(player) || player.landing > 0) {
      key = 'jump';
      frame = player.takeoff > 0 ? 0 : player.landing > 0 ? 7 :
        player.vy > 9 ? 1 : player.vy > 5 ? 2 : player.vy > 0 ? 3 : player.vy > -5 ? 4 : player.vy > -11 ? 5 : 6;
    } else if (player.attack !== null) {
      const attack = move(player.attack, player.attackCrouched);
      if (player.at >= attack.start && player.at < attack.start + attack.active) {
        const phase = attackPhase(attack, player.at);
        key = phase.clip;
        frame = Math.floor(phase.phaseFrame / phase.frames * aminaFrames[key].rects.length);
      } else if (player.attackCrouched) {
        key = 'crouch';frame = 2;
      }
    } else if (endWait > 0 && matchWinner === players.indexOf(player) && players.some(p => p.hp <= 0)) {
      key = 'victory';frame = Math.floor((180 - endWait) / 8);
    } else if (player.crouch) {
      key = 'crouch';frame = 3;
    } else if (player.travelDirection) {
      key = player.travelDirection === player.dir ? 'forward' : 'backward';
      frame = Math.floor(player.travelDistance / 11) % aminaFrames[key].rects.length;
    }
    const rects = aminaFrames[key].rects;
    const [x,y,w,h,anchorX,anchorY] = rects[clamp(frame,0,rects.length-1)];
    ctx.save();
    ctx.fillStyle = '#1d101580';
    ctx.beginPath();
    ctx.ellipse(player.x, 592, Math.max(25, 64 - .2 * player.y), 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(player.x, 590 - player.y);
    ctx.scale(player.dir, 1);
    ctx.drawImage(clips[key], x, y, w, h, -anchorX, -anchorY, w, h);
    ctx.restore();
  }

  function showDeparture() {
    if (departureShown || mode !== 'solo' || campaignTwo || chosen[1] !== AMINA_ID) return false;
    departureShown = true;
    openCoxaPage({
      title: 'Back to Cairo',
      source: comic.src,
      alt: 'Four panels show Amina at the airport with her luggage. She walks toward her gate and says, “I’m done. I’m going back to Cairo.”'
    }, 'ARCADE · AMINA DJINN', 'DEPARTURES', '', 'amina-final');
    $('#storyplace').textContent = 'Airport departures';
    $('#storyadvance').textContent = 'A · CONTINUE TO FINAL BOUT';
    return true;
  }

  return {
    arena, stage, portrait, ready, install, move, strike, step, cpuMove, draw, showDeparture,
    resetDeparture: () => { departureShown = false; },
    standingReach: Math.max(...standing.map(([key]) => aminaFrames[key].reach + (kicks[key].advance || 0)))
  };
})();
