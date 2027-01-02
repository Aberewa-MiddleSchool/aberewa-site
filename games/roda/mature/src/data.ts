import { FighterDef, KickComboStyleDef, SeriesMode, StageDef } from './types';

export const TOTAL_FIGHTS = 27;
export const KICK_HIT_COUNT = 3;
export const KICK_HIT_DAMAGE = 5; // 5% per hit within a 3-hit Power Move kick
export const KICK_DAMAGE = KICK_HIT_DAMAGE * KICK_HIT_COUNT; // 15% total max health damage when all 3 hits land
export const HAZARD_DAMAGE = 10;

export const PHANTOM_STORY_INTRO =
  'MIDNIGHT. Twenty-three women are trapped in a living castle. Break its seals through ginga, malícia and the final roda.';

export const KICK_COMBO_STYLES: KickComboStyleDef[] = [
  {
    index: 0,
    code: 'B',
    keyHint: 'K / Z',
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
    keyHint: 'L / X',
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
    keyHint: 'U / C',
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
    keyHint: 'O / E',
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
export const FROST_FIGHTER_ID = 4;
export const TEAL_FIGHTER_ID = 5;
export const RUBY_FIGHTER_ID = 6;
export const AMBER_FIGHTER_ID = 8;
export const HOLLY_FIGHTER_ID = 9;
export const KEISHA_FIGHTER_ID = 10;
export const HEATHER_FIGHTER_ID = 11;
export const PRISMA_FIGHTER_ID = 12;
export const IVORY_FIGHTER_ID = 13;
export const ANKHARA_FIGHTER_ID = 14;
export const ZELIA_FIGHTER_ID = 16;
export const VELVET_FIGHTER_ID = 17;
export const CORA_FIGHTER_ID = 18;
export const MORRIGAN_FIGHTER_ID = 19;
export const AURELIA_FIGHTER_ID = 20;
export const LYLITH_FIGHTER_ID = 21;
export const VESPERA_FIGHTER_ID = 22;
export const CAMI_FIGHTER_ID = 23;
export const SYLVIE_FIGHTER_ID = 24;
export const BELLE_FIGHTER_ID = 25;
export const ZARA_FIGHTER_ID = 26;
export const SANAA_FIGHTER_ID = 27;

export const HOLLY_STAGE_ID = 13;
export const ANKHARA_STAGE_ID = 14;
export const KEISHA_STAGE_ID = 15;
export const VELVET_STAGE_ID = 16;
export const CORA_STAGE_ID = 17;
export const MORRIGAN_STAGE_ID = 18;
export const AURELIA_STAGE_ID = 19;
export const LYLITH_STAGE_ID = 20;
export const VESPERA_STAGE_ID = 21;
export const CAMI_STAGE_ID = 22;
export const SYLVIE_STAGE_ID = 23;
export const BELLE_STAGE_ID = 24;
export const ZARA_STAGE_ID = 25;
export const SANAA_STAGE_ID = 26;

export const CUSTOM_MOVE_FOLDER_BY_ID: Record<number, string> = {
  [HEATHER_FIGHTER_ID]: 'heather',
  [PRISMA_FIGHTER_ID]: 'prisma',
  [ZELIA_FIGHTER_ID]: 'zelia',
  [VELVET_FIGHTER_ID]: 'velvet',
  [CORA_FIGHTER_ID]: 'cora',
  [MORRIGAN_FIGHTER_ID]: 'morrigan',
  [AURELIA_FIGHTER_ID]: 'aurelia',
  [LYLITH_FIGHTER_ID]: 'lylith',
  [VESPERA_FIGHTER_ID]: 'vespera',
  [CAMI_FIGHTER_ID]: 'cami',
  [SYLVIE_FIGHTER_ID]: 'sylvie',
  [BELLE_FIGHTER_ID]: 'belle',
  [ZARA_FIGHTER_ID]: 'zara',
  [SANAA_FIGHTER_ID]: 'sanaa',
};

export const FIGHTER_HOME_STAGE_ID: Record<number, number> = {
  [JADE_FIGHTER_ID]: 9, [FROST_FIGHTER_ID]: 4, [TEAL_FIGHTER_ID]: 7,
  [RUBY_FIGHTER_ID]: 6, [AMBER_FIGHTER_ID]: 5, [HEATHER_FIGHTER_ID]: 2,
  [PRISMA_FIGHTER_ID]: 10, [ZELIA_FIGHTER_ID]: 8,
  [KEISHA_FIGHTER_ID]: KEISHA_STAGE_ID,
  [HOLLY_FIGHTER_ID]: HOLLY_STAGE_ID,
  [IVORY_FIGHTER_ID]: HOLLY_STAGE_ID,
  [ANKHARA_FIGHTER_ID]: ANKHARA_STAGE_ID,
  [VELVET_FIGHTER_ID]: VELVET_STAGE_ID,
  [CORA_FIGHTER_ID]: CORA_STAGE_ID,
  [MORRIGAN_FIGHTER_ID]: MORRIGAN_STAGE_ID,
  [AURELIA_FIGHTER_ID]: AURELIA_STAGE_ID,
  [LYLITH_FIGHTER_ID]: LYLITH_STAGE_ID,
  [VESPERA_FIGHTER_ID]: VESPERA_STAGE_ID,
  [CAMI_FIGHTER_ID]: CAMI_STAGE_ID,
  [SYLVIE_FIGHTER_ID]: SYLVIE_STAGE_ID,
  [BELLE_FIGHTER_ID]: BELLE_STAGE_ID,
  [ZARA_FIGHTER_ID]: ZARA_STAGE_ID,
  [SANAA_FIGHTER_ID]: SANAA_STAGE_ID,
};

export function isSteampunkFighter(fighterId: number): boolean {
  return (
    fighterId === CORA_FIGHTER_ID ||
    fighterId === AURELIA_FIGHTER_ID ||
    fighterId === VESPERA_FIGHTER_ID
  );
}

export function isGothicNewFighter(fighterId: number): boolean {
  return (
    fighterId === VELVET_FIGHTER_ID ||
    fighterId === MORRIGAN_FIGHTER_ID ||
    fighterId === LYLITH_FIGHTER_ID ||
    fighterId === CAMI_FIGHTER_ID ||
    fighterId === SYLVIE_FIGHTER_ID ||
    fighterId === BELLE_FIGHTER_ID ||
    fighterId === ZARA_FIGHTER_ID ||
    fighterId === SANAA_FIGHTER_ID
  );
}

export function isWinterTwin(fighterId: number): boolean {
  return fighterId === HOLLY_FIGHTER_ID || fighterId === IVORY_FIGHTER_ID;
}
export function isAnkhara(fighterId: number): boolean {
  return fighterId === ANKHARA_FIGHTER_ID;
}
export function isKeisha(fighterId: number): boolean {
  return fighterId === KEISHA_FIGHTER_ID;
}
export function isHeather(fighterId: number): boolean {
  return fighterId === HEATHER_FIGHTER_ID;
}
export function isPrisma(fighterId: number): boolean {
  return fighterId === PRISMA_FIGHTER_ID;
}
export function isZelia(fighterId: number): boolean {
  return fighterId === ZELIA_FIGHTER_ID;
}
export function isCustomMoveFighter(fighterId: number): boolean {
  return fighterId in CUSTOM_MOVE_FOLDER_BY_ID;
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
export function getCustomMoveFolder(fighterId: number): string {
  return CUSTOM_MOVE_FOLDER_BY_ID[fighterId] ?? 'zelia';
}

export const KEISHA_CELL_SIZE = 384;
export const KEISHA_ORIGIN_X = 0.5;
export const KEISHA_ORIGIN_Y = 368 / 384; // 0.95833 ground origin aligned with packed cells
export const KEISHA_HEIGHT_BOOST = 1.0; // Kept at 1.0 so Keisha matches the 212px roster standard
export const KEISHA_SCALE_FACTOR = 196 / 336; // Matches 212px adult proportions in crouched ginga & split-kick 384x384 sheets
export const KEISHA_WALK_SCALE = 1.0; // Matches Keisha's 206px walk sheet directly to the 212px roster standard
export const KEISHA_COMBO_SCALE = 1.0; // Matches Keisha's 208px standing combo kicks directly to the 212px roster standard
export const KEISHA_DODGE_SCALE = 1.0; // Matches Keisha's dodge sheet to idle/walk scale
export const KEISHA_COMBO_BASE_REACH = 244; // Matches KICK_REACH so combos reliably connect past chest-to-chest pushbox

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
  [FROST_FIGHTER_ID]: { textureKey: 'fighter_04_dodge', assetPath: 'assets/sprites/dodge/fighter_04_dodge.webp' },
  [TEAL_FIGHTER_ID]: { textureKey: 'fighter_05_dodge', assetPath: 'assets/sprites/dodge/fighter_05_dodge.webp' },
  [RUBY_FIGHTER_ID]: { textureKey: 'fighter_06_dodge', assetPath: 'assets/sprites/dodge/fighter_06_dodge.webp' },
  [AMBER_FIGHTER_ID]: { textureKey: 'fighter_08_dodge', assetPath: 'assets/sprites/dodge/fighter_08_dodge.webp' },
  [HOLLY_FIGHTER_ID]: { textureKey: 'holly_dodge', assetPath: 'assets/sprites/dodge/holly_dodge.webp' },
  [IVORY_FIGHTER_ID]: { textureKey: 'ivory_dodge', assetPath: 'assets/sprites/dodge/ivory_dodge.webp' },
  [ANKHARA_FIGHTER_ID]: { textureKey: 'ankhara_dodge', assetPath: 'assets/sprites/dodge/ankhara_dodge.webp' },
  [HEATHER_FIGHTER_ID]: { textureKey: 'heather_dodge', assetPath: 'assets/sprites/dodge/heather_dodge.webp' },
  [PRISMA_FIGHTER_ID]: { textureKey: 'prisma_dodge', assetPath: 'assets/sprites/dodge/prisma_dodge.webp' },
  [ZELIA_FIGHTER_ID]: { textureKey: 'zelia_dodge', assetPath: 'assets/sprites/dodge/zelia_dodge.webp' },
  [VELVET_FIGHTER_ID]: { textureKey: 'velvet_dodge', assetPath: 'assets/sprites/dodge/velvet_dodge.webp' },
  [CORA_FIGHTER_ID]: { textureKey: 'cora_dodge', assetPath: 'assets/sprites/dodge/cora_dodge.webp' },
  [MORRIGAN_FIGHTER_ID]: { textureKey: 'morrigan_dodge', assetPath: 'assets/sprites/dodge/morrigan_dodge.webp' },
  [AURELIA_FIGHTER_ID]: { textureKey: 'aurelia_dodge', assetPath: 'assets/sprites/dodge/aurelia_dodge.webp' },
  [LYLITH_FIGHTER_ID]: { textureKey: 'lylith_dodge', assetPath: 'assets/sprites/dodge/lylith_dodge.webp' },
  [VESPERA_FIGHTER_ID]: { textureKey: 'vespera_dodge', assetPath: 'assets/sprites/dodge/vespera_dodge.webp' },
  [CAMI_FIGHTER_ID]: { textureKey: 'cami_dodge', assetPath: 'assets/sprites/dodge/cami_dodge.webp' },
  [SYLVIE_FIGHTER_ID]: { textureKey: 'sylvie_dodge', assetPath: 'assets/sprites/dodge/sylvie_dodge.webp' },
  [BELLE_FIGHTER_ID]: { textureKey: 'belle_dodge', assetPath: 'assets/sprites/dodge/belle_dodge.webp' },
  [ZARA_FIGHTER_ID]: { textureKey: 'zara_dodge', assetPath: 'assets/sprites/dodge/zara_dodge.webp' },
  [SANAA_FIGHTER_ID]: { textureKey: 'sanaa_dodge', assetPath: 'assets/sprites/dodge/sanaa_dodge.webp' },
};

export const FIGHTER_DODGE_ATLAS_LIST: DodgeAtlasConfig[] = Object.values(FIGHTER_DODGE_ATLASES);

export function getDodgeAtlasConfig(fighterId: number): DodgeAtlasConfig | null {
  return FIGHTER_DODGE_ATLASES[fighterId] ?? null;
}

export const COMBO_CELL_SIZE = 256;
export const COMBO_ORIGIN_X = 0.5;
export const COMBO_ORIGIN_Y = 248 / 256; // 0.96875 ground origin aligned with all fighters

export interface ComboAtlasConfig {
  textureKey: string;
  assetPath: string;
}

// 4x4 Capoeira combo kick atlases (Row 0: Meia-Lua Snap, Row 1: Rasteira Sweep, Row 2: Chibata Whip, Row 3: Martelo Crusher)
export const FIGHTER_COMBO_ATLASES: Record<number, ComboAtlasConfig> = {
  [JADE_FIGHTER_ID]: { textureKey: 'fighter_01_combos', assetPath: 'assets/sprites/combos/fighter_01_combos.webp' },
  [KEISHA_FIGHTER_ID]: { textureKey: 'keisha_combos', assetPath: 'assets/sprites/combos/keisha_combos.webp' },
  [FROST_FIGHTER_ID]: { textureKey: 'fighter_04_combos', assetPath: 'assets/sprites/combos/fighter_04_combos.webp' },
  [TEAL_FIGHTER_ID]: { textureKey: 'fighter_05_combos', assetPath: 'assets/sprites/combos/fighter_05_combos.webp' },
  [RUBY_FIGHTER_ID]: { textureKey: 'fighter_06_combos', assetPath: 'assets/sprites/combos/fighter_06_combos.webp' },
  [AMBER_FIGHTER_ID]: { textureKey: 'fighter_08_combos', assetPath: 'assets/sprites/combos/fighter_08_combos.webp' },
  [HOLLY_FIGHTER_ID]: { textureKey: 'holly_combos', assetPath: 'assets/sprites/combos/holly_combos.webp' },
  [IVORY_FIGHTER_ID]: { textureKey: 'ivory_combos', assetPath: 'assets/sprites/combos/ivory_combos.webp' },
  [ANKHARA_FIGHTER_ID]: { textureKey: 'ankhara_combos', assetPath: 'assets/sprites/combos/ankhara_combos.webp' },
  [HEATHER_FIGHTER_ID]: { textureKey: 'heather_combos', assetPath: 'assets/sprites/combos/heather_combos.webp' },
  [PRISMA_FIGHTER_ID]: { textureKey: 'prisma_combos', assetPath: 'assets/sprites/combos/prisma_combos.webp' },
  [ZELIA_FIGHTER_ID]: { textureKey: 'zelia_combos', assetPath: 'assets/sprites/combos/zelia_combos.webp' },
  [VELVET_FIGHTER_ID]: { textureKey: 'velvet_combos', assetPath: 'assets/sprites/combos/velvet_combos.webp' },
  [CORA_FIGHTER_ID]: { textureKey: 'cora_combos', assetPath: 'assets/sprites/combos/cora_combos.webp' },
  [MORRIGAN_FIGHTER_ID]: { textureKey: 'morrigan_combos', assetPath: 'assets/sprites/combos/morrigan_combos.webp' },
  [AURELIA_FIGHTER_ID]: { textureKey: 'aurelia_combos', assetPath: 'assets/sprites/combos/aurelia_combos.webp' },
  [LYLITH_FIGHTER_ID]: { textureKey: 'lylith_combos', assetPath: 'assets/sprites/combos/lylith_combos.webp' },
  [VESPERA_FIGHTER_ID]: { textureKey: 'vespera_combos', assetPath: 'assets/sprites/combos/vespera_combos.webp' },
  [CAMI_FIGHTER_ID]: { textureKey: 'cami_combos', assetPath: 'assets/sprites/combos/cami_combos.webp' },
  [SYLVIE_FIGHTER_ID]: { textureKey: 'sylvie_combos', assetPath: 'assets/sprites/combos/sylvie_combos.webp' },
  [BELLE_FIGHTER_ID]: { textureKey: 'belle_combos', assetPath: 'assets/sprites/combos/belle_combos.webp' },
  [ZARA_FIGHTER_ID]: { textureKey: 'zara_combos', assetPath: 'assets/sprites/combos/zara_combos.webp' },
  [SANAA_FIGHTER_ID]: { textureKey: 'sanaa_combos', assetPath: 'assets/sprites/combos/sanaa_combos.webp' },
};

export const FIGHTER_COMBO_ATLAS_LIST: ComboAtlasConfig[] = Object.values(FIGHTER_COMBO_ATLASES);

export function getComboAtlasConfig(fighterId: number): ComboAtlasConfig | null {
  return FIGHTER_COMBO_ATLASES[fighterId] ?? null;
}

export const WALK_CELL_SIZE = 256;
export const WALK_ORIGIN_X = 0.5;
export const WALK_ORIGIN_Y = 248 / 256; // 0.96875 ground origin aligned with all fighters

export interface WalkAtlasConfig {
  fwdKey: string;
  fwdPath: string;
  fwdFrames: number;
  fwdRowOffset: number;
  backKey: string;
  backPath: string;
  backFrames: number;
  backRowOffset: number;
}

// Dedicated grounded forward & backward walk atlases (256x256 uniform cells, foot baseline y=248):
// - Keisha, Heather, Prisma, Zelia & all 11 new fighters: 4x2 sheets (row 0 = walkForward, row 1 = walkBackward)
// - Jade, Frost, Teal, Ruby, Amber: 8-frame forward sheet + dedicated 4-frame backward sheet
export const FIGHTER_WALK_ATLASES: Record<number, WalkAtlasConfig> = {
  [JADE_FIGHTER_ID]: {
    fwdKey: 'fighter_01_walk',
    fwdPath: 'assets/sprites/fighter_01_walk.webp',
    fwdFrames: 8,
    fwdRowOffset: 0,
    backKey: 'fighter_01_walk_back',
    backPath: 'assets/sprites/walk/fighter_01_walk_back.webp',
    backFrames: 4,
    backRowOffset: 0,
  },
  [KEISHA_FIGHTER_ID]: {
    fwdKey: 'keisha_walk',
    fwdPath: 'assets/sprites/walk/keisha_walk.webp',
    fwdFrames: 4,
    fwdRowOffset: 0,
    backKey: 'keisha_walk',
    backPath: 'assets/sprites/walk/keisha_walk.webp',
    backFrames: 4,
    backRowOffset: 4,
  },
  [FROST_FIGHTER_ID]: {
    fwdKey: 'fighter_04_walk',
    fwdPath: 'assets/sprites/fighter_04_walk.webp',
    fwdFrames: 8,
    fwdRowOffset: 0,
    backKey: 'fighter_04_walk_back',
    backPath: 'assets/sprites/walk/fighter_04_walk_back.webp',
    backFrames: 4,
    backRowOffset: 0,
  },
  [TEAL_FIGHTER_ID]: {
    fwdKey: 'fighter_05_walk',
    fwdPath: 'assets/sprites/fighter_05_walk.webp',
    fwdFrames: 8,
    fwdRowOffset: 0,
    backKey: 'fighter_05_walk_back',
    backPath: 'assets/sprites/walk/fighter_05_walk_back.webp',
    backFrames: 4,
    backRowOffset: 0,
  },
  [RUBY_FIGHTER_ID]: {
    fwdKey: 'fighter_06_walk',
    fwdPath: 'assets/sprites/fighter_06_walk.webp',
    fwdFrames: 8,
    fwdRowOffset: 0,
    backKey: 'fighter_06_walk_back',
    backPath: 'assets/sprites/walk/fighter_06_walk_back.webp',
    backFrames: 4,
    backRowOffset: 0,
  },
  [AMBER_FIGHTER_ID]: {
    fwdKey: 'fighter_08_walk',
    fwdPath: 'assets/sprites/fighter_08_walk.webp',
    fwdFrames: 8,
    fwdRowOffset: 0,
    backKey: 'fighter_08_walk_back',
    backPath: 'assets/sprites/walk/fighter_08_walk_back.webp',
    backFrames: 4,
    backRowOffset: 0,
  },
  [HEATHER_FIGHTER_ID]: {
    fwdKey: 'heather_walk',
    fwdPath: 'assets/sprites/walk/heather_walk.webp',
    fwdFrames: 4,
    fwdRowOffset: 0,
    backKey: 'heather_walk',
    backPath: 'assets/sprites/walk/heather_walk.webp',
    backFrames: 4,
    backRowOffset: 4,
  },
  [PRISMA_FIGHTER_ID]: {
    fwdKey: 'prisma_walk',
    fwdPath: 'assets/sprites/walk/prisma_walk.webp',
    fwdFrames: 4,
    fwdRowOffset: 0,
    backKey: 'prisma_walk',
    backPath: 'assets/sprites/walk/prisma_walk.webp',
    backFrames: 4,
    backRowOffset: 4,
  },
  [ZELIA_FIGHTER_ID]: {
    fwdKey: 'zelia_walk',
    fwdPath: 'assets/sprites/walk/zelia_walk.webp',
    fwdFrames: 4,
    fwdRowOffset: 0,
    backKey: 'zelia_walk',
    backPath: 'assets/sprites/walk/zelia_walk.webp',
    backFrames: 4,
    backRowOffset: 4,
  },
  ...Object.fromEntries(
    (
      [
        [VELVET_FIGHTER_ID, 'velvet'],
        [CORA_FIGHTER_ID, 'cora'],
        [MORRIGAN_FIGHTER_ID, 'morrigan'],
        [AURELIA_FIGHTER_ID, 'aurelia'],
        [LYLITH_FIGHTER_ID, 'lylith'],
        [VESPERA_FIGHTER_ID, 'vespera'],
        [CAMI_FIGHTER_ID, 'cami'],
        [SYLVIE_FIGHTER_ID, 'sylvie'],
        [BELLE_FIGHTER_ID, 'belle'],
        [ZARA_FIGHTER_ID, 'zara'],
        [SANAA_FIGHTER_ID, 'sanaa'],
      ] as const
    ).map(([id, slug]) => [
      id,
      {
        fwdKey: `${slug}_walk`,
        fwdPath: `assets/sprites/walk/${slug}_walk.webp`,
        fwdFrames: 4,
        fwdRowOffset: 0,
        backKey: `${slug}_walk`,
        backPath: `assets/sprites/walk/${slug}_walk.webp`,
        backFrames: 4,
        backRowOffset: 4,
      },
    ])
  ),
};

export const FIGHTER_WALK_ATLAS_LIST: WalkAtlasConfig[] = Object.values(FIGHTER_WALK_ATLASES);

export function getWalkAtlasConfig(fighterId: number): WalkAtlasConfig | null {
  return FIGHTER_WALK_ATLASES[fighterId] ?? null;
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

// Power Moves (A / Space / J) for Jade, Frost, Teal, Keisha Ellis, Heather, Prisma, and Zelia:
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
    reach: 248,
    hitboxTopFrac: 1.04,
    hitboxBottomFrac: 0.34,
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

  // 3. Frost Jacket — Glacial Handspring Kick (14 frames, 256x512)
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

  // 4. Teal Tempest — 360° Advancing Cyclone Hook Kick (14 frames, 256x256)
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

  // 5. Heather (1998 Brasil) — Star-Spangled Aú Split (12 frames, 256x256)
  [HEATHER_FIGHTER_ID]: makeSigKick({
    fighterId: HEATHER_FIGHTER_ID,
    textureKey: 'heather_kick',
    assetPath: 'assets/sprites/heather/heather_kick.webp',
    cellWidth: 256,
    cellHeight: 256,
    originX: COMBO_ORIGIN_X,
    originY: COMBO_ORIGIN_Y,
    arcPeakLogical: 0,
    reach: 250,
    hitboxTopFrac: 1.08,
    hitboxBottomFrac: 0.34,
    fxKind: 'crimson_tornado',
    fxColors: [0xef4444, 0xffffff, 0x3b82f6],
    timeline: [
      { frame: 0, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 120 },
      { frame: 1, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 185 },
      { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 230 },
      { frame: 3, durationMs: 48, strikeIndex: 0, airLift: 0, vx: 280, whoosh: true, fxBurst: true },
      { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0, vx: 295, fxBurst: true },
      { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0, vx: 305, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0, vx: 290, fxBurst: true },
      { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0, vx: 265, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 150 },
      { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 70 },
      { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 20 },
      { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 6. Prisma — Prism Aú Flash (12 frames, 256x256)
  [PRISMA_FIGHTER_ID]: makeSigKick({
    fighterId: PRISMA_FIGHTER_ID,
    textureKey: 'prisma_kick',
    assetPath: 'assets/sprites/prisma/prisma_kick.webp',
    cellWidth: 256,
    cellHeight: 256,
    originX: COMBO_ORIGIN_X,
    originY: COMBO_ORIGIN_Y,
    arcPeakLogical: 10,
    reach: 250,
    hitboxTopFrac: 1.08,
    hitboxBottomFrac: 0.36,
    fxKind: 'frost_glacial',
    fxColors: [0xe879f9, 0x38bdf8, 0xfde047],
    timeline: [
      { frame: 0, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 125 },
      { frame: 1, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 190 },
      { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0.2, vx: 235 },
      { frame: 3, durationMs: 48, strikeIndex: 0, airLift: 0.5, vx: 285, whoosh: true, fxBurst: true },
      { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.6, vx: 295, fxBurst: true },
      { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0.4, vx: 305, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0.3, vx: 290, fxBurst: true },
      { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0.2, vx: 260, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 145 },
      { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 65 },
      { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 20 },
      { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 7. Zelia Brass (Steampunk) — Clockwork Aú Steam-Kick (12 frames, 256x256)
  [ZELIA_FIGHTER_ID]: makeSigKick({
    fighterId: ZELIA_FIGHTER_ID,
    textureKey: 'zelia_kick',
    assetPath: 'assets/sprites/zelia/zelia_kick.webp',
    cellWidth: 256,
    cellHeight: 256,
    originX: COMBO_ORIGIN_X,
    originY: COMBO_ORIGIN_Y,
    arcPeakLogical: 8,
    reach: 250,
    hitboxTopFrac: 1.08,
    hitboxBottomFrac: 0.34,
    fxKind: 'teal_cyclone',
    fxColors: [0xd97706, 0xfbbf24, 0xfef3c7],
    timeline: [
      { frame: 0, durationMs: 26, strikeIndex: -1, airLift: 0, vx: 120 },
      { frame: 1, durationMs: 30, strikeIndex: -1, airLift: 0, vx: 185 },
      { frame: 2, durationMs: 36, strikeIndex: -1, airLift: 0.15, vx: 230 },
      { frame: 3, durationMs: 48, strikeIndex: 0, airLift: 0.35, vx: 285, whoosh: true, fxBurst: true },
      { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.4, vx: 295, fxBurst: true },
      { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 0.25, vx: 305, whoosh: true, fxBurst: true },
      { frame: 6, durationMs: 52, strikeIndex: 1, airLift: 0.2, vx: 295, fxBurst: true },
      { frame: 7, durationMs: 56, strikeIndex: 2, airLift: 0.1, vx: 270, whoosh: true, fxBurst: true },
      { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0, vx: 150 },
      { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 70 },
      { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 25 },
      { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 },
    ],
  }),

  // 8-18. 11 New Playable Fighters (6 Steampunk/Gothic + 4 Street/Manor + Sanaa)
  ...Object.fromEntries(
    (
      [
        [VELVET_FIGHTER_ID, 'velvet', 22, 254, 'crimson_tornado', [0xbe123c, 0xf43f5e, 0xe2e8f0]],
        [CORA_FIGHTER_ID, 'cora', 14, 258, 'toledo_gold', [0xea580c, 0xf59e0b, 0xfef3c7]],
        [MORRIGAN_FIGHTER_ID, 'morrigan', 32, 256, 'frost_glacial', [0x818cf8, 0xc7d2fe, 0x312e81]],
        [AURELIA_FIGHTER_ID, 'aurelia', 36, 254, 'teal_cyclone', [0x06b6d4, 0xfacc15, 0xecfeff]],
        [LYLITH_FIGHTER_ID, 'lylith', 16, 256, 'emerald_crescent', [0x10b981, 0x34d399, 0x064e3b]],
        [VESPERA_FIGHTER_ID, 'vespera', 24, 254, 'crimson_tornado', [0xc084fc, 0xfacc15, 0xf5d0fe]],
        [CAMI_FIGHTER_ID, 'cami', 20, 252, 'emerald_crescent', [0x4d7c0f, 0x84cc16, 0xecfccb]],
        [SYLVIE_FIGHTER_ID, 'sylvie', 28, 252, 'frost_glacial', [0x94a3b8, 0xe2e8f0, 0x38bdf8]],
        [BELLE_FIGHTER_ID, 'belle', 30, 250, 'frost_glacial', [0x38bdf8, 0xffffff, 0xbae6fd]],
        [ZARA_FIGHTER_ID, 'zara', 26, 256, 'toledo_gold', [0xf59e0b, 0xfde047, 0x78350f]],
        [SANAA_FIGHTER_ID, 'sanaa', 34, 256, 'teal_cyclone', [0x22d3ee, 0xa855f7, 0xe2e8f0]],
      ] as const
    ).map(([fighterId, slug, arcPeakLogical, reach, fxKind, fxColors]) => [
      fighterId,
      makeSigKick({
        fighterId,
        textureKey: `${slug}_kick`,
        assetPath: `assets/sprites/${slug}/${slug}_kick.webp`,
        cellWidth: 256,
        cellHeight: 256,
        originX: COMBO_ORIGIN_X,
        originY: COMBO_ORIGIN_Y,
        arcPeakLogical,
        reach,
        hitboxTopFrac: 1.1,
        hitboxBottomFrac: 0.34,
        fxKind,
        fxColors,
        timeline: [
          { frame: 0, durationMs: 25, strikeIndex: -1, airLift: 0, vx: 120 },
          { frame: 1, durationMs: 29, strikeIndex: -1, airLift: 0.12, vx: 190 },
          { frame: 2, durationMs: 34, strikeIndex: -1, airLift: 0.35, vx: 240 },
          { frame: 3, durationMs: 46, strikeIndex: 0, airLift: 0.72, vx: 285, whoosh: true, fxBurst: true },
          { frame: 4, durationMs: 46, strikeIndex: 0, airLift: 0.92, vx: 300, fxBurst: true },
          { frame: 5, durationMs: 50, strikeIndex: 1, airLift: 1.0, vx: 310, whoosh: true, fxBurst: true },
          { frame: 6, durationMs: 50, strikeIndex: 1, airLift: 0.86, vx: 290, fxBurst: true },
          { frame: 7, durationMs: 54, strikeIndex: 2, airLift: 0.56, vx: 260, whoosh: true, fxBurst: true },
          { frame: 8, durationMs: 42, strikeIndex: -1, airLift: 0.22, vx: 140 },
          { frame: 9, durationMs: 36, strikeIndex: -1, airLift: 0, vx: 65 },
          { frame: 10, durationMs: 32, strikeIndex: -1, airLift: 0, vx: 20 },
          { frame: 11, durationMs: 28, strikeIndex: -1, airLift: 0, vx: 0 },
        ],
      }),
    ])
  ),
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
export const HOLLY_SCALE_FACTOR = 212 / 607; // Matches standard 212px roster standing height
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

// All 12 playable fighters are Angola Capoeiristas, with Ankhara as the Capoeira Roda Mestre:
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
  {
    id: HEATHER_FIGHTER_ID,
    key: 'heather_move',
    name: 'HEATHER',
    title: '1998 Brasil Angola Capoeirista',
    accentColor: 0xef4444,
    accentHex: '#f87171',
    bio: '1998 Brasil Angola Capoeirista bringing late-90s roda fire into Dark RODA—vaulting into a 3-hit Star-Spangled Aú split-kick Power Move!',
    kickName: 'STAR-SPANGLED AÚ!',
    kickLunge: 84,
  },
  {
    id: PRISMA_FIGHTER_ID,
    key: 'prisma_move',
    name: 'PRISMA',
    title: 'Iridescent Angola Capoeirista',
    accentColor: 0xe879f9,
    accentHex: '#f0abfc',
    bio: 'Dazzling Angola Capoeirista who refracts every tempo change into a blistering 3-hit Prism Aú Flash Power Move!',
    kickName: 'PRISM AÚ FLASH!',
    kickLunge: 86,
  },
  {
    id: ZELIA_FIGHTER_ID,
    key: 'zelia_move',
    name: 'ZELIA BRASS',
    title: 'Steampunk Angola Capoeirista',
    accentColor: 0xd97706,
    accentHex: '#fbbf24',
    bio: 'Goggle-wearing steampunk Angola Capoeirista whose brass-geared boots ignite a pressurized 3-hit Clockwork Aú Steam-Kick Power Move!',
    kickName: 'CLOCKWORK AÚ STEAM!',
    kickLunge: 85,
  },
  {
    id: VELVET_FIGHTER_ID,
    key: 'velvet_move',
    name: 'VELVET VEX',
    title: 'Victorian Gothic Capoeirista',
    accentColor: 0xbe123c,
    accentHex: '#fb7185',
    bio: 'Crimson-corseted Victorian gothic aristocrat whose inverted Velvet Bat-Wing Aú tears across the parlor floor!',
    kickName: 'VELVET BAT-WING AÚ!',
    kickLunge: 86,
  },
  {
    id: CORA_FIGHTER_ID,
    key: 'cora_move',
    name: 'COGWHEEL CORA',
    title: 'Steampunk Boiler Capoeirista',
    accentColor: 0xea580c,
    accentHex: '#fb923c',
    bio: 'Copper-riveted steampunk engineer who drives pressurized Boilermaker Piston Kicks through every haunted hall!',
    kickName: 'BOILERMAKER PISTON!',
    kickLunge: 88,
  },
  {
    id: MORRIGAN_FIGHTER_ID,
    key: 'morrigan_move',
    name: 'MORRIGAN NOIR',
    title: 'Cathedral Goth Capoeirista',
    accentColor: 0x818cf8,
    accentHex: '#a5b4fc',
    bio: 'Raven-mantled cathedral goth whose soaring Ravenwing Meia-Lua slices through midnight shadows!',
    kickName: 'RAVENWING MEIA-LUA!',
    kickLunge: 84,
  },
  {
    id: AURELIA_FIGHTER_ID,
    key: 'aurelia_move',
    name: 'AURELIA AETHER',
    title: 'Celestial Steampunk Aviator',
    accentColor: 0x06b6d4,
    accentHex: '#22d3ee',
    bio: 'Astrolabe-crowned steampunk aviator who rides the stars in a 360° Aether Compass Spin!',
    kickName: 'AETHER COMPASS SPIN!',
    kickLunge: 85,
  },
  {
    id: LYLITH_FIGHTER_ID,
    key: 'lylith_move',
    name: 'LYLITH THORN',
    title: 'Botanical Goth Capoeirista',
    accentColor: 0x10b981,
    accentHex: '#34d399',
    bio: 'Black-rose gothic sorceress whose serpentine Thorned Rasteira Whip sweeps rivals straight off their feet!',
    kickName: 'THORNED RASTEIRA!',
    kickLunge: 86,
  },
  {
    id: VESPERA_FIGHTER_ID,
    key: 'vespera_move',
    name: 'VESPERA VOLT',
    title: 'Electro-Baroque Capoeirista',
    accentColor: 0xc084fc,
    accentHex: '#e879f9',
    bio: 'Tesla-cuffed gothic-steampunk countess discharging crackling 3-hit Baroque Volt Flash split-kicks!',
    kickName: 'BAROQUE VOLT FLASH!',
    kickLunge: 86,
  },
  {
    id: CAMI_FIGHTER_ID,
    key: 'cami_move',
    name: 'CAMI CAMO',
    title: 'Tactical Angola Capoeirista',
    accentColor: 0x65a30d,
    accentHex: '#a3e635',
    bio: 'Camo-clad street Capoeirista defending the Gargoyle Ochre Parlor with rapid Camo Cyclone Snap combos!',
    kickName: 'CAMO CYCLONE SNAP!',
    kickLunge: 84,
  },
  {
    id: SYLVIE_FIGHTER_ID,
    key: 'sylvie_move',
    name: 'SYLVIE SLATE',
    title: 'Gymnast Angola Capoeirista',
    accentColor: 0x94a3b8,
    accentHex: '#cbd5e1',
    bio: 'Razor-conditioned acrobat who vaults from the Shadow Gymnasium into a blistering Slate Handspring Flash!',
    kickName: 'SLATE HANDSPRING!',
    kickLunge: 86,
  },
  {
    id: BELLE_FIGHTER_ID,
    key: 'belle_move',
    name: 'BELLE AZURE',
    title: 'Porcelain Goth Capoeirista',
    accentColor: 0x38bdf8,
    accentHex: '#7dd3fc',
    bio: 'Blue-and-white ruffled hurricane whose deceivingly fierce Azure Ruffle Tornado sweeps the gallery clean!',
    kickName: 'AZURE RUFFLE TORNADO!',
    kickLunge: 84,
  },
  {
    id: ZARA_FIGHTER_ID,
    key: 'zara_move',
    name: 'ZARA LEOPARD',
    title: 'Feral Angola Capoeirista',
    accentColor: 0xf59e0b,
    accentHex: '#fbbf24',
    bio: 'Leopard-clad predator of the Jungle Trophy Lounge who unleashes explosive Leopard Pounce Aú split-kicks!',
    kickName: 'LEOPARD POUNCE AÚ!',
    kickLunge: 88,
  },
  {
    id: SANAA_FIGHTER_ID,
    key: 'sanaa_move',
    name: 'SANAA',
    title: 'Amethyst Cyan Capoeirista',
    accentColor: 0x22d3ee,
    accentHex: '#67e8f9',
    bio: 'Silver-booted Angola Capoeirista with cyan-and-purple braids whose Amethyst Cyan Spin shatters the haunted atrium!',
    kickName: 'AMETHYST CYAN SPIN!',
    kickLunge: 86,
  },
];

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
    phantomWhisper: 'Ancient tomes foretold twenty-three Angola Capoeiristas bound by Dark RODA.',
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
  {
    id: VELVET_STAGE_ID,
    key: 'stage_16',
    name: 'CRIMSON VELVET PARLOR',
    paletteHex: '#fb7185',
    accentColor: 0xbe123c,
    hazardColor: 0xf43f5e,
    phantomWhisper: 'Candlelight flickers over velvet drapes—Velvet Vex owns this Victorian floor!',
    hazardIntervalMs: 6400,
    wallSeamFrac: 0.76,
  },
  {
    id: CORA_STAGE_ID,
    key: 'stage_17',
    name: 'COPPER BOILER CONSERVATORY',
    paletteHex: '#fb923c',
    accentColor: 0xea580c,
    hazardColor: 0xfbbf24,
    phantomWhisper: 'Steam hisses from copper valves—watch out for Cogwheel Cora’s piston kicks!',
    hazardIntervalMs: 6200,
    wallSeamFrac: 0.76,
  },
  {
    id: MORRIGAN_STAGE_ID,
    key: 'stage_18',
    name: 'RAVEN BELFRY GALLERY',
    paletteHex: '#a5b4fc',
    accentColor: 0x818cf8,
    hazardColor: 0xc7d2fe,
    phantomWhisper: 'Stone ravens perch under the rose window—Morrigan Noir strikes from shadow!',
    hazardIntervalMs: 6200,
    wallSeamFrac: 0.76,
  },
  {
    id: AURELIA_STAGE_ID,
    key: 'stage_19',
    name: 'AETHERIUM ORRERY HALL',
    paletteHex: '#22d3ee',
    accentColor: 0x06b6d4,
    hazardColor: 0xfacc15,
    phantomWhisper: 'Celestial brass rings spin overhead—Aurelia Aether’s compass never misses!',
    hazardIntervalMs: 6100,
    wallSeamFrac: 0.76,
  },
  {
    id: LYLITH_STAGE_ID,
    key: 'stage_20',
    name: 'OBSIDIAN ROSE SOLARIUM',
    paletteHex: '#34d399',
    accentColor: 0x10b981,
    hazardColor: 0x4ade80,
    phantomWhisper: 'Black roses coil around emerald lanterns—mind Lylith Thorn’s low sweep!',
    hazardIntervalMs: 6100,
    wallSeamFrac: 0.76,
  },
  {
    id: VESPERA_STAGE_ID,
    key: 'stage_21',
    name: 'TESLA BAROQUE BALLROOM',
    paletteHex: '#e879f9',
    accentColor: 0xc084fc,
    hazardColor: 0xfacc15,
    phantomWhisper: 'Violet arcs dance between gilded pillars—Vespera Volt commands the storm!',
    hazardIntervalMs: 5900,
    wallSeamFrac: 0.76,
  },
  {
    id: CAMI_STAGE_ID,
    key: 'stage_22',
    name: 'GARGOYLE PARLOR · OCHRE ROOM',
    paletteHex: '#a3e635',
    accentColor: 0x65a30d,
    hazardColor: 0x4ade80,
    phantomWhisper: 'A glowing stone gargoyle watches over the berimbaus and pride flag—step up!',
    hazardIntervalMs: 6400,
    wallSeamFrac: 0.75,
  },
  {
    id: SYLVIE_STAGE_ID,
    key: 'stage_23',
    name: 'SHADOW GYMNASIUM',
    paletteHex: '#cbd5e1',
    accentColor: 0x94a3b8,
    hazardColor: 0x4ade80,
    phantomWhisper: 'Iron rings sway in emerald torchlight—Sylvie Slate’s handsprings never tire!',
    hazardIntervalMs: 6200,
    wallSeamFrac: 0.76,
  },
  {
    id: BELLE_STAGE_ID,
    key: 'stage_24',
    name: 'PORCELAIN GALLERY',
    paletteHex: '#7dd3fc',
    accentColor: 0x38bdf8,
    hazardColor: 0xbae6fd,
    phantomWhisper: 'Chandeliers chime over checkerboard marble—Belle Azure’s tornado spins fast!',
    hazardIntervalMs: 6300,
    wallSeamFrac: 0.76,
  },
  {
    id: ZARA_STAGE_ID,
    key: 'stage_25',
    name: 'JUNGLE TROPHY LOUNGE',
    paletteHex: '#fbbf24',
    accentColor: 0xf59e0b,
    hazardColor: 0xfde047,
    phantomWhisper: 'Stone panthers guard the hearth—Zara Leopard pounces without warning!',
    hazardIntervalMs: 6100,
    wallSeamFrac: 0.76,
  },
  {
    id: SANAA_STAGE_ID,
    key: 'stage_26',
    name: 'AMETHYST CYAN ATRIUM',
    paletteHex: '#67e8f9',
    accentColor: 0x22d3ee,
    hazardColor: 0xa855f7,
    phantomWhisper: 'Cyan crystals blaze beneath amethyst glass—Sanaa’s silver boots rule the floor!',
    hazardIntervalMs: 6000,
    wallSeamFrac: 0.76,
  },
];

export function getTotalFightsForMode(_playerFighterId: number, _gameMode?: string): number {
  return TOTAL_FIGHTS;
}

export function getBestOfForFight(
  fightIndex: number,
  mode: SeriesMode,
): 3 | 5 | 7 | 9 | 31 {
  if (mode === 'bo31') return 31;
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

  const boss = finalChallengerId && finalChallengerId !== playerFighterId
    ? finalChallengerId : playerFighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
  const rivals = FIGHTERS.filter(f=>f.id!==playerFighterId && f.id!==boss)
    .sort((a,b)=>FIGHTER_HOME_STAGE_ID[a.id]-FIGHTER_HOME_STAGE_ID[b.id] || a.id-b.id);
  return rivals[fightIndex % rivals.length];
}

export function getStageForFight(i:number, _player?:number, _opponent?:number):StageDef {
  return i === TOTAL_FIGHTS - 1 ? STAGES.find(s=>s.id===12)! : STAGES[i % STAGES.length];
}

// Confessions are the fighters' own accounts of the secrets in the dossiers.
// Any of the women can carry the story, including after a mid-bout switch.
const CONFESSIONS: Record<number, string> = {
  1: 'It promised me perfect technique. I nearly gave it my shadow.',
  4: 'For a while, I thought that terrible stillness was peace.',
  5: 'I answered the call first. I heard two bows playing in the dark.',
  6: 'I broke that floor on my first escape. Stay low with me.',
  8: 'I tore down a gate. I let something out with us.',
  9: 'A mirror promised me Ivory. I followed it straight into the glass.',
  10: 'The first crack opened under my Rockets pennants in Toledo.',
  11: 'I’ve lived this midnight before. In Brazil it was 1998.',
  12: 'One of my reflections has been whispering orders for the skull.',
  13: 'I promised the glass I’d guard it forever. I lied.',
  14: 'I wanted our roda to outlive us. I made it a prison.',
  16: 'Somebody broke the latch once. I was the one who fixed it.',
  17: 'I knew a passage out. I was afraid to share it.',
  18: 'Those traps run on steam from my boilers.',
  19: 'My name is fading from the book. Say it back to me.',
  20: 'Ankhara found the ritual on my first chart.',
  21: 'One of those roses holds the night I accepted the invitation.',
  22: 'My cuffs feed the current that seals these doors.',
  23: 'I mapped a way out for one. I’ll redraw it for all of us.',
  24: 'It offered to give me back the night my injury cost me.',
  25: 'I know that face. They cast the first mask from mine.',
  26: 'The thing in the walls has been hunting through my memories.',
  27: 'I sang one note and the crystals locked us in.',
};

// Each hall advances the pact, even when the player loses a series.
const HALL_LINES = [
  'The doors just vanished. Who else heard the bow?',
  'The women in those portraits are still breathing.',
  'Someone tore the last verse out of every book.',
  'Blood on the floor. The ice stops just short of it.',
  'Put the blades down. Let’s see what our feet can do.',
  'A rasteira rattles the bars. Give me room.',
  'Listen between the organ notes. There’s a voice down there.',
  'Twenty-three hands on that clock, all pointing to midnight.',
  'The briars draw blood each time we repeat a step.',
  'There’s a place set for each of us. The food turned to ash.',
  'Our names are carved on the bones. They’re still wet.',
  'The throne is empty. Who gave the skull its orders?',
  'Two sets of prints in the ice. One leads into the mirror.',
  'Here’s the pact. The Mestre asked for a roda without end.',
  'That clock is ticking. Toledo still has a tomorrow.',
  'The bats found a gap in the seal behind the velvet.',
  'The pressure drops each time we answer one another.',
  'The ravens are calling our names. Answer while we still can.',
  'A star just moved. The spell can lose its grip.',
  'Those roses have our memories. Don’t give them more blood.',
  'The copper runs to the throne. We can ground the current.',
  'Keep the circle moving. The stone eyes can’t follow us all.',
  'Test the floor with your toes before you commit.',
  'The masks have learned our faces. Change the rhythm.',
  'Something in the walls wants us to run. Slow your ginga.',
  'One shared note will carry through to the throne.',
] as const;

export function getStageComment(fighterId:number, stageId:number): string {
  return HALL_LINES[stageId - 1] ?? FIGHTER_STORIES[fighterId].clue;
}

export function getCastleStoryIntroLines(
  p1:FighterDef, p2:FighterDef, stageId:number, fightIndex:number
): {p1Line:string; p2Line:string} {
  const chapter = getStageComment(p1.id,stageId);
  const answer = fightIndex >= FIGHTERS.length - 2
    ? CONFESSIONS[p2.id] : FIGHTER_STORIES[p2.id].clue;
  if (fightIndex === 0) {
    return { p1Line: CONFESSIONS[p1.id], p2Line:'Twenty-three of us inside. The gate vanished at midnight.' };
  }
  if (stageId === KEISHA_STAGE_ID) {
    const keisha = 'That’s my floor in Toledo. I can hold the doorway open.';
    const visitor = 'Keisha’s clock is ticking. This room can get us home.';
    return {
      p1Line: isKeisha(p1.id) ? keisha : visitor,
      p2Line: isKeisha(p2.id) ? keisha : 'Mark the way back. We’re bringing everybody.',
    };
  }
  if (stageId === ANKHARA_STAGE_ID) {
    return {
      p1Line: isAnkhara(p1.id) ? CONFESSIONS[p1.id] : chapter,
      p2Line: 'We never agreed to this. The Mestre must give up her claim.',
    };
  }
  return { p1Line: chapter, p2Line: answer };
}

export function getFinalBossIntroLines(
  player:FighterDef, opponent:FighterDef
): {playerLine:string; opponentLine:string} {
  if (isAnkhara(player.id)) {
    return {playerLine:'I bound you to my roda. I’m ready to let you choose.',
      opponentLine:'Then listen, Ankhara. This time the answer belongs to us.'};
  }
  return {
    playerLine: isKeisha(player.id)
      ? 'My door is open in Toledo. Let them choose to walk through it.'
      : 'We came back for every woman you bound here. Give us our choice.',
    opponentLine: isAnkhara(opponent.id)
      ? 'One last game. I swear to accept the answer you give me.'
      : 'Then let the circle answer together. No one stays behind.',
  };
}

export type StoryDialogueTrigger = 'hit_landed' | 'hit_taken' | 'evade';
const EXCHANGES: Record<StoryDialogueTrigger, string[]> = {
  hit_landed: ['That shook the seal.', 'Your shoulder gave you away.', 'A little closer.', 'Look at the floor. Another crack.'],
  hit_taken: ['Clever. I watched the wrong foot.', 'Still with you.', 'I felt that one.', 'You changed the rhythm.'],
  evade: ['Saw the weight shift.', 'Down here.', 'Let the kick pass.', 'I left that opening for you.'],
};
export function getStoryMidFightLine(
  speakerId:number, opponentId:number, trigger:StoryDialogueTrigger, seed:number
): string {
  const lines = EXCHANGES[trigger];
  return lines[Math.abs(seed + speakerId + opponentId) % lines.length];
}
const RESPONSES = [
  'The door moved.', 'Stay with me.', 'That was close.', 'Hear the lock turn?',
  'One more step.', 'Your answer broke the seal.', 'I’ll help you up.', 'The walls are giving way.',
];
export function getFighterVictoryLine(fighterId:number):string {
  return FIGHTER_STORIES[fighterId].clue;
}
export function getStoryPostMatchLines(
  p1Id:number, p2Id:number, p1Won:boolean, seed:number
): {winnerLine:string; loserLine:string} {
  const winner = p1Won ? p1Id : p2Id;
  const loser = p1Won ? p2Id : p1Id;
  const replies = ['Go on. I’ll follow.', 'I’m coming with you.', 'I can walk.', 'Give me your hand.'];
  return {
    winnerLine: RESPONSES[Math.abs(seed + winner) % RESPONSES.length],
    loserLine: replies[Math.abs(seed + loser) % replies.length],
  };
}

export function getEndingDialogue(
  hero:FighterDef, finalOpponent:FighterDef, _wins=0, _losses=0
): {title:string; rivalLine:string; heroLine:string; summary:string} {
  return {
    title:'THE CIRCLE WALKS FREE',
    rivalLine: isAnkhara(finalOpponent.id)
      ? 'I had no right to keep you. I’ll ask before I enter your roda.'
      : 'You let us answer freely. Now let us decide whether to return.',
    heroLine: isAnkhara(hero.id) ? 'I’ll wait at the foot of the bow until you invite me.'
      : isKeisha(hero.id) ? 'My door stays open. Come to Toledo when you’re ready.'
      : 'When we meet again, we’ll choose the place and the hour.',
    summary: FIGHTER_STORIES[hero.id].ending + ' All twenty-three women leave through the doorway in Toledo.',
  };
}

export interface EndingComicPanelDef {
  textureKey:string;
  assetPath:string;
  chapterTitle:string;
  caption:string;
  speaker:string;
  speech:string;
  sfxWord:string;
  accentColor:number;
}
export function getEndingComicPanels(hero:FighterDef, rival:FighterDef):EndingComicPanelDef[] {
  const mestre = isAnkhara(hero.id) ? hero : rival;
  return [
    {
      textureKey:'ending_comic_1', assetPath:'assets/comic/ending_panel_1.webp',
      chapterTitle:'I   THE LAST ANSWER',
      caption:'THE MESTRE ACCEPTS THE ANSWER. THE PACT SPLITS ACROSS THE EMERALD SKULL.',
      speaker:mestre.name, speech:'I release my claim. Every woman here may walk away.',
      sfxWord:'KRAAAK!', accentColor:0x22c55e,
    },
    {
      textureKey:'ending_comic_2', assetPath:'assets/comic/ending_panel_2.webp',
      chapterTitle:'II   THE OPEN GATE',
      caption:'THE CLOCK STRIKES ONE. ALL TWENTY-THREE WOMEN CROSS THE THRESHOLD.',
      speaker:hero.name, speech:isKeisha(hero.id)
        ? 'There’s daylight on my living room floor. Follow me!'
        : 'I see the Rockets pennants. Keisha held the way open!',
      sfxWord:'FWOOSH!', accentColor:0xf59e0b,
    },
    {
      textureKey:'ending_comic_3', assetPath:'assets/comic/ending_panel_3.webp',
      chapterTitle:'III   A FREE RODA',
      caption:'AT DAWN IN THE COURTYARD, ANKHARA WAITS AT THE FOOT OF THE BERIMBAU.',
      speaker:isAnkhara(hero.id) ? rival.name : hero.name,
      speech:'Come play, Ankhara. We have questions for you.',
      sfxWord:'GINGA!', accentColor:0x14b8a6,
    },
    {
      textureKey:'ending_comic_4', assetPath:'assets/comic/ending_panel_4.webp',
      chapterTitle:'IV   TOLEDO, OHIO',
      caption:'DAYS LATER, THE WOMEN GATHER IN KEISHA’S LIVING ROOM. THIS TIME EACH ONE CAME BY CHOICE.',
      speaker:'KEISHA ELLIS', speech:'I left the floor clear. Who’s playing first?',
      sfxWord:'THE END!', accentColor:0xfacc15,
    },
  ];
}

export const SKULL_INTRO_LINE =
  "Welcome to Dark RODA! Hands forbidden—ginga, evade, 3-hit combos & Power Moves to break Mestre Ankhara's curse!";

const SKULL_WIN_LINES: Record<number, string> = {
  [JADE_FIGHTER_ID]: 'JADE VIPER WINS! Emerald Crescent Axe slices through the Roda Sombria!',
  [FROST_FIGHTER_ID]: 'FROST JACKET WINS! Glacial Handspring freezes the midnight roda!',
  [TEAL_FIGHTER_ID]: 'TEAL TEMPEST WINS! Riding the berimbau with a 360° Cyclone Hook!',
  [RUBY_FIGHTER_ID]: 'RUBY SWEEP WINS! Low negativa & Crimson Sweep claim the Dark RODA!',
  [AMBER_FIGHTER_ID]: "AMBER BRAWLER WINS! Aú Cartwheel Crush shakes Mestre Ankhara's hall!",
  [HOLLY_FIGHTER_ID]: 'HOLLY WINS! Six-hit Crimson Spin Heel tears through the cursed roda!',
  [KEISHA_FIGHTER_ID]: 'KEISHA ELLIS WINS! Toledo Angola rhythm & Split-Kick shake the spell!',
  [HEATHER_FIGHTER_ID]: 'HEATHER WINS! 1998 Brasil fire & Star-Spangled Aú own the roda!',
  [PRISMA_FIGHTER_ID]: 'PRISMA WINS! Prism Aú Flash blinds the shadows of Dark RODA!',
  [IVORY_FIGHTER_ID]: 'IVORY WINS! Frost Angola Chute Giratório chills the midnight roda!',
  [ANKHARA_FIGHTER_ID]: "MESTRE ANKHARA WINS! The Capoeira Roda Mestre's midnight curse holds strong!",
  [ZELIA_FIGHTER_ID]: 'ZELIA BRASS WINS! Clockwork Aú Steam-Kick rattles the cursed castle!',
  [VELVET_FIGHTER_ID]: 'VELVET VEX WINS! Velvet Bat-Wing Aú tears through the crimson parlor!',
  [CORA_FIGHTER_ID]: 'COGWHEEL CORA WINS! Boilermaker Piston Kick shakes the haunted mansion!',
  [MORRIGAN_FIGHTER_ID]: 'MORRIGAN NOIR WINS! Ravenwing Meia-Lua claims the cursed roda!',
  [AURELIA_FIGHTER_ID]: 'AURELIA AETHER WINS! Aether Compass Spin rules the midnight observatory!',
  [LYLITH_FIGHTER_ID]: 'LYLITH THORN WINS! Thorned Rasteira Whip ensnares the Dark RODA!',
  [VESPERA_FIGHTER_ID]: 'VESPERA VOLT WINS! Baroque Volt Flash lights up the haunted ballroom!',
  [CAMI_FIGHTER_ID]: 'CAMI CAMO WINS! Camo Cyclone Snap rules the gargoyle parlor!',
  [SYLVIE_FIGHTER_ID]: 'SYLVIE SLATE WINS! Slate Handspring Flash dominates the shadow roda!',
  [BELLE_FIGHTER_ID]: 'BELLE AZURE WINS! Azure Ruffle Tornado sweeps the haunted gallery!',
  [ZARA_FIGHTER_ID]: 'ZARA LEOPARD WINS! Leopard Pounce Aú tears through the Dark RODA!',
  [SANAA_FIGHTER_ID]: 'SANAA WINS! Amethyst Cyan Spin shatters the haunted atrium!',
};

export function getSkullWinLine(fighterId: number, fallbackName?: string): string {
  return SKULL_WIN_LINES[fighterId] ?? `${fallbackName ?? 'CAPOEIRISTA'} WINS THE RODA!`;
}


export interface FighterStory {
  age: number; role: string; secret: string; goal: string; clue: string; ending: string;
}

const STORY_DETAILS: Record<number, readonly [number, string, string, string, string, string]> = {
  1: [29, 'Jade reads the living portraits and their shadows.', 'She once accepted the promise of perfect technique.', 'Recover her rhythm and expose the false doors.', 'A true exit casts no second shadow.', 'Jade returns the stolen shadows to their owners.'],
  4: [28, 'Frost follows frozen footprints through the alchemy wing.', 'She mistook the castle’s stillness for peace.', 'Thaw the passages before the circle freezes.', 'The ice preserves the steps of the first failed escape.', 'Frost opens the frozen passages so no one is left behind.'],
  5: [27, 'Teal hears a second pulse beneath the castle’s organ.', 'She heard and answered the summons first.', 'Separate the living rhythm from the skull’s command.', 'The organ repeats a borrowed note after each roda.', 'Teal silences the false note.'],
  6: [30, 'Ruby tests the prison floors for a safe passage.', 'Her first escape attempt weakened the floor.', 'Find a low route through the cellblock.', 'The floor answers grounded movement.', 'Ruby leads the group beneath the collapsing bars.'],
  8: [31, 'Amber guards the wounded at the armory gate.', 'She broke a gate that contained part of the curse.', 'Hold the circle together and repair her mistake.', 'The chain slackens when rivals move in answer.', 'Amber holds the gate while every woman crosses.'],
  9: [27, 'Holly searches the mirrors for her twin, Ivory.', 'She trusted a reflection that promised to reveal her sister.', 'Bring Ivory through the gate alive.', 'A false reflection moves before its owner.', 'Holly follows Ivory’s real voice into morning.'],
  10: [26, 'Keisha Ellis, an Angola student and former cheerleader from Toledo, Ohio, recognizes the rhythm connecting the halls.', 'The first crack in the pact appeared in her empty, Rockets-filled living room.', 'Bring all twenty-three women through the one room the castle cannot claim.', 'The Toledo room keeps real time and can anchor the exit.', 'Keisha opens her living room for a freely chosen roda.'],
  11: [25, 'Heather was summoned from a roda in Brazil in 1998.', 'She has lived the same midnight more than once.', 'Recover the missing response in the old song.', 'The forgotten verse names the pact’s release.', 'Heather carries the recovered verse into her own new day.'],
  12: [28, 'Prisma reveals false doors in the stained-glass library.', 'One reflection has been speaking for the skull.', 'Expose her double and reveal the true route.', 'The genuine exit holds one clear beam.', 'Prisma lights the path toward Toledo.'],
  13: [27, 'Ivory sends her voice through the ballroom mirrors to guide Holly.', 'She pretended she would guard the glass forever.', 'Free her sister and the others.', 'Glass cannot hold a voice answered by another woman.', 'Ivory answers Holly and steps through the final mirror.'],
  14: [38, 'Mestre Ankhara made a pact to preserve a roda beyond time. It became captivity.', 'The pact requires her willing authority, and most of the women resent her methods.', 'Accept an answer she cannot command and surrender control.', 'The binding fails when the Mestre freely accepts the circle’s answer.', 'Ankhara releases her claim and joins the circle as an equal.'],
  16: [32, 'Zelia Brass built the latch that measures the impossible midnight.', 'She repaired it after an earlier prisoner tried to stop it.', 'Make her mechanism count toward freedom.', 'A completed roda supplies the missing tooth’s beat.', 'Zelia lets the clock pass midnight and leaves the key behind.'],
  17: [29, 'Velvet follows the bats through hidden passages.', 'She once concealed an escape route to protect herself.', 'Earn the women’s trust by sharing her route.', 'Bats fall silent near an opening seal.', 'Velvet waits until the final woman leaves the passage.'],
  18: [34, 'Cora knows the boilers powering the castle’s movement.', 'Her engines also power the traps.', 'Stop the traps while keeping the exit working.', 'Each answered roda drops the binding gear’s pressure.', 'Cora spends the final pressure on opening the gate.'],
  19: [33, 'Morrigan hears the ravens repeat names erased from the records.', 'The pact has begun erasing her name too.', 'Keep every woman’s identity intact.', 'Saying a lost name in the circle restores its voice.', 'Morrigan calls every name at the gate and hears every answer.'],
  20: [35, 'Aurelia charts stars fixed since the pact began.', 'Her first chart guided Ankhara to the binding ritual.', 'Find a route beyond the fixed sky.', 'The stars move when a woman freely changes the expected answer.', 'Aurelia charts the castle’s first real sunrise.'],
  21: [30, 'Lylith tends roses rooted in stolen memories.', 'One rose holds her memory of accepting the invitation.', 'Restore the memories without feeding the thorns blood.', 'A rose releases its memory when its owner speaks freely.', 'Lylith plants the freed roses outside the gate.'],
  22: [31, 'Vespera traces the current between the ballroom and the skull’s seal.', 'Her cuffs conduct the current sealing the doors.', 'Ground the binding without harming the women.', 'The current weakens when the circle answers together.', 'Vespera grounds the final arc through an empty copper line.'],
  23: [28, 'Cami maps the gargoyles’ patrols between the wings.', 'She marked a private route out on the first night.', 'Turn her solitary route into an exit for everyone.', 'The gargoyles lose track of a moving circle.', 'Cami burns her private map after guiding everyone home.'],
  24: [26, 'Sylvie tests landings where the floor disappears.', 'The skull promised to restore a performance lost to injury.', 'Trust her present body and find safe ground.', 'The floor returns beneath a controlled landing.', 'Sylvie lands on real ground and chooses her own future.'],
  25: [29, 'Belle identifies masks holding pieces of the captives’ faces.', 'The oldest mask was made from her likeness.', 'Return each woman’s face before it is replaced.', 'A mask cracks when its owner rejects the assigned role.', 'Belle leaves her porcelain double on the floor.'],
  26: [28, 'Zara tracks a hunter moving inside the trophy-room walls.', 'It has been following her memories.', 'Lead it away from the women approaching the gate.', 'The hunter follows panic and loses a measured ginga.', 'Zara leads the hunt into an empty wing and returns calmly.'],
  27: [24, 'Sanaa hears the crystals amplifying the skull’s voice.', 'Her first answer completed their binding resonance.', 'Break the false harmony and return the women’s voices.', 'One clear, shared note cracks the atrium’s resonance.', 'Sanaa gives a clear note and the women answer around her.'],
};

export const FIGHTER_STORIES: Record<number, FighterStory> = Object.fromEntries(FIGHTERS.map(f => {
  const [age, role, secret, goal, clue, ending] = STORY_DETAILS[f.id];
  return [f.id, { age, role, secret, goal, clue, ending }];
}));

const COMBO_WORDS: Record<number, readonly [string,string,string,string]> = {
  1:['Emerald Question','Viper Thread','Jade Double Answer','Shadow Axe Return'],
  4:['Glacial Step','Ice Vein Sweep','Frost False Entry','Cobalt Breaker'],
  5:['Tide Question','Undertow Circle','Teal Crosswind','Cyclone Answer'],
  6:['Ruby Short Game','Red Earth Thread','Cellblock Turn','Ruby Heel Return'],
  8:['Amber Gatekeeper','Low Brass Thread','Armory Feint','Cartwheel Answer'],
  9:['Holly Glass Step','Winter Thread','Mirror Side Game','Sixth Bell Return'],
  10:['Toledo Call','Rockets Floor Game','Living Room Feint','Ellis Split Return'],
  11:['Ninety-Eight Call','Brasil Low Thread','Missing Verse','Star-Spangled Reply'],
  12:['Prism Question','Spectrum Sweep','False Reflection','White Light Return'],
  13:['Ivory Echo','Frosted Floor Thread','Twin Mirror Game','Giratorio Answer'],
  14:['Mestre Question','Temple Root Sweep','Midnight Authority','Unbound Circle'],
  16:['Brass Escapement','Clockwork Thread','Missing Tooth Feint','Steam Heel Reply'],
  17:['Velvet Question','Batwing Low Game','Hidden Passage','Night Wing Return'],
  18:['Piston Entry','Boiler Floor Thread','Pressure Release','Cogwheel Breaker'],
  19:['Raven Call','Belfry Low Thread','Nameless Shadow','Noir Wing Answer'],
  20:['Aether Question','Orbit Floor Game','False Constellation','Compass Reply'],
  21:['Black Rose Entry','Thorn Root Sweep','Memory Vine Feint','Lylith Return'],
  22:['Volt Question','Copper Ground Game','Blue Arc Feint','Baroque Discharge'],
  23:['Camo Entry','Gargoyle Low Thread','Hidden Route','Ochre Heel Return'],
  24:['Slate First Step','Shadow Floor Thread','False Landing','Gymnasium Reply'],
  25:['Azure Question','Porcelain Sweep','Mask Exchange','Ruffle Heel Return'],
  26:['Leopard Stalk','Trophy Floor Game','Hunter Feint','Pounce Return'],
  27:['Cyan Clear Note','Amethyst Thread','Crystal False Answer','Sanaa Resonance'],
};

export function getFighterComboStyle(fighterId: number, buttonIndex: number, step = 0): KickComboStyleDef & { rowByStep: readonly [number, number, number] } {
  const n = Math.max(0, FIGHTERS.findIndex(f => f.id === fighterId));
  const fighter = FIGHTERS[n];
  const b = Math.max(0, Math.min(3, Math.floor(buttonIndex)));
  const rowByStep = [(n+b)%4,(Math.floor(n/4)+b+1)%4,(Math.floor(n/8)+b+2)%4] as const;
  const base = KICK_COMBO_STYLES[rowByStep[Math.max(0,Math.min(2,Math.floor(step)))]];
  const speed = 0.91 + (n%7)*0.027 + b*0.009;
  const force = 0.96 + (n%5)*0.012;
  const stepDurations = rowByStep.map((r,i)=>Number((KICK_COMBO_STYLES[r].stepDurations[i]*speed).toFixed(3))) as [number,number,number];
  const stepDamages = rowByStep.map((r,i)=>Number((KICK_COMBO_STYLES[r].stepDamages[i]*force).toFixed(1))) as [number,number,number];
  return {...base,index:b,code:KICK_COMBO_STYLES[b].code,keyHint:KICK_COMBO_STYLES[b].code,
    name:COMBO_WORDS[fighter.id][b],color:fighter.accentColor,hex:fighter.accentHex,stepDurations,stepDamages,rowByStep};
}
