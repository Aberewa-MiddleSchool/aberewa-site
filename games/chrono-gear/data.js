export const W = 1120, H = 540, FLOOR = 453;
export const SECTORS = 70, CHECKPOINTS = 10, SPAN = 560;

export const TORSOS = {
  vanguard: { name: 'Vanguard', hp: 105, armor: 1, rate: 1, color: '#fff0bc', desc: '105 integrity. Balanced armor and fire rate.' },
  bulwark: { name: 'Bulwark', hp: 135, armor: .74, rate: 1.14, color: '#e0af58', desc: '135 integrity. Takes 26% less damage. Slower fire.' },
  flux: { name: 'Flux', hp: 85, armor: 1, rate: .75, color: '#80ddcc', desc: '85 integrity. Your blaster recovers 25% sooner.' },
};

export const LEGS = {
  spring: { name: 'Springheels', speed: 1, jump: 560, color: '#f0db9e', desc: 'High jump for raised platforms and tall barriers.' },
  mag: { name: 'Mag Treads', speed: .98, jump: 455, shock: .28, color: '#e5ae53', desc: 'Stable on slick floors. Electric hazards deal 72% less damage.' },
  glide: { name: 'Glidejets', speed: 1.12, jump: 470, color: '#75d6c8', desc: 'Hold Jump in the air to glide over gaps and breakaways.' },
};

const shot = (name, delay, damage, speed, config = {}) => ({ name, delay, damage, speed, color: '#ffb85b', angles: [0], ...config });
export const ARMS = {
  pulse: {
    name: 'Pulse', color: '#ef614e', desc: 'Fast, precise blasts with a piercing finisher.',
    attacks: [
      shot('Pulse bolt', .24, 17, 780),
      shot('Twin pulse', .46, 15, 630, { angles: [-.11, .11], color: '#ffe785' }),
      shot('Lance', .75, 34, 980, { pierce: 2, radius: 8, color: '#a6fbec' }),
    ],
  },
  scatter: {
    name: 'Scatter', color: '#f1ac4c', desc: 'Wide spreads and a heavy close-range burst.',
    attacks: [
      shot('Fan burst', .35, 10, 670, { angles: [-.15, 0, .15], life: .66 }),
      shot('Shatter fan', .58, 10, 720, { angles: [-.28, -.14, 0, .14, .28], color: '#ff905a', life: .64 }),
      shot('Breach shell', .72, 40, 575, { radius: 13, life: .68, color: '#fff092' }),
    ],
  },
  ion: {
    name: 'Ion', color: '#68d6cf', desc: 'Electric blasts slow their targets. Arc shots can cut through two bots.',
    attacks: [
      shot('Ion spark', .31, 16, 690, { slow: .8, color: '#75ffe3' }),
      shot('Arc shot', .48, 22, 840, { pierce: 1, slow: .8, color: '#90caff' }),
      shot('Ion sphere', .76, 29, 485, { radius: 16, pierce: 1, slow: 1.3, color: '#d2f9b5' }),
    ],
  },
};

export const DEFAULT_BUILD = { torso: 'vanguard', arm: 'pulse', legs: 'spring' };
export const PARTS = { torso: TORSOS, arm: ARMS, legs: LEGS };

