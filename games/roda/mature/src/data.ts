import { FighterDef, KickComboStyleDef, SeriesMode, StageDef } from './types';

export const TOTAL_FIGHTS = 27;
export const KICK_HIT_COUNT = 3;
export const KICK_HIT_DAMAGE = 5; // 5% per hit within a 3-hit Power Move kick
export const KICK_DAMAGE = KICK_HIT_DAMAGE * KICK_HIT_COUNT; // 15% total max health damage when all 3 hits land
export const HAZARD_DAMAGE = 10;

export const PHANTOM_STORY_INTRO =
  'RODA SOMBRIA: At midnight, Capoeira Roda Mestre Ankhara opens the Dark RODA—summoning ten Angola Capoeiristas, including Keisha Ellis of Toledo, Ohio. Hands are forbidden: only ginga, Evade (LB), 3-Hit Combos (B/X/Y/RB), and Power Moves (A) can break the spell!';

export const KICK_COMBO_STYLES: KickComboStyleDef[] = [
  {
    index: 0,
    code: 'B',
    keyHint: 'B',
    name: 'MEIA-LUA SNAP',
    color: 0x38bdf8,
    hex: '#38bdf8',
    stepDurations: [0.155, 0.155, 0.18],
    stepDamages: [4, 4, 4],
    lungeMult: 1.35,
    reachBonus: 6,
    liftPx: 42,
  },
  {
    index: 1,
    code: 'X',
    keyHint: 'X',
    name: 'RASTEIRA SWEEP',
    color: 0x34d399,
    hex: '#34d399',
    stepDurations: [0.175, 0.175, 0.2],
    stepDamages: [4, 4, 4],
    lungeMult: 1.25,
    reachBonus: 12,
    liftPx: 0,
    lowSweep: true,
  },
  {
    index: 2,
    code: 'Y',
    keyHint: 'Y',
    name: 'CHIBATA WHIP',
    color: 0xf43f5e,
    hex: '#fb7185',
    stepDurations: [0.17, 0.17, 0.2],
    stepDamages: [4, 4, 4],
    lungeMult: 1.72,
    reachBonus: 24,
    liftPx: 28,
  },
  {
    index: 3,
    code: 'RB',
    keyHint: 'RB',
    name: 'MARTELO CRUSHER',
    color: 0xfacc15,
    hex: '#fde047',
    stepDurations: [0.19, 0.19, 0.22],
    stepDamages: [4, 4.5, 5],
    lungeMult: 1.5,
    reachBonus: 16,
    liftPx: 58,
    heavyFinisher: true,
  },
];

export const JADE_FIGHTER_ID = 1;
export const CRIMSON_FIGHTER_ID = 3;
export const FROST_FIGHTER_ID = 4;
export const TEAL_FIGHTER_ID = 5;
export const RUBY_FIGHTER_ID = 6;
export const AMBER_FIGHTER_ID = 8;
export const HOLLY_FIGHTER_ID = 9;
export const KEISHA_FIGHTER_ID = 10;
export const IVORY_FIGHTER_ID = 13;
export const ANKHARA_FIGHTER_ID = 14;

export const HOLLY_STAGE_ID = 13;
export const ANKHARA_STAGE_ID = 14;
export const KEISHA_STAGE_ID = 15;

export function isWinterTwin(fighterId: number): boolean {
  return fighterId === HOLLY_FIGHTER_ID || fighterId === IVORY_FIGHTER_ID;
}
export function isAnkhara(fighterId: number): boolean {
  return fighterId === ANKHARA_FIGHTER_ID;
}
export function isKeisha(fighterId: number): boolean {
  return fighterId === KEISHA_FIGHTER_ID;
}
export function isRuby(fighterId: number): boolean {
  return fighterId === RUBY_FIGHTER_ID;
}
export function isAmber(fighterId: number): boolean {
  return fighterId === AMBER_FIGHTER_ID;
}
export function getWinterAtlasPrefix(fighterId: number): 'holly' | 'ivory' {
  return fighterId === IVORY_FIGHTER_ID ? 'ivory' : 'holly';
}

export const KEISHA_CELL_SIZE = 384;
export const KEISHA_ORIGIN_X = 0.5;
export const KEISHA_ORIGIN_Y = 368 / 384; // 0.95833 ground origin aligned with packed cells
export const KEISHA_SCALE_FACTOR = 168 / 336; // 0.50: keeps Keisha at normal human proportions in her low Capoeira Angola stance

export const DODGE_CELL_SIZE = 256;
export const DODGE_ORIGIN_X = 0.5;
export const DODGE_ORIGIN_Y = 248 / 256; // 0.96875 ground origin aligned with standard fighters

export interface DodgeAtlasConfig {
  textureKey: string;
  assetPath: string;
}

export const FIGHTER_DODGE_ATLASES: Record<number, DodgeAtlasConfig> = {
  [JADE_FIGHTER_ID]: { textureKey: 'fighter_01_dodge', assetPath: 'assets/sprites/dodge/fighter_01_dodge.webp' },
  [KEISHA_FIGHTER_ID]: { textureKey: 'keisha_dodge', assetPath: 'assets/sprites/dodge/keisha_dodge.webp' },
  [CRIMSON_FIGHTER_ID]: { textureKey: 'fighter_03_dodge', assetPath: 'assets/sprites/dodge/fighter_03_dodge.webp' },
  [FROST_FIGHTER_ID]: { textureKey: 'fighter_04_dodge', assetPath: 'assets/sprites/dodge/fighter_04_dodge.webp' },
  [TEAL_FIGHTER_ID]: { textureKey: 'fighter_05_dodge', assetPath: 'assets/sprites/dodge/fighter_05_dodge.webp' },
  [RUBY_FIGHTER_ID]: { textureKey: 'fighter_06_dodge', assetPath: 'assets/sprites/dodge/fighter_06_dodge.webp' },
  [AMBER_FIGHTER_ID]: { textureKey: 'fighter_08_dodge', assetPath: 'assets/sprites/dodge/fighter_08_dodge.webp' },
  [HOLLY_FIGHTER_ID]: { textureKey: 'holly_dodge', assetPath: 'assets/sprites/dodge/holly_dodge.webp' },
  [IVORY_FIGHTER_ID]: { textureKey: 'ivory_dodge', assetPath: 'assets/sprites/dodge/ivory_dodge.webp' },
  [ANKHARA_FIGHTER_ID]: { textureKey: 'ankhara_dodge', assetPath: 'assets/sprites/dodge/ankhara_dodge.webp' },
};

export const FIGHTER_DODGE_ATLAS_LIST: DodgeAtlasConfig[] = Object.values(FIGHTER_DODGE_ATLASES);

export function getDodgeAtlasConfig(fighterId: number): DodgeAtlasConfig | null {
  return FIGHTER_DODGE_ATLASES[fighterId] ?? null;
}

export const COMBO_CELL_SIZE = 256;
export const COMBO_ORIGIN_X = 0.5;
export const COMBO_ORIGIN_Y = 248 / 256; // 0.96875 ground origin aligned with all 10 fighters

export interface ComboAtlasConfig {
  textureKey: string;
  assetPath: string;
}

// 4x4 Capoeira combo kick atlases (Row 0: Meia-Lua Snap, Row 1: Rasteira Sweep, Row 2: Chibata Whip, Row 3: Martelo Crusher)
export const FIGHTER_COMBO_ATLASES: Record<number, ComboAtlasConfig> = {
  [JADE_FIGHTER_ID]: { textureKey: 'fighter_01_combos', assetPath: 'assets/sprites/combos/fighter_01_combos.webp' },
  [KEISHA_FIGHTER_ID]: { textureKey: 'keisha_combos', assetPath: 'assets/sprites/combos/keisha_combos.webp' },
  [CRIMSON_FIGHTER_ID]: { textureKey: 'fighter_03_combos', assetPath: 'assets/sprites/combos/fighter_03_combos.webp' },
  [FROST_FIGHTER_ID]: { textureKey: 'fighter_04_combos', assetPath: 'assets/sprites/combos/fighter_04_combos.webp' },
  [TEAL_FIGHTER_ID]: { textureKey: 'fighter_05_combos', assetPath: 'assets/sprites/combos/fighter_05_combos.webp' },
  [RUBY_FIGHTER_ID]: { textureKey: 'fighter_06_combos', assetPath: 'assets/sprites/combos/fighter_06_combos.webp' },
  [AMBER_FIGHTER_ID]: { textureKey: 'fighter_08_combos', assetPath: 'assets/sprites/combos/fighter_08_combos.webp' },
  [HOLLY_FIGHTER_ID]: { textureKey: 'holly_combos', assetPath: 'assets/sprites/combos/holly_combos.webp' },
  [IVORY_FIGHTER_ID]: { textureKey: 'ivory_combos', assetPath: 'assets/sprites/combos/ivory_combos.webp' },
  [ANKHARA_FIGHTER_ID]: { textureKey: 'ankhara_combos', assetPath: 'assets/sprites/combos/ankhara_combos.webp' },
};

