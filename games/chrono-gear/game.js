import { W, FLOOR, SECTORS, CHECKPOINTS, TORSOS, LEGS, ARMS, PARTS, DEFAULT_BUILD, makeSector, makeCitadel, readLog, saveLog, percent } from './data.js';

const GRAVITY = 1170;
const WIDTH = 34;
const HEIGHT = 100;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const body = (x, hp, kit) => ({ x, y: FLOOR, vx: 0, vy: 0, hp, max: hp, kit: { ...kit }, facing: 1, grounded: true, shot: 0, recoil: 0, hurt: 0, slow: 0, walk: 0 });
const randomBuild = () => Object.fromEntries(Object.entries(PARTS).map(([type, parts]) => {
  const choices = Object.keys(parts);
  return [type, choices[Math.floor(Math.random() * choices.length)]];
}));

export class Game {
  constructor({ onState = () => {}, onSound = () => {} } = {}) {
    this.onState = onState;
    this.onSound = onSound;
    this.mode = 'cover';
    this.difficulty = 'normal';
    this.kit = { ...DEFAULT_BUILD };
    this.record = readLog();
    this.sector = makeSector(1);
    this.orbLine = 'Win frequency is wins divided by completed attempts.';
    this.time = 0;
    this.viewWidth = W;
    this.checkpoint = 0;
    this.camera = 0;
    this.timer = 0;
    this.bullets = [];
    this.sparks = [];
    this.player = body(94, 105, this.kit);
    this.orb = { x: 44, y: 325 };
    this.enemy = null;
  }

  note(message) {
    this.orbLine = message;
  }

  show(mode) {
    this.mode = mode;
    this.onState(this);
  }

  setPart(group, key) {
    if (!PARTS[group] || !Object.hasOwn(PARTS[group], key)) return;
    const changed = { ...this.kit, [group]: key };
    if (this.mode === 'pause') {
      const remaining = this.player.hp / this.player.max;
      this.player.max = TORSOS[changed.torso].hp;
      this.player.hp = Math.ceil(this.player.max * remaining);
      this.player.kit = { ...changed };
    }
    this.kit = changed;
  }

  selectDifficulty(value) {
    this.difficulty = value === 'easy' ? 'easy' : 'normal';
  }

  get stats() { return this.record[this.difficulty]; }
  get isBoss() { return this.sector.number > SECTORS; }
  get active() { return this.sector.checkpoints[this.checkpoint]; }
  get outcomeRate() { return percent(this.stats.wins, this.stats.wins + this.stats.losses); }

  begin() {
    this.loadSector(1);
    this.note('I was there when you opened your eyes. It is difficult to argue with an observation.');
    this.show('intro');
  }

  loadSector(number) {
    this.sector = number <= SECTORS ? makeSector(number) : makeCitadel();
    this.checkpoint = 0;
    this.camera = 0;
    const hp = TORSOS[this.kit.torso].hp;
    this.player = body(94, hp, this.kit);
    this.orb = { x: 50, y: 330 };
    this.bullets = [];
    this.sparks = [];
    this.timer = 0;
    this.lastOdds = null;
    this.enemy = null;
    this.attemptOpen = false;
    if (number <= SECTORS) {
      this.spawnEnemy();
      this.note('Reach the gate ahead. Each cleared gate counts as one checkpoint.');
    } else {
      const difficulty = this.difficulty === 'easy' ? .68 : 1;
      this.enemy = Object.assign(body(853, Math.round(585 * difficulty), DEFAULT_BUILD), { boss: true, facing: -1, shot: 1, moveTimer: 1, attackCount: 0 });
    }
  }

  startSegment() {
    this.attemptOpen = true;
    this.show('play');
  }

  pause() { if (this.mode === 'play') this.show('pause'); }
  resume() { if (this.mode === 'pause') this.show('play'); }
  abandon() {
    if (this.mode !== 'pause') return;
    this.finish(false);
  }

  title() {
    this.loadSector(1);
    this.note('Win frequency is wins divided by completed attempts.');
    this.show('cover');
  }

  spawnEnemy() {
    const settings = this.active;
    const kit = randomBuild();
    const hp = (38 + this.sector.number * .77) * (this.difficulty === 'easy' ? .69 : 1) * TORSOS[kit.torso].hp / TORSOS.vanguard.hp;
    this.enemy = Object.assign(body(settings.enemy, Math.round(hp), kit),
      { facing: -1, shot: .9 + Math.random() * .8, nest: settings.enemy, jumpTimer: 1.8 + Math.random() * 2, attackCount: 0 });
  }