export const DISTRICTS = [
  { name: 'Relay Works', rooms: ['Transmission', 'Fusebanks', 'Conduit', 'Oscillator', 'Switchyard', 'Booster', 'Transfer', 'Shunt', 'Capacitor', 'Relay Gate'], tint: '#13494f', light: '#77e2cc', palette: ['node','gap','platform','node','slick'] },
  { name: 'Maglev Ruins', rooms: ['Spur', 'Magnet Line', 'Drift', 'Rail Cut', 'Switchback', 'Derail', 'Freight Lift', 'Suspension', 'Dead Rail', 'Amber Terminal'], tint: '#57402a', light: '#efb85f', palette: ['slick','platform','gap','slick','node'] },
  { name: 'Crystal Siphons', rooms: ['Siphon', 'Cut Glass', 'Resonance', 'Prism Vault', 'Refraction', 'Tuning Fork', 'Mirror Run', 'Facet', 'Ion Well', 'Glass Gate'], tint: '#374057', light: '#a5b4fd', palette: ['gap','platform','node','gap','node'] },
  { name: 'Pressure Foundry', rooms: ['Steamlock', 'Ash Run', 'Forging', 'Crucible', 'Intake', 'Blast Duct', 'Hammerfall', 'Slagline', 'Cooling Bank', 'Furnace Gate'], tint: '#663c34', light: '#f08f64', palette: ['vent','node','gap','vent','platform'] },
  { name: 'Null Archives', rooms: ['Repository', 'Cipher', 'Memory Shelf', 'Index Vault', 'Scrambler', 'Old Signal', 'Odd Sequence', 'Zero Room', 'Cold Storage', 'Last Record'], tint: '#333d54', light: '#bec2ea', palette: ['platform','gap','node','slick','vent'] },
  { name: 'Storm Galleries', rooms: ['Lightning Stair', 'Charge Field', 'Static Banks', 'Thunder Well', 'Ground Wire', 'Insulator', 'Spark Cut', 'Surge Run', 'Coil Hall', 'Storm Gate'], tint: '#24444c', light: '#75e5e0', palette: ['node','gap','vent','node','gap'] },
  { name: 'Citadel Perimeter', rooms: ['Outer Post', 'Ghost Track', 'Blind Turn', 'Emplacements', 'Red Tower', 'Narrow Bridge', 'Defense Ring', 'Rampart', 'Silent Gate', 'Final Approach'], tint: '#562e3e', light: '#f391a6', palette: ['vent','platform','node','gap','slick'] },
];

export function makeSector(number) {
  const district = DISTRICTS[Math.floor((number - 1) / 10)];
  const room = district.rooms[(number - 1) % 10];
  let seed = (number * 863331 + 437) >>> 0;
  const rng = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const checkpoints = Array.from({ length: CHECKPOINTS }, (_, index) => {
    const hazard = index === 0 && number === 1 ? 'node' : district.palette[Math.floor(rng() * district.palette.length)];
    const start = 150 + index * SPAN;
    const hazardWidth = hazard === 'gap' ? 80 + Math.floor(rng() * 46) + Math.floor(number / 10) * 4 : 94;
    return { start, gate: start + 490, enemy: start + 420, x: start + 135 + rng() * 30,
      hazard, hazardWidth, odds: Math.min(.65, (number === 1 && index === 0 ? 3 : 2 + Math.floor(number / 15) + Math.floor(rng() * 3)) / 10),
      raised: hazard === 'platform' ? 66 + Math.floor(rng() * 38) : 54 };
  });
  return { number, district, room, checkpoints, end: checkpoints.at(-1).gate + 380 };
}

export function makeCitadel() {
  return { number: 71, district: { name: 'The Citadel', tint: '#532b40', light: '#f0a98b' }, room: 'The Architect', checkpoints: [], end: W };
}

export function readLog() {
  try {
    const data = JSON.parse(localStorage.getItem('chrono-gear-log-v1'));
    return {
      normal: readRecord(data?.normal),
      easy: readRecord(data?.easy),
    };
  } catch {
    return { normal: readRecord(), easy: readRecord() };
  }
}

function readRecord(record) {
  const integer = (key) => Number.isSafeInteger(record?.[key]) && record[key] >= 0 ? record[key] : 0;
  const trials = integer('trials');
  return { wins: integer('wins'), losses: integer('losses'), trials, charged: Math.min(trials, integer('charged')) };
}

export function saveLog(log) {
  try { localStorage.setItem('chrono-gear-log-v1', JSON.stringify(log)); } catch { /* Session counters still work. */ }
}

export const percent = (numerator, denominator) => denominator ? (100 * numerator / denominator).toFixed(denominator > 1 ? 1 : 0).replace(/\.0$/, '') + '%' : '—';