export const FIGHTER_COMBO_ATLAS_LIST: ComboAtlasConfig[] = Object.values(FIGHTER_COMBO_ATLASES);

export function getComboAtlasConfig(fighterId: number): ComboAtlasConfig | null {
  return FIGHTER_COMBO_ATLASES[fighterId] ?? null;
}

export const ANKHARA_CELL_SIZE = 512;
export const ANKHARA_ORIGIN_X = 0.5;
export const ANKHARA_ORIGIN_Y = 496 / 512; // 0.96875 ground origin matching standard fighters
export const ANKHARA_SCALE_FACTOR = 212 / 380; // Matches standard 212px standing height
export const ANKHARA_AIR_EYE_LEVEL = 76; // Logical elevation placing her inverted handstand split kick at opponent eye level
export const ANKHARA_LAUNCH_MS = 90; // Snappy lunge -> leap -> invert windup
export const ANKHARA_SPIN_MS = 160; // 4 frames x 40ms per rapid 360-deg inverted split kick spin
export const ANKHARA_LAND_MS = 110; // Crisp mid-air tuck descent with generous rapid-A chain window
export const ANKHARA_MAX_COMBO_SPINS = 6; // Kept for AI cap; player can chain endlessly with rapid A taps!

export interface RubyKickStep {
  frame: number; // 0..17 in fighter_06_kick.webp (256x256 cells, 8x4 grid)
  durationMs: number;
  strikeIndex: number; // 0..2 on active 3-hit combo frames; -1 otherwise
  airLift: number; // 0..1 vertical somersault elevation fraction
  whoosh?: boolean;
}

export const RUBY_KICK_TIMELINE: RubyKickStep[] = [
  { frame: 0, durationMs: 13, strikeIndex: -1, airLift: 0 },
  { frame: 1, durationMs: 14, strikeIndex: -1, airLift: 0 },
  { frame: 2, durationMs: 15, strikeIndex: -1, airLift: 0 },
  { frame: 3, durationMs: 15, strikeIndex: -1, airLift: 0 },
  { frame: 4, durationMs: 23, strikeIndex: 0, airLift: 0.25, whoosh: true },
  { frame: 5, durationMs: 23, strikeIndex: 0, airLift: 0.65 },
  { frame: 6, durationMs: 20, strikeIndex: -1, airLift: 0.88 },
  { frame: 7, durationMs: 23, strikeIndex: 1, airLift: 1.0, whoosh: true },
  { frame: 8, durationMs: 22, strikeIndex: 1, airLift: 1.0 },
  { frame: 9, durationMs: 20, strikeIndex: -1, airLift: 0.96 },
  { frame: 10, durationMs: 23, strikeIndex: 2, airLift: 0.85, whoosh: true },
  { frame: 11, durationMs: 22, strikeIndex: 2, airLift: 0.68 },
  { frame: 12, durationMs: 19, strikeIndex: -1, airLift: 0.45 },
  { frame: 13, durationMs: 19, strikeIndex: -1, airLift: 0.18 },
  { frame: 14, durationMs: 18, strikeIndex: -1, airLift: 0 },
  { frame: 15, durationMs: 18, strikeIndex: -1, airLift: 0 },
  { frame: 16, durationMs: 17, strikeIndex: -1, airLift: 0 },
  { frame: 17, durationMs: 14, strikeIndex: -1, airLift: 0 },
];

export const RUBY_KICK_TOTAL_MS = RUBY_KICK_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);
export const RUBY_KICK_ARC_PEAK_LOGICAL = 48;
export const RUBY_KICK_REACH = 248;

export interface SignatureKickStep {
  frame: number;
  durationMs: number;
  strikeIndex: number; // 0..2 on active 3-hit combo frames; -1 otherwise
  airLift: number; // 0..1 vertical spring/arc elevation fraction
  vx: number; // advancing logical speed during this step (px/s)
  whoosh?: boolean;
  fxBurst?: boolean;
}

export type SignatureKickFxKind =
  | 'emerald_crescent'
  | 'crimson_tornado'
  | 'frost_glacial'
  | 'teal_cyclone'
  | 'toledo_gold';

export interface SignatureKickConfig {
  fighterId: number;
  textureKey: string;
  assetPath: string;
  cellWidth: number;
  cellHeight: number;
  originX: number;
  originY: number;
  timeline: SignatureKickStep[];
  totalMs: number;
  arcPeakLogical: number;
  reach: number;
  hitboxTopFrac: number;
  hitboxBottomFrac: number;
  fxKind: SignatureKickFxKind;
  fxColors: readonly [number, number, number];
}

function makeSigKick(
  cfg: Omit<SignatureKickConfig, 'totalMs'>
): SignatureKickConfig {
  return {
    ...cfg,
    totalMs: cfg.timeline.reduce((acc, s) => acc + s.durationMs, 0),
  };
}