  pulse(settings) {
    settings.sampled = true;
    settings.charged = Math.random() < settings.odds;
    if (settings.charged) this.onSound('warning');
    this.lastOdds = settings.odds;
    this.stats.trials++;
    if (settings.charged) this.stats.charged++;
    saveLog(this.record);
    this.note(`This node had a ${Math.round(settings.odds * 100)}% chance to charge. It ${settings.charged ? 'charged' : 'stayed quiet'}. Across this difficulty, ${this.stats.charged} of ${this.stats.trials} nodes charged.`);
  }

  finish(win) {
    if (!this.attemptOpen) return;
    this.attemptOpen = false;
    this.stats[win ? 'wins' : 'losses']++;
    saveLog(this.record);
    const total = this.stats.wins + this.stats.losses;
    this.note(`${this.stats.wins} wins ÷ ${total} completed ${total === 1 ? 'attempt' : 'attempts'} = ${this.outcomeRate} observed win frequency.`);
    this.onSound(win ? 'clear' : 'down');
    if (!win) {
      this.show('lost');
    } else if (this.isBoss) {
      this.show('won');
    } else {
      this.timer = 0;
      this.player.vx = 0;
      this.show('transit');
    }
  }

  update(dt, keys) {
    if (this.mode === 'transit') {
      this.timer += dt;
      if (this.timer >= 2.2) {
        this.loadSector(this.sector.number + 1);
        if (this.isBoss) this.show('citadel');
        else this.startSegment();
      }
      return;
    }
    if (this.mode !== 'play') return;
    this.time += dt;
    const p = this.player;
    const enemies = this.enemy;
    this.tickBody(p, dt);
    if (enemies) this.tickBody(enemies, dt);

    this.control(p, keys, dt);
    if (this.mode !== 'play') return;
    if (enemies) this.controlEnemy(enemies, dt);
    this.updateShots(dt);
    this.updateSparks(dt);

    if (p.hp <= 0) {
      this.finish(false);
      return;
    }
    if (this.enemy?.hp <= 0) {
      this.burst(this.enemy.x, this.enemy.y - 47, '#ffc678', 21);
      this.enemy = null;
      if (this.isBoss) {
        this.finish(true);
        return;
      }
      this.note('The gate is clear. Cross the marker to record this checkpoint.');
    }

    if (this.active && !this.enemy && p.x >= this.active.gate + 14) {
      this.checkpoint++;
      p.hp = Math.min(p.max, p.hp + (this.difficulty === 'easy' ? 18 : 8));
      this.onSound('checkpoint');
      if (this.checkpoint < CHECKPOINTS) {
        this.spawnEnemy();
        if (this.checkpoint === 4) this.note('A 30% chance means about 30 successes in 100 similar trials. A short run can look very different.');
        else if (this.checkpoint === 7) this.note('Each node gets its own roll. A quiet node does not make the next one more likely to charge.');
        else this.note(`Checkpoint ${this.checkpoint} logged. Keep heading right.`);
      } else {
        this.note('Ten checkpoints cleared. Your hover car is just beyond the last gate.');
      }
    }
    if (!this.isBoss && this.checkpoint === CHECKPOINTS && p.x >= this.sector.end - 35) {
      this.finish(true);
    }

    const targetCam = clamp(p.x - Math.min(349, this.viewWidth * .4), 0, this.sector.end - this.viewWidth + (this.isBoss ? 0 : 120));
    this.camera += (targetCam - this.camera) * Math.min(1, dt * 6.5);
    this.orb.x += (p.x - p.facing * 49 - this.orb.x) * Math.min(1, dt * 5.4);
    this.orb.y += (Math.min(p.y - 96, FLOOR - 85) - this.orb.y) * Math.min(1, dt * 5.4);
  }

  tickBody(a, dt) {
    for (const key of ['shot', 'recoil', 'hurt', 'slow']) a[key] = Math.max(0, a[key] - dt);
    a.walk += Math.abs(a.vx) * dt * .057;
  }

  control(p, keys, dt) {
    const legs = LEGS[p.kit.legs];
    const movement = Number(!!keys.right) - Number(!!keys.left);
    if (movement) p.facing = movement;
    const location = this.active;
    const onSlick = location?.hazard === 'slick' && p.grounded && this.inHazard(p, location) && p.kit.legs !== 'mag';
    const targetSpeed = (keys.run ? 350 : 226) * movement * legs.speed;
    p.vx += (targetSpeed - p.vx) * Math.min(1, dt * (onSlick ? 3.4 : 15));
    if (keys.jump && p.grounded && !p.jumpLatch) {
      p.vy = -legs.jump;
      p.grounded = false;
      this.onSound('jump');
    }
    p.jumpLatch = !!keys.jump;
    const gliding = p.kit.legs === 'glide' && keys.jump && p.vy > 0 && !p.grounded;
    p.gliding = gliding;
    this.moveBody(p, dt, gliding);
    const wall = this.active && this.enemy ? this.active.gate - 14 : this.sector.end - 12;
    p.x = clamp(p.x, 21, wall);

    if (location && p.x > location.x - 88) {
      if (location.hazard === 'node' && !location.sampled) this.pulse(location);
      if (!location.announced) {
        location.announced = true;
        if (location.hazard === 'gap') this.note('A break in the floor. Use Run + Jump. Glidejets can hold Jump during descent.');
        if (location.hazard === 'vent') this.note('Those red vents are hot when they flash. Jump over the grate or pass between bursts.');
        if (location.hazard === 'platform') this.note('There is a raised path over the tunnel. Springheels make the climb easier.');
        if (location.hazard === 'slick') this.note('Slick plating lengthens your stop. Mag Treads grip it.');
      }
      if (p.y > FLOOR - 24 && this.inHazard(p, location)) {
        if (location.charged) this.hurt(p, 15, LEGS[p.kit.legs].shock ?? 1);
        if (location.hazard === 'vent' && this.ventActive(location)) this.hurt(p, 19);
      }
    }
    if (p.y > FLOOR + 140) {
      this.hurt(p, 34, 1, true);
      p.x = location ? location.x - 48 : 96;
      p.y = FLOOR;
      p.vy = 0;
      p.vx = 0;
      p.grounded = true;
      this.note('Orb retrieved you from below the floor. A fall costs integrity.');
    }

    if (p.shot > 0) return;
    const attack = keys.y ? 2 : keys.x ? 1 : keys.b ? 0 : -1;
    if (attack >= 0) this.fire(p, attack);
  }

  controlEnemy(e, dt) {
    const p = this.player;
    const dx = p.x - e.x;
    const easy = this.difficulty === 'easy';
    e.facing = dx > 0 ? 1 : -1;
    if (e.boss) {
      const phase = this.bossPhase(e);
      e.moveTimer -= dt;
      if (e.moveTimer <= 0 && e.grounded) {
        e.vy = -(phase === 2 ? 650 : 555);
        e.vx = e.facing * (phase === 2 ? 370 : 280);
        e.moveTimer = (easy ? 2 : 1.56) - phase * .2;
        this.burst(e.x, FLOOR - 8, '#f39c91', 8);
      }
      e.vx *= Math.pow(e.grounded ? .08 : .85, dt);
      this.moveBody(e, dt);
      e.x = clamp(e.x, 80, W - 80);
      if (!e.shot) {
        this.fire(e, e.attackCount++ % 3, p);
        e.shot = (easy ? .95 : .74) - phase * .12 + (e.grounded ? .16 : 0);
      }
      return;
    }

    if (Math.abs(dx) > 660) return;
    const dir = Math.abs(dx) > 205 ? e.facing : -e.facing;
    const scale = (easy ? .8 : 1) * (e.slow ? .48 : 1);
    const leg = LEGS[e.kit.legs];
    e.vx += (dir * (72 + this.sector.number * .88) * scale * leg.speed - e.vx) * Math.min(1, dt * 11);
    e.jumpTimer -= dt;
    if (e.jumpTimer <= 0 && e.grounded && (this.sector.number > 4 || p.y < e.y - 35)) {
      e.vy = -leg.jump * .81;
      e.jumpTimer = 2.5 + Math.random() * 1.6;
    }
    this.moveBody(e, dt);
    e.x = clamp(e.x, Math.max(e.nest - 158, this.active.x + this.active.hazardWidth + 26), e.nest + 56);
    if (!e.shot) {
      this.fire(e, e.attackCount++ % 3, p);
      e.shot = ((easy ? 1.62 : 1.25) - this.sector.number * .0055 + Math.random() * .45) * TORSOS[e.kit.torso].rate;
    }
  }

  bossPhase(boss) {
    return boss.hp > boss.max * .68 ? 0 : boss.hp > boss.max * .32 ? 1 : 2;
  }