// Power Moves (A / Space / J) for Jade, Crimson, Frost, Teal, and Keisha Ellis:
export const SIGNATURE_KICKS: Record<number, SignatureKickConfig> = {
  // 1. Jade Viper — Emerald Crescent Axe Kick (13 frames, 256x512)
  [JADE_FIGHTER_ID]: makeSigKick({
    fighterId: JADE_FIGHTER_ID,
    textureKey: 'fighter_01_kick',
    assetPath: 'assets/sprites/fighter_01_kick.webp',
    cellWidth: 256,
    cellHeight: 512,
    originX: 0.5,
    originY: 0.9922,
    arcPeakLogical: 38,
    reach: 252,
    hitboxTopFrac: 1.18,
    hitboxBottomFrac: 0.64,
    fxKind: 'emerald_crescent',
    fxColors: [0x22c55e, 0x86efac, 0xfef08a],
    timeline: [
      { frame: 0, durationMs: 24, strikeIndex: -1, airLift: 0, vx: 110 },
      { frame: 1, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 165 },
      { frame: 2, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 195 },
      { frame: 3, durationMs: 36, strikeIndex: -1, airLift: 0.36, vx: 255 },
      { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.86, vx: 275, whoosh: true, fxBurst: true },
      { frame: 5, durationMs: 48, strikeIndex: 0, airLift: 1.0, vx: 255, fxBurst: true },
      { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0.68, vx: 245, whoosh: true, fxBurst: true },
      { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0.24, vx: 185, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 80 },
      { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0, vx: 30 },
      { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 11, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 12, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 2. Keisha Ellis — Toledo Split-Kick (12 frames, 384x384, grounded handstand/cartwheel split-kick, 3 hits = 15% total!)
  [KEISHA_FIGHTER_ID]: makeSigKick({
    fighterId: KEISHA_FIGHTER_ID,
    textureKey: 'keisha_kick',
    assetPath: 'assets/sprites/keisha/keisha_kick.webp',
    cellWidth: KEISHA_CELL_SIZE,
    cellHeight: KEISHA_CELL_SIZE,
    originX: KEISHA_ORIGIN_X,
    originY: KEISHA_ORIGIN_Y,
    arcPeakLogical: 0,
    reach: 264,
    hitboxTopFrac: 1.12,
    hitboxBottomFrac: 0.32,
    fxKind: 'toledo_gold',
    fxColors: [0xfacc15, 0x3b82f6, 0xfef08a],
    timeline: [
      { frame: 0, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 110 },
      { frame: 1, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 180 },
      { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 225 },
      { frame: 3, durationMs: 46, strikeIndex: 0, airLift: 0, vx: 285, whoosh: true, fxBurst: true },
      { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0, vx: 300, fxBurst: true },
      { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0, vx: 310, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 56, strikeIndex: 1, airLift: 0, vx: 305, fxBurst: true },
      { frame: 7, durationMs: 54, strikeIndex: 2, airLift: 0, vx: 290, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 160 },
      { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0, vx: 75 },
      { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0, vx: 25 },
      { frame: 11, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 3. Crimson Fang — Crimson Propeller Kick (15 frames, 256x256)
  [CRIMSON_FIGHTER_ID]: makeSigKick({
    fighterId: CRIMSON_FIGHTER_ID,
    textureKey: 'fighter_03_kick',
    assetPath: 'assets/sprites/fighter_03_kick.webp',
    cellWidth: 256,
    cellHeight: 256,
    originX: 0.5,
    originY: 0.9844,
    arcPeakLogical: 66,
    reach: 266,
    hitboxTopFrac: 1.08,
    hitboxBottomFrac: 0.62,
    fxKind: 'crimson_tornado',
    fxColors: [0xef4444, 0xfca5a5, 0xfde047],
    timeline: [
      { frame: 0, durationMs: 20, strikeIndex: -1, airLift: 0, vx: 130 },
      { frame: 1, durationMs: 22, strikeIndex: -1, airLift: 0, vx: 180 },
      { frame: 2, durationMs: 24, strikeIndex: -1, airLift: 0.12, vx: 230 },
      { frame: 3, durationMs: 28, strikeIndex: -1, airLift: 0.58, vx: 285 },
      { frame: 4, durationMs: 30, strikeIndex: -1, airLift: 0.9, vx: 315 },
      { frame: 5, durationMs: 46, strikeIndex: 0, airLift: 1.0, vx: 335, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 42, strikeIndex: 0, airLift: 1.0, vx: 340, fxBurst: true },
      { frame: 7, durationMs: 48, strikeIndex: 1, airLift: 1.0, vx: 345, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 46, strikeIndex: 1, airLift: 0.98, vx: 340, fxBurst: true },
      { frame: 9, durationMs: 52, strikeIndex: 2, airLift: 0.94, vx: 325, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 44, strikeIndex: 2, airLift: 0.84, vx: 270, fxBurst: true },
      { frame: 10, durationMs: 36, strikeIndex: -1, airLift: 0.48, vx: 155 },
      { frame: 11, durationMs: 34, strikeIndex: -1, airLift: 0.14, vx: 65 },
      { frame: 12, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 20 },
      { frame: 13, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 14, durationMs: 22, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 4. Frost Jacket — Glacial Handspring Kick (14 frames, 256x512)
  [FROST_FIGHTER_ID]: makeSigKick({
    fighterId: FROST_FIGHTER_ID,
    textureKey: 'fighter_04_kick',
    assetPath: 'assets/sprites/fighter_04_kick.webp',
    cellWidth: 256,
    cellHeight: 512,
    originX: 0.5,
    originY: 0.9922,
    arcPeakLogical: 30,
    reach: 262,
    hitboxTopFrac: 1.18,
    hitboxBottomFrac: 0.64,
    fxKind: 'frost_glacial',
    fxColors: [0x38bdf8, 0xbae6fd, 0xffffff],
    timeline: [
      { frame: 0, durationMs: 20, strikeIndex: -1, airLift: 0, vx: 120 },
      { frame: 1, durationMs: 24, strikeIndex: -1, airLift: 0, vx: 165 },
      { frame: 2, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 195 },
      { frame: 3, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 215 },
      { frame: 4, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 230 },
      { frame: 5, durationMs: 48, strikeIndex: 0, airLift: 0, vx: 270, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 54, strikeIndex: 1, airLift: 0.45, vx: 325, whoosh: true, fxBurst: true },
      { frame: 7, durationMs: 58, strikeIndex: 2, airLift: 0.65, vx: 340, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 48, strikeIndex: 2, airLift: 0.35, vx: 245, fxBurst: true },
      { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0, vx: 110 },
      { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0, vx: 40 },
      { frame: 11, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 12, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 13, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 5. Teal Tempest — 360° Advancing Cyclone Hook Kick (14 frames, 256x256)
  [TEAL_FIGHTER_ID]: makeSigKick({
    fighterId: TEAL_FIGHTER_ID,
    textureKey: 'fighter_05_kick',
    assetPath: 'assets/sprites/fighter_05_kick.webp',
    cellWidth: 256,
    cellHeight: 256,
    originX: 0.5,
    originY: 0.9844,
    arcPeakLogical: 26,
    reach: 256,
    hitboxTopFrac: 1.06,
    hitboxBottomFrac: 0.65,
    fxKind: 'teal_cyclone',
    fxColors: [0x14b8a6, 0x5eead4, 0xffffff],
    timeline: [
      { frame: 0, durationMs: 22, strikeIndex: -1, airLift: 0, vx: 140 },
      { frame: 1, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 200 },
      { frame: 2, durationMs: 32, strikeIndex: -1, airLift: 0.08, vx: 245 },
      { frame: 3, durationMs: 34, strikeIndex: -1, airLift: 0.22, vx: 265 },
      { frame: 4, durationMs: 38, strikeIndex: -1, airLift: 0.45, vx: 280 },
      { frame: 5, durationMs: 48, strikeIndex: 0, airLift: 0.82, vx: 295, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 50, strikeIndex: 1, airLift: 1.0, vx: 300, whoosh: true, fxBurst: true },
      { frame: 7, durationMs: 48, strikeIndex: 1, airLift: 0.96, vx: 280, fxBurst: true },
      { frame: 8, durationMs: 52, strikeIndex: 2, airLift: 0.72, vx: 230, whoosh: true, fxBurst: true },
      { frame: 9, durationMs: 38, strikeIndex: -1, airLift: 0.34, vx: 110 },
      { frame: 10, durationMs: 34, strikeIndex: -1, airLift: 0.08, vx: 45 },
      { frame: 11, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 12, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 0 },
      { frame: 13, durationMs: 24, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),
};

export const SIGNATURE_KICK_LIST: SignatureKickConfig[] = Object.values(SIGNATURE_KICKS);

export function getSignatureKickConfig(fighterId: number): SignatureKickConfig | null {
  return SIGNATURE_KICKS[fighterId] ?? null;
}

export function getSignatureKickStep(
  cfg: SignatureKickConfig,
  elapsedMs: number
): { index: number; step: SignatureKickStep; totalMs: number } {
  let acc = 0;
  for (let i = 0; i < cfg.timeline.length; i++) {
    acc += cfg.timeline[i].durationMs;
    if (elapsedMs < acc) {
      return { index: i, step: cfg.timeline[i], totalMs: cfg.totalMs };
    }
  }
  const lastIdx = cfg.timeline.length - 1;
  return { index: lastIdx, step: cfg.timeline[lastIdx], totalMs: cfg.totalMs };
}

export const AMBER_CARTWHEEL_CELL_W = 896;
export const AMBER_CARTWHEEL_CELL_H = 448;
export const AMBER_CARTWHEEL_FLOOR_Y = 426;
export const AMBER_CARTWHEEL_ANCHOR_X = 168;
export const AMBER_CARTWHEEL_STAND_H = 320;
export const AMBER_CARTWHEEL_END_OFFSET = 560;

export const AMBER_CARTWHEEL_DURATIONS_MS: readonly number[] = [
  30, 19, 24, 24, 24, 24, 24, 24, 24, 24,
  19, 19, 19, 19, 19, 19, 24, 19, 19, 19,
  19, 19, 19, 24, 24, 24, 24, 24, 24, 24,
  24, 24, 24, 24, 24, 30,
];

export const AMBER_CARTWHEEL_OFFSETS_PX: readonly number[] = [
  0, 7, 6, -3, -9, 38, 82, 97, 110, 123,
  172, 167, 176, 205, 239, 258, 277, 303, 321, 355,
  384, 392, 388, 437, 450, 463, 478, 523, 569, 563,
  554, 553, 554, 556, 554, 560,
];

export interface AmberShoeBox {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}

export interface AmberCartwheelStep {
  frame: number;
  durationMs: number;
  offsetPx: number;
  strikeIndex: number;
  shoeBoxes: readonly AmberShoeBox[];
  whoosh?: boolean;
}

const AMBER_CARTWHEEL_SHOE_HITBOXES: Record<number, { strikeIndex: number; boxes: AmberShoeBox[]; whoosh?: boolean }> = {
  15: { strikeIndex: 0, boxes: [{ x0: 480, y0: 56, x1: 536, y1: 108 }] },
  16: {
    strikeIndex: 0,
    boxes: [
      { x0: 550, y0: 96, x1: 622, y1: 148 },
      { x0: 256, y0: 100, x1: 326, y1: 148 },
    ],
    whoosh: true,
  },
  17: { strikeIndex: 0, boxes: [{ x0: 588, y0: 178, x1: 664, y1: 232 }] },
  18: { strikeIndex: 1, boxes: [{ x0: 608, y0: 228, x1: 678, y1: 294 }], whoosh: true },
  19: {
    strikeIndex: 1,
    boxes: [
      { x0: 626, y0: 306, x1: 678, y1: 376 },
      { x0: 538, y0: 46, x1: 608, y1: 108 },
    ],
  },
  20: { strikeIndex: 2, boxes: [{ x0: 618, y0: 70, x1: 692, y1: 126 }], whoosh: true },
  21: { strikeIndex: 2, boxes: [{ x0: 668, y0: 134, x1: 744, y1: 182 }] },
  22: { strikeIndex: 2, boxes: [{ x0: 680, y0: 148, x1: 754, y1: 202 }] },
  23: { strikeIndex: 2, boxes: [{ x0: 768, y0: 232, x1: 822, y1: 294 }] },
};

export const AMBER_CARTWHEEL_TIMELINE: AmberCartwheelStep[] = AMBER_CARTWHEEL_DURATIONS_MS.map((durationMs, frame) => {
  const hit = AMBER_CARTWHEEL_SHOE_HITBOXES[frame];
  return {
    frame,
    durationMs,
    offsetPx: AMBER_CARTWHEEL_OFFSETS_PX[frame],
    strikeIndex: hit ? hit.strikeIndex : -1,
    shoeBoxes: hit ? hit.boxes : [],
    whoosh: hit?.whoosh,
  };
});

export const AMBER_CARTWHEEL_TOTAL_MS = AMBER_CARTWHEEL_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);

export const HOLLY_CELL_SIZE = 627; // 2x2 grid on 1254x1254 transparent atlases
export const HOLLY_ORIGIN_X = 400 / 800; // 0.5
export const HOLLY_ORIGIN_Y = 656 / 672; // 0.97619 ground origin
export const HOLLY_SCALE_FACTOR = (213.82 * 1.04) / 607;
export const HOLLY_SPEED_MULT = 1.03;
export const HOLLY_KICK_HIT_DAMAGE = 3; // 3% per hit across Holly's 6-hit spinning kick (18% total!)
export const HOLLY_SPIN_HIT_COUNT = 6;
export const HOLLY_ARC_START_MS = 150;
export const HOLLY_ARC_END_MS = 2360;
export const HOLLY_MAX_FORWARD_TRAVEL = 780;
export const IVORY_SPIN_TOTAL_DAMAGE = 16;
export const IVORY_SPIN_HIT_DAMAGES: readonly [number, number, number] = [5.3, 5.3, 5.4];
export const IVORY_LAUNCH_END_MS = 270;
export const IVORY_SPIN_END_MS = 1830;
export const IVORY_CHAIN_WINDOW_START_MS = 860;
export const IVORY_MAX_EXTRA_CHAINS = 4;

export interface HollyAttackStep {
  name: string;
  atlas:
    | 'holly_turn'
    | 'holly_kick'
    | 'holly_launch'
    | 'holly_spin_a'
    | 'holly_spin_b'
    | 'holly_land'
    | 'fighter_09'
    | 'ivory_launch'
    | 'ivory_spin_a'
    | 'ivory_spin_b'
    | 'ivory_land';
  frame: number;
  durationMs: number;
  invertFlip: boolean;
  strikeIndex: number;
  whoosh?: boolean;
}

function buildHollySpinCycle(strikeIndex: number): HollyAttackStep[] {
  return [
    { name: 'SpinA0', atlas: 'holly_spin_a', frame: 0, durationMs: 70, invertFlip: false, strikeIndex, whoosh: true },
    { name: 'SpinA1', atlas: 'holly_spin_a', frame: 1, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinA2', atlas: 'holly_spin_a', frame: 2, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinA3', atlas: 'holly_spin_a', frame: 3, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB0', atlas: 'holly_spin_b', frame: 1, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB1', atlas: 'holly_spin_b', frame: 2, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB2', atlas: 'holly_spin_b', frame: 3, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB3', atlas: 'holly_spin_b', frame: 0, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinC0', atlas: 'holly_spin_a', frame: 1, durationMs: 30, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinC1', atlas: 'holly_spin_b', frame: 2, durationMs: 30, invertFlip: false, strikeIndex: -1 },
  ];
}

export const HOLLY_ATTACK_TIMELINE: HollyAttackStep[] = [
  { name: 'Launch0', atlas: 'holly_launch', frame: 0, durationMs: 65, invertFlip: false, strikeIndex: -1 },
  { name: 'Launch1', atlas: 'holly_launch', frame: 1, durationMs: 65, invertFlip: false, strikeIndex: -1 },
  { name: 'Launch2', atlas: 'holly_launch', frame: 2, durationMs: 55, invertFlip: false, strikeIndex: -1 },
  { name: 'Launch3', atlas: 'holly_launch', frame: 3, durationMs: 65, invertFlip: false, strikeIndex: -1 },
  ...buildHollySpinCycle(0),
  ...buildHollySpinCycle(1),
  ...buildHollySpinCycle(2),
  ...buildHollySpinCycle(3),
  ...buildHollySpinCycle(4),
  ...buildHollySpinCycle(5),
  { name: 'Land0', atlas: 'holly_land', frame: 0, durationMs: 65, invertFlip: false, strikeIndex: -1 },
  { name: 'Land1', atlas: 'holly_land', frame: 1, durationMs: 55, invertFlip: false, strikeIndex: -1 },
  { name: 'Land2', atlas: 'holly_land', frame: 2, durationMs: 70, invertFlip: false, strikeIndex: -1 },
  { name: 'Land3', atlas: 'holly_land', frame: 3, durationMs: 80, invertFlip: false, strikeIndex: -1 },
];

export const HOLLY_ATTACK_TOTAL_MS = HOLLY_ATTACK_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);

function buildIvorySpinCycle(strikeIndex: number): HollyAttackStep[] {
  return [
    { name: 'SpinA0', atlas: 'ivory_spin_a', frame: 0, durationMs: 80, invertFlip: false, strikeIndex, whoosh: true },
    { name: 'SpinA1', atlas: 'ivory_spin_a', frame: 1, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinA2', atlas: 'ivory_spin_a', frame: 2, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinA3', atlas: 'ivory_spin_a', frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB0', atlas: 'ivory_spin_b', frame: 1, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB1', atlas: 'ivory_spin_b', frame: 2, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB2', atlas: 'ivory_spin_b', frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinB3', atlas: 'ivory_spin_b', frame: 0, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinC0', atlas: 'ivory_spin_a', frame: 1, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinC1', atlas: 'ivory_spin_a', frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinC2', atlas: 'ivory_spin_b', frame: 2, durationMs: 40, invertFlip: false, strikeIndex: -1 },
    { name: 'SpinC3', atlas: 'ivory_spin_b', frame: 3, durationMs: 40, invertFlip: false, strikeIndex: -1 },
  ];
}

export const IVORY_ATTACK_TIMELINE: HollyAttackStep[] = [
  { name: 'Launch0', atlas: 'ivory_launch', frame: 0, durationMs: 70, invertFlip: false, strikeIndex: -1 },
  { name: 'Launch1', atlas: 'ivory_launch', frame: 1, durationMs: 70, invertFlip: false, strikeIndex: -1 },
  { name: 'Launch2', atlas: 'ivory_launch', frame: 2, durationMs: 60, invertFlip: false, strikeIndex: -1 },
  { name: 'Launch3', atlas: 'ivory_launch', frame: 3, durationMs: 70, invertFlip: false, strikeIndex: -1 },
  ...buildIvorySpinCycle(0),
  ...buildIvorySpinCycle(1),
  ...buildIvorySpinCycle(2),
  { name: 'Land0', atlas: 'ivory_land', frame: 0, durationMs: 70, invertFlip: false, strikeIndex: -1 },
  { name: 'Land1', atlas: 'ivory_land', frame: 1, durationMs: 60, invertFlip: false, strikeIndex: -1 },
  { name: 'Land2', atlas: 'ivory_land', frame: 2, durationMs: 80, invertFlip: false, strikeIndex: -1 },
  { name: 'Land3', atlas: 'ivory_land', frame: 3, durationMs: 90, invertFlip: false, strikeIndex: -1 },
];

export const IVORY_ATTACK_TOTAL_MS = IVORY_ATTACK_TIMELINE.reduce((acc, s) => acc + s.durationMs, 0);
export const IVORY_ARC_START_MS = 160;
export const IVORY_ARC_END_MS = 1920;
export const IVORY_ARC_PEAK_LOGICAL = 112;
export const IVORY_MAX_FORWARD_TRAVEL = 760;

// All 10 playable fighters are Angola Capoeiristas, with Ankhara as the Capoeira Roda Mestre:
export const FIGHTERS: FighterDef[] = [
  {
    id: JADE_FIGHTER_ID,
    key: 'fighter_01',
    name: 'JADE VIPER',
    title: 'Emerald Angola Capoeirista',
    accentColor: 0x22c55e,
    accentHex: '#22c55e',
    bio: 'Swift Angola Capoeirista whose low ginga explodes into a rising-and-falling Emerald Crescent Axe Power Move.',
    kickName: 'EMERALD CRESCENT AXE!',
    kickLunge: 76,
  },
  {
    id: KEISHA_FIGHTER_ID,
    key: 'keisha_move',
    name: 'KEISHA ELLIS',
    title: 'Toledo Angola Capoeirista',
    accentColor: 0xfacc15,
    accentHex: '#facc15',
    bio: 'Toledo, Ohio Angola Capoeirista setting the stage for kicking combos—flowing from low ginga into a 3-hit handstand split-kick Power Move!',
    kickName: 'TOLEDO SPLIT-KICK!',
    kickLunge: 84,
  },
  {
    id: CRIMSON_FIGHTER_ID,
    key: 'fighter_03',
    name: 'CRIMSON FANG',
    title: 'Scarlet Angola Capoeirista',
    accentColor: 0xef4444,
    accentHex: '#ef4444',
    bio: 'Seasoned Angola Capoeirista veteran who weaves pure malícia into an airborne 3-hit Crimson Propeller Power Move.',
    kickName: 'CRIMSON PROPELLER!',
    kickLunge: 98,
  },
  {
    id: FROST_FIGHTER_ID,
    key: 'fighter_04',
    name: 'FROST JACKET',
    title: 'Cobalt Angola Capoeirista',
    accentColor: 0x3b82f6,
    accentHex: '#3b82f6',
    bio: 'Cool-headed Angola Capoeirista who vaults from the ground into an advancing 3-hit Glacial Handspring Power Move.',
    kickName: 'GLACIAL HANDSPRING!',
    kickLunge: 86,
  },
  {
    id: TEAL_FIGHTER_ID,
    key: 'fighter_05',
    name: 'TEAL TEMPEST',
    title: 'Braided Angola Capoeirista',
    accentColor: 0x14b8a6,
    accentHex: '#14b8a6',
    bio: 'Fluid Angola Capoeirista who rides the berimbau tempo through a full 360° Advancing Cyclone Hook Power Move.',
    kickName: '360° CYCLONE HOOK!',
    kickLunge: 82,
  },
  {
    id: RUBY_FIGHTER_ID,
    key: 'fighter_06',
    name: 'RUBY SWEEP',
    title: 'Angola Rasteira Capoeirista',
    accentColor: 0xbe123c,
    accentHex: '#be123c',
    bio: 'Disciplined Angola Capoeirista famous for her low negativa footwork and blistering somersault flash-kick Power Move.',
    kickName: 'CRIMSON SWEEP!',
    kickLunge: 86,
  },
  {
    id: AMBER_FIGHTER_ID,
    key: 'fighter_08',
    name: 'AMBER BRAWLER',
    title: 'Angola Aú Capoeirista',
    accentColor: 0xf97316,
    accentHex: '#f97316',
    bio: 'Fearless Angola Capoeirista whose sweeping aú cartwheel split-kick Power Move crashes across the roda floor.',
    kickName: 'AÚ CARTWHEEL CRUSH!',
    kickLunge: 92,
  },
  {
    id: HOLLY_FIGHTER_ID,
    key: 'fighter_09',
    name: 'HOLLY',
    title: 'Winter Angola Capoeirista',
    accentColor: 0xe11d48,
    accentHex: '#fb7185',
    bio: 'Razor-fast winter Angola Capoeirista who launches into a blistering six-hit 360° airborne spinning heel Power Move.',
    kickName: 'CRIMSON SPIN HEEL!',
    kickLunge: 0,
  },
  {
    id: IVORY_FIGHTER_ID,
    key: 'fighter_13',
    name: 'IVORY',
    title: 'Frost Angola Capoeirista',
    accentColor: 0xe2e8f0,
    accentHex: '#f8fafc',
    bio: 'Holly’s all-white Angola Capoeirista twin—whirling into a blistering three-hit Chute Giratório spinning Power Move.',
    kickName: 'CHUTE GIRATÓRIO!',
    kickLunge: 0,
  },
  {
    id: ANKHARA_FIGHTER_ID,
    key: 'fighter_14',
    name: 'ANKHARA',
    title: 'Capoeira Roda Mestre',
    accentColor: 0x14b8a6,
    accentHex: '#2dd4bf',
    bio: 'Capoeira Roda Mestre of Dark RODA—hovering inverted at eye level for relentless spinning split-kick Power Moves.',
    kickName: 'RODA HELICOPTER!',
    kickLunge: 72,
  },
];

export const SNOWMAN_FIGHTER_ID = 99;
export const SNOWMAN_FIGHTER_DEF: FighterDef = {
  id: SNOWMAN_FIGHTER_ID,
  key: 'snowman_fighter',
  name: 'FROST SNOWMAN',
  title: 'Endless Ice Golem',
  accentColor: 0x38bdf8,
  accentHex: '#7dd3fc',
  bio: 'An enchanted gothic snowman animated by Dark RODA’s frozen ballroom curse.',
  kickName: 'BLIZZARD BOOT!',
  kickLunge: 68,
};

export const STAGES: StageDef[] = [
  {
    id: 1,
    key: 'stage_01',
    name: 'PUMPKIN FOYER',
    paletteHex: '#fb923c',
    accentColor: 0xfb923c,
    hazardColor: 0x38bdf8,
    phantomWhisper: 'The oak gates slam shut. Step into the roda with pure kicking rhythm.',
    hazardIntervalMs: 7600,
    wallSeamFrac: 0.83,
  },
  {
    id: 2,
    key: 'stage_02',
    name: 'PORTRAIT GALLERY',
    paletteHex: '#34d399',
    accentColor: 0x34d399,
    hazardColor: 0x4ade80,
    phantomWhisper: 'Painted eyes follow every ginga. Evade cleanly or fall.',
    hazardIntervalMs: 7300,
    wallSeamFrac: 0.84,
  },
  {
    id: 3,
    key: 'stage_03',
    name: 'CURSED LIBRARY',
    paletteHex: '#fbbf24',
    accentColor: 0xfbbf24,
    hazardColor: 0x38bdf8,
    phantomWhisper: 'Ancient tomes foretold ten Angola Capoeiristas bound by the Dark RODA.',
    hazardIntervalMs: 7100,
    wallSeamFrac: 0.75,
  },
  {
    id: 4,
    key: 'stage_04',
    name: 'ALCHEMY CORRIDOR',
    paletteHex: '#a3e635',
    accentColor: 0xa3e635,
    hazardColor: 0x22d3ee,
    phantomWhisper: 'Volatile coils crackle beneath the stone. Leap or evade before the spark!',
    hazardIntervalMs: 6800,
    wallSeamFrac: 0.79,
  },
  {
    id: 5,
    key: 'stage_05',
    name: 'SHADOW ARMORY',
    paletteHex: '#60a5fa',
    accentColor: 0x60a5fa,
    hazardColor: 0x93c5fd,
    phantomWhisper: 'Hollow knights stand silent—only your kicks and ginga speak here.',
    hazardIntervalMs: 6600,
    wallSeamFrac: 0.79,
  },
  {
    id: 6,
    key: 'stage_06',
    name: 'IRON CELLBLOCK',
    paletteHex: '#f97316',
    accentColor: 0xf97316,
    hazardColor: 0x38bdf8,
    phantomWhisper: 'No continues in these chains. Every loss is etched into stone.',
    hazardIntervalMs: 6400,
    wallSeamFrac: 0.82,
  },
  {
    id: 7,
    key: 'stage_07',
    name: 'PIPE ORGAN HALL',
    paletteHex: '#e879f9',
    accentColor: 0xe879f9,
    hazardColor: 0xf0abfc,
    phantomWhisper: 'The organ plays for the undefeated. Match its rhythm with 3-hit combos.',
    hazardIntervalMs: 6200,
    wallSeamFrac: 0.77,
  },
  {
    id: 8,
    key: 'stage_08',
    name: 'CLOCKWORK TOWER',
    paletteHex: '#f59e0b',
    accentColor: 0xf59e0b,
    hazardColor: 0x38bdf8,
    phantomWhisper: 'No clock ticks here—only the emerald skull watches your roda.',
    hazardIntervalMs: 6000,
    wallSeamFrac: 0.78,
  },
  {
    id: 9,
    key: 'stage_09',
    name: 'CURSED BRIAR VAULT',
    paletteHex: '#2dd4bf',
    accentColor: 0x2dd4bf,
    hazardColor: 0x67e8f9,
    phantomWhisper: 'Thorny vines choke the vault. Strike true when feet touch stone.',
    hazardIntervalMs: 5800,
    wallSeamFrac: 0.82,
  },
  {
    id: 10,
    key: 'stage_10',
    name: 'SPECTRAL BANQUET',
    paletteHex: '#38bdf8',
    accentColor: 0x38bdf8,
    hazardColor: 0x7dd3fc,
    phantomWhisper: 'Blue flames roar in the hearth. The Roda Mestre draws near.',
    hazardIntervalMs: 5600,
    wallSeamFrac: 0.76,
  },
  {
    id: 11,
    key: 'stage_11',
    name: 'BONE CATACOMB',
    paletteHex: '#4ade80',
    accentColor: 0x4ade80,
    hazardColor: 0x4ade80,
    phantomWhisper: 'Glowing runes pulse in the crypt. Break the seal with your Power Move!',
    hazardIntervalMs: 5400,
    wallSeamFrac: 0.82,
  },
  {
    id: 12,
    key: 'stage_12',
    name: 'CURSED THRONE HALL',
    paletteHex: '#f43f5e',
    accentColor: 0xf43f5e,
    hazardColor: 0x34d399,
    phantomWhisper: 'The heart of Dark RODA! Victory here shatters the castle curse!',
    hazardIntervalMs: 5200,
    wallSeamFrac: 0.79,
  },
  {
    id: HOLLY_STAGE_ID,
    key: 'stage_13',
    name: 'FROSTED BALLROOM',
    paletteHex: '#7dd3fc',
    accentColor: 0x38bdf8,
    hazardColor: 0xbae6fd,
    phantomWhisper: 'Frost coats the grand stairs of Holly’s ballroom. Watch for the Crimson Heel!',
    hazardIntervalMs: 5900,
    wallSeamFrac: 0.74,
  },
  {
    id: ANKHARA_STAGE_ID,
    key: 'stage_14',
    name: 'EGYPTIAN TEMPLE HALL',
    paletteHex: '#2dd4bf',
    accentColor: 0x14b8a6,
    hazardColor: 0xfacc15,
    phantomWhisper: 'The sacred temple of Capoeira Roda Mestre Ankhara! Feel the berimbau call!',
    hazardIntervalMs: 6000,
    wallSeamFrac: 0.74,
  },
  {
    id: KEISHA_STAGE_ID,
    key: 'stage_15',
    name: "KEISHA'S LIVING ROOM · TOLEDO, OHIO",
    paletteHex: '#facc15',
    accentColor: 0xfacc15,
    hazardColor: 0x38bdf8,
    phantomWhisper: 'Golden sunset over Toledo! Berimbaus line the wall—step into Keisha’s roda!',
    hazardIntervalMs: 6500,
    wallSeamFrac: 0.69,
  },
];

export function getTotalFightsForMode(_playerFighterId: number, _gameMode?: string): number {
  return TOTAL_FIGHTS;
}

export function getBestOfForFight(
  fightIndex: number,
  mode: SeriesMode,
  isEndlessMode = false
): 1 | 3 | 5 | 7 | 9 {
  if (isEndlessMode) return 1;
  if (mode === 'bo3') return 3;
  if (mode === 'bo5') return 5;
  if (mode === 'bo7') return 7;
  if (mode === 'bo9') return 9;
  if (fightIndex < 7) return 3;
  if (fightIndex < 14) return 5;
  if (fightIndex < 21) return 7;
  return 9;
}

export function getFighterDefById(fighterId: number): FighterDef {
  if (fighterId === SNOWMAN_FIGHTER_ID) return SNOWMAN_FIGHTER_DEF;
  return FIGHTERS.find((f) => f.id === fighterId) ?? FIGHTERS[0];
}

/**
 * Returns opponent fighter for a given fight index in the 27-Fight Dark RODA Castle Journey.
 * Fight 27 is always the Final Boss showdown against Capoeira Roda Mestre Ankhara
 * (or Holly if the player chose Ankhara).
 */
export function getOpponentForFight(
  fightIndex: number,
  playerFighterId: number,
  finalChallengerId?: number
): FighterDef {
  if (fightIndex === TOTAL_FIGHTS - 1) {
    const bossId =
      finalChallengerId && finalChallengerId !== playerFighterId
        ? finalChallengerId
        : playerFighterId === ANKHARA_FIGHTER_ID
          ? HOLLY_FIGHTER_ID
          : ANKHARA_FIGHTER_ID;
    return getFighterDefById(bossId);
  }

  const rivals = FIGHTERS.filter((f) => f.id !== playerFighterId);
  const offset = (playerFighterId + fightIndex) % rivals.length;
  return rivals[offset];
}

export function getStageForFight(
  fightIndex: number,
  _playerFighterId?: number,
  opponentFighterId?: number
): StageDef {
  if (fightIndex === TOTAL_FIGHTS - 1) {
    return STAGES.find((s) => s.id === 12) ?? STAGES[11];
  }
  if (opponentFighterId !== undefined && isKeisha(opponentFighterId)) {
    return STAGES.find((s) => s.id === KEISHA_STAGE_ID) ?? STAGES[STAGES.length - 1];
  }
  if (opponentFighterId !== undefined && isWinterTwin(opponentFighterId)) {
    return STAGES.find((s) => s.id === HOLLY_STAGE_ID) ?? STAGES[STAGES.length - 1];
  }
  if (opponentFighterId !== undefined && isAnkhara(opponentFighterId)) {
    return STAGES.find((s) => s.id === ANKHARA_STAGE_ID) ?? STAGES[STAGES.length - 1];
  }
  return STAGES[fightIndex % STAGES.length];
}

/**
 * Punchy sprite-guided confrontation lines for the Final Boss showdown in Dark RODA.
 */
export function getFinalBossIntroLines(
  player: FighterDef,
  opponent: FighterDef
): { playerLine: string; opponentLine: string } {
  if (isAnkhara(player.id)) {
    return {
      playerLine: `I am the Capoeira Roda Mestre of Dark RODA! Show me your sharpest Angola rhythm, ${opponent.name}!`,
      opponentLine: `Every hall led to this roda, Mestre Ankhara! My kicking combos will shatter the castle curse!`,
    };
  }
  if (isKeisha(player.id)) {
    return {
      playerLine: `Toledo pride at the top of Dark RODA, Mestre Ankhara! Let’s see if the Roda Mestre can handle my split-kick!`,
      opponentLine: `Welcome to the final roda, Keisha Ellis! Your Toledo ginga brought you here—now answer the Capoeira Roda Mestre!`,
    };
  }
  const heroLine = isWinterTwin(player.id)
    ? `At the top of Dark RODA at last, Mestre Ankhara! One spinning Angola heel breaks this castle spell!`
    : `We danced through every haunted roda with pure kicks, Mestre Ankhara! Now let’s shatter the curse!`;
  return {
    playerLine: heroLine,
    opponentLine: `I am Ankhara, Capoeira Roda Mestre! Ten Angola Capoeiristas entered Dark RODA—prove your ginga and walk free!`,
  };
}

/**
 * Sprite-guided ending dialogue for Dark RODA.
 */
export function getEndingDialogue(
  hero: FighterDef,
  finalOpponent: FighterDef,
  _wins = 0,
  _losses = 0
): { title: string; rivalLine: string; heroLine: string; summary: string } {
  if (isKeisha(hero.id)) {
    return {
      title: 'DARK RODA CURSE SHATTERED!',
      rivalLine: `Magnificent ginga, Keisha Ellis! You answered the Capoeira Roda Mestre—Toledo’s rhythm broke the curse!`,
      heroLine: `That’s how we set the stage in Toledo! The Dark RODA curse is broken—time to celebrate back in my living room!`,
      summary: `KEISHA ELLIS conquered all ${TOTAL_FIGHTS} fights of Dark RODA with her Toledo Angola kicking combos and bested ${finalOpponent.name} in the final roda!`,
    };
  }
  if (isAnkhara(hero.id)) {
    return {
      title: 'THE RODA MESTRE TRIUMPHS!',
      rivalLine: `Unbelievable footwork, Mestre Ankhara! No one in Dark RODA can match the Capoeira Roda Mestre!`,
      heroLine: `The sacred roda is complete and the curse lifts at sunrise. Every Angola Capoeirista walks free!`,
      summary: `Capoeira Roda Mestre ANKHARA proved her mastery across all ${TOTAL_FIGHTS} fights of Dark RODA and unsealed the castle at dawn!`,
    };
  }
  return {
    title: 'DARK RODA CURSE SHATTERED!',
    rivalLine: `Well played in the roda, ${hero.name}! You matched the Capoeira Roda Mestre—the curse is broken!`,
    heroLine: isWinterTwin(hero.id)
      ? `The Dark RODA curse is shattered! Pure Angola kicks and rhythm opened the gates to a winter dawn!`
      : `The Dark RODA curse is shattered! Ten Angola Capoeiristas stand free as dawn breaks over the castle!`,
    summary: `${hero.name} conquered Dark RODA’s haunted halls with pure Angola kicking combos and defeated ${finalOpponent.name} in Fight ${TOTAL_FIGHTS}!`,
  };
}

const STAGE_COMMENTS_SERIOUS: Record<number, string[]> = {
  1: [
    'Carved pumpkins and locked oak doors? Let the berimbau start the roda!',
    'Jack-o-lanterns grinning at us... keep your ginga sharp!',
    'Nice foyer. Shame I have to kick my way through it.',
  ],
  2: [
    'Those portraits are watching our ginga. Focus on the roda!',
    'Creepy paintings everywhere—don’t blink!',
    'Haunted gallery? Let’s show those eyes true Capoeira Angola!',
  ],
  3: [
    'Dusty spellbooks and cobwebs... my Angola kicks need no magic.',
    'Quiet in the library? Not once this 3-hit combo lands!',
    'Cursed tomes can’t dodge a clean meia-lua.',
  ],
  4: [
    'Watch those bubbling coils—evade before the floor sparks!',
    'Smells like ozone and trouble. Time your jumps and evades!',
    'Alchemy sparks? I’ll roll right past them!',
  ],
  5: [
    'Empty armor lining the walls... stay low in the ginga!',
    'Cold steel in the dark. Pure kicks and footwork settle this!',
    'Even hollow knights respect a clean martelo.',
  ],
  6: [
    'Iron bars and chains—nobody’s trapping an Angola Capoeirista!',
    'This dungeon chills the bone. Let’s end this fast!',
    'No continues in the cellblock. Bring your best combo!',
  ],
  7: [
    'That haunted organ is rattling the floor—match its beat!',
    'Spooky melody... let’s answer its rhythm with kicks!',
    'Echoes in the organ hall—keep your ginga flowing!',
  ],
  8: [
    'Giant gears turning with no clock... eerie!',
    'No timer here—just that glowing skull watching our roda.',
    'Clockwork tower? I’ll knock your rhythm off-beat!',
  ],
  9: [
    'Thorns and mossy stone everywhere—watch your footwork!',
    'This haunted briar vault reeks of Dark RODA mist.',
    'Vines can’t tangle an Angola Capoeirista!',
  ],
  10: [
    'Blue flames at a ghost banquet? Count me out!',
    'Set the table—I’m serving a 3-hit kicking combo!',
    'Cold feast, hotter roda. Let’s go!',
  ],
  11: [
    'Glowing runes and stacked skulls... the Roda Mestre is close!',
    'Catacombs don’t scare me. Step into the circle!',
    'One Power Move to rattle every bone in this crypt!',
  ],
  12: [
    'The Cursed Throne Hall! One final roda breaks Dark RODA!',
    'So this is the castle’s heart. Finish it with style!',
    'All the way to the top—no turning back now!',
  ],
  13: [
    'A frozen ballroom inside Dark RODA? Mind the ice during your ginga!',
    'Chandelier icicles and roaring hearth—watch for Holly’s spinning heel!',
    'Cold air, sharp Angola kicks. Step onto the frosted stone!',
  ],
  14: [
    'Emerald marble and sacred drums—this is Mestre Ankhara’s temple!',
    'The Capoeira Roda Mestre’s sanctum! Keep your eyes level!',
    'Anubis statues watching our roda? Let’s give them a show!',
  ],
  15: [
    'Berimbaus on the wall and a Toledo sunset—now THIS is a real roda floor!',
    'Hardwood floor and Rockets banners! Watch out for Keisha’s split-kick!',
    'Warm sunset over Toledo, Ohio—time to trade 3-hit kicking combos!',
  ],
};

const STAGE_COMMENTS_KEISHA: Record<number, string> = {
  1: 'From Toledo straight into Dark RODA—let’s set the stage with kicking combos!',
  2: 'Let those spooky portraits watch my ginga—they’ve never seen Toledo rhythm!',
  3: 'Dusty books? I’m writing a new chapter with my handstand split-kick!',
  4: 'Sparks on the floor? One clean evade and I’m back in the pocket!',
  5: 'Cold armor can’t keep up with Capoeira Angola footwork!',
  6: 'No chains hold Toledo pride. Step into my kicking combo!',
  7: 'Hear that organ? Sounds like a berimbau call to me—let’s dance!',
  8: 'No timer needed—my 3-hit combos keep their own tempo!',
  9: 'Thorns on the stone? Watch my aú float right past them!',
  10: 'Blue flames won’t cool down this Toledo heat!',
  11: 'Almost at the Roda Mestre’s hall—time to turn up the ginga!',
  12: 'The top of Dark RODA! Let’s show the castle how Toledo finishes a roda!',
  13: 'Icy ballroom? Good thing my gold sneakers grip any floor!',
  14: 'Mestre Ankhara’s temple! Honor to the Capoeira Roda Mestre—now let’s clash!',
  15: 'Welcome to my living room in Toledo, Ohio! Berimbaus are tuned—watch my split-kick!',
};

const STAGE_COMMENTS_HOLLY: Record<number, string> = {
  1: 'Cold castle air in the foyer—perfect weather for Angola spinning heels.',
  2: 'Let the portraits watch. They won’t blink fast enough to see the pivot.',
  3: 'Quiet halls and dusty books... my ginga is planted and ready.',
  4: 'Sparks on the floor? I’ll evade the arc and spin right back in.',
  5: 'Cold iron matches my winter breath. Step into the roda.',
  6: 'No chains hold a winter Angola Capoeirista. Let’s trade kicks.',
  7: 'Let the organ roar—my footwork keeps its own tempo.',
  8: 'No timer needed. Three crisp combos end this fast.',
  9: 'Frost bites sharper than any briar in this vault.',
  10: 'Blue flames and icy air—feels almost like home.',
  11: 'Chilly crypt. Good thing I brought fur-trimmed boots.',
  12: 'The throne hall at last. Time to shatter Dark RODA!',
  13: 'Welcome to my Frosted Ballroom. Mind the ice—and my Crimson Heel.',
  14: 'Warm candlelight and emerald marble... let’s test the Capoeira Roda Mestre.',
  15: 'Hardwood floor and Toledo sunset—Keisha, let’s see your Angola rhythm!',
};

const STAGE_COMMENTS_ANKHARA: Record<number, string> = {
  1: 'Step into the circle! The Capoeira Roda Mestre opens the game!',
  2: 'Every painted eye in this hall will witness true Capoeira Angola.',
  3: 'Ancient tomes? My temple holds roda traditions far older than this castle.',
  4: 'Crude lightning coils—I’ll invert right over them!',
  5: 'Hollow armor cannot match a Roda Mestre’s inverted heel.',
  6: 'No iron cage holds the Capoeira Roda Mestre.',
  7: 'Let the pipes wail—my spinning kicks keep the berimbau rhythm.',
  8: 'Time means nothing inside the sacred roda.',
  9: 'Thorns bow before the flow of Capoeira Angola.',
  10: 'Spectral flames flicker before the teal glow of my temple.',
  11: 'Crypts and bones? Show me your malícia and footwork!',
  12: 'The throne hall at last. Answer the Capoeira Roda Mestre!',
  13: 'A frozen ballroom? My spinning kicks will melt this frost!',
  14: 'Welcome to my Egyptian Temple Hall—the sanctum of the Capoeira Roda Mestre!',
  15: 'Berimbaus on the wall in Toledo? Well done, Keisha—now test your Mestre!',
};

export function getStageComment(fighterId: number, stageId: number): string {
  if (fighterId === SNOWMAN_FIGHTER_ID) {
    return 'Brrr-ahaha! One frosty boot sends you sliding across the ice!';
  }
  if (isKeisha(fighterId) && STAGE_COMMENTS_KEISHA[stageId]) {
    return STAGE_COMMENTS_KEISHA[stageId];
  }
  if (isAnkhara(fighterId) && STAGE_COMMENTS_ANKHARA[stageId]) {
    return STAGE_COMMENTS_ANKHARA[stageId];
  }
  if (isWinterTwin(fighterId) && STAGE_COMMENTS_HOLLY[stageId]) {
    if (fighterId === IVORY_FIGHTER_ID && stageId === HOLLY_STAGE_ID) {
      return 'Welcome to our Frosted Ballroom. Mind the ice—and my Chute Giratório!';
    }
    return STAGE_COMMENTS_HOLLY[stageId];
  }
  const pool = STAGE_COMMENTS_SERIOUS[stageId] ?? STAGE_COMMENTS_SERIOUS[1];
  return pool[(fighterId - 1) % pool.length];
}

// ============================================================================
// SPRITE-GUIDED STORY DIALOGUE (Pre-Fight, Mid-Fight, and Post-Fight)
// ============================================================================

export type StoryDialogueTrigger = 'hit_landed' | 'hit_taken' | 'evade';

export function getCastleStoryIntroLines(
  p1: FighterDef,
  p2: FighterDef,
  stageId: number,
  fightIndex: number
): { p1Line: string; p2Line: string } {
  if (fightIndex === 0) {
    return {
      p1Line: isKeisha(p1.id)
        ? `Dark RODA summoned ten Angola Capoeiristas! Toledo sets the stage—ready for my kicking combos, ${p2.name}?`
        : `Summoned into Dark RODA with no blocking allowed! Pure Angola kicks and evades—let’s dance, ${p2.name}!`,
      p2Line: `All ten of us are locked in this roda! Only the sharpest kicking combos reach Mestre Ankhara at the top!`,
    };
  }
  if (fightIndex === 1) {
    return {
      p1Line: `Every hall opens only to clean footwork and 3-hit combos. Step into the circle!`,
      p2Line: `Capoeira Roda Mestre Ankhara waits at the top of Dark RODA—I’m claiming that final match!`,
    };
  }
  if (fightIndex >= TOTAL_FIGHTS - 4) {
    return {
      p1Line: `Almost at the throne hall! Mestre Ankhara’s final roda is right ahead—stand aside, ${p2.name}!`,
      p2Line: `We’ve both danced through Dark RODA on pure Angola kicks—only one of us faces the Mestre next!`,
    };
  }
  return {
    p1Line: getStageComment(p1.id, stageId),
    p2Line: getStageComment(p2.id, stageId),
  };
}

const CASTLE_STORY_MIDFIGHT_LINES: Record<StoryDialogueTrigger, string[]> = {
  hit_landed: [
    'Pure Angola rhythm—feel that 3-hit combo!',
    'One step closer to breaking Dark RODA!',
    'Malícia and clean kicks win the roda!',
    'Feel that?! I’m reaching the Roda Mestre!',
  ],
  hit_taken: [
    'Oof—sharp Angola heel!',
    'I’m not falling in this roda!',
    'Nice rhythm—now watch my counter-combo!',
    'My turn—don’t blink!',
  ],
  evade: [
    'Clean evade! Too slow for my ginga!',
    'Slipped right past that kick!',
    'Pure Angola footwork—missed me!',
  ],
};

const KEISHA_MIDFIGHT_LINES: Record<StoryDialogueTrigger, string[]> = {
  hit_landed: [
    'Toledo rhythm—eat that kicking combo!',
    'Setting the stage one kick at a time!',
    'That’s how we play Capoeira Angola in Ohio!',
  ],
  hit_taken: [
    'Whoa—good kick! Watch my comeback!',
    'Not bad—now feel Toledo’s split-kick!',
  ],
  evade: [
    'Smooth roll! Can’t touch this ginga!',
    'Evaded clean—my turn!',
  ],
};

export function getStoryMidFightLine(
  speakerId: number,
  _opponentId: number,
  trigger: StoryDialogueTrigger,
  seed: number
): string {
  const pool = isKeisha(speakerId) ? KEISHA_MIDFIGHT_LINES[trigger] : CASTLE_STORY_MIDFIGHT_LINES[trigger];
  return pool[Math.abs(seed) % pool.length];
}

const CASTLE_STORY_VICTORY_LINES: string[] = [
  'Roda cleared—one hall closer to Mestre Ankhara at the top!',
  'No blocking needed—pure Angola kicks and evades!',
  'The door unseals! I’m climbing straight to break Dark RODA!',
];

const CASTLE_STORY_DEFEAT_LINES: string[] = [
  'Ugh... go on ahead and answer Mestre Ankhara’s roda...',
  'Clean kicking combos... don’t lose your rhythm at the top...',
  'Catch your breath—the next hall hits even harder...',
];

export function getStoryPostMatchLines(
  p1Id: number,
  p2Id: number,
  p1Won: boolean,
  seed: number
): { winnerLine: string; loserLine: string } {
  const winnerId = p1Won ? p1Id : p2Id;
  const idx = Math.abs(seed);
  return {
    winnerLine: isKeisha(winnerId)
      ? 'Toledo takes the roda! Who’s next for my kicking combos?'
      : CASTLE_STORY_VICTORY_LINES[idx % CASTLE_STORY_VICTORY_LINES.length],
    loserLine: CASTLE_STORY_DEFEAT_LINES[idx % CASTLE_STORY_DEFEAT_LINES.length],
  };
}