  ventActive(h) { return (this.time * 1.4 + h.gate * .004) % 2.6 < 1.13; }
  inHazard(p, h) { return p.x > h.x - 8 && p.x < h.x + h.hazardWidth + 8; }

  moveBody(a, dt, glide = false) {
    const oldY = a.y;
    a.x += a.vx * dt;
    a.vy += GRAVITY * dt * (glide ? .16 : 1);
    if (glide) a.vy = Math.min(a.vy, 105);
    a.y += a.vy * dt;
    a.grounded = false;
    const region = this.sector.checkpoints.find(h => this.inHazard(a, h));
    const gap = region?.hazard === 'gap' && a.x > region.x + 4 && a.x < region.x + region.hazardWidth - 4;
    let ground = gap ? Infinity : FLOOR;
    if (region?.hazard === 'platform' && a.x > region.x && a.x < region.x + region.hazardWidth + 7 && oldY <= FLOOR - region.raised + 1) {
      ground = FLOOR - region.raised;
    }
    if (a.vy >= 0 && oldY <= ground + 3 && a.y >= ground) {
      a.y = ground;
      a.vy = 0;
      a.grounded = true;
    }
  }

  fire(a, choice, target) {
    const hostile = a !== this.player;
    const def = a.boss ? ARMS[['pulse', 'scatter', 'ion'][choice]].attacks[choice] : ARMS[a.kit.arm].attacks[choice];
    a.shot = def.delay * (a.boss ? 1 : TORSOS[a.kit.torso].rate);
    a.recoil = .15;
    const x = a.x + a.facing * 38, y = a.y - 55;
    const targetY = target ? target.y - 53 : y;
    const aim = clamp(Math.atan2(targetY - y, target ? Math.max(80, Math.abs(target.x - x)) : 999), -.58, .58);
    for (const offset of def.angles) {
      const angle = aim + offset;
      this.bullets.push({ x, y, vx: Math.cos(angle) * def.speed * a.facing * (hostile ? .76 : 1),
        vy: Math.sin(angle) * def.speed * (hostile ? .76 : 1), life: def.life ?? 1.15,
        damage: def.damage * (hostile ? (this.difficulty === 'easy' ? .44 : .62) : 1),
        hostile, pierce: def.pierce ?? 0, radius: def.radius ?? 5, color: hostile ? '#fa7869' : def.color, slow: def.slow ?? 0, hit: null });
    }
    this.burst(x, y, def.color, 4);
    this.onSound(hostile ? 'enemy' : 'blast', choice);
  }

  updateShots(dt) {
    for (const shot of this.bullets) {
      shot.x += shot.vx * dt;
      shot.y += shot.vy * dt;
      shot.life -= dt;
      const target = shot.hostile ? this.player : this.enemy;
      if (!target || target.hp <= 0 || shot.hit === target || shot.life <= 0) continue;
      if (Math.abs(shot.x - target.x) < WIDTH * .56 + shot.radius && shot.y > target.y - HEIGHT - shot.radius && shot.y < target.y - 3) {
        shot.hit = target;
        this.hurt(target, shot.damage, 1, false, !shot.hostile);
        target.slow = Math.max(target.slow, shot.slow);
        if (shot.pierce > 0) shot.pierce--;
        else shot.life = 0;
      }
    }
    this.bullets = this.bullets.filter(s => s.life > 0 && s.y < FLOOR + 30 && s.y > -30);
  }

  hurt(a, damage, factor = 1, allowFall = false, canStack = false) {
    if (a.hurt > 0 && !allowFall && !canStack) return;
    a.hp = Math.max(0, a.hp - damage * factor * (a.boss ? 1 : TORSOS[a.kit.torso].armor));
    a.hurt = a === this.player ? .54 : .13;
    this.burst(a.x, a.y - 51, '#ffb060', 8);
    if (a === this.player) this.onSound('hurt');
  }

  burst(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 50 + Math.random() * 180;
      this.sparks.push({ x, y, vx: speed * Math.cos(angle), vy: speed * Math.sin(angle), color, life: .18 + Math.random() * .35 });
    }
  }

  updateSparks(dt) {
    for (const s of this.sparks) {
      s.x += s.vx * dt; s.y += s.vy * dt;
      s.vy += 350 * dt; s.life -= dt;
    }
    this.sparks = this.sparks.filter(s => s.life > 0);
  }
}
