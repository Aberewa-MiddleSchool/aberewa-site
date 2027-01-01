export type Difficulty = 'easy' | 'normal';
export type SeriesMode = 'auto' | 'bo3' | 'bo5' | 'bo7' | 'bo9';
export type GameMode = 'arcade' | 'endless_snowmen';

export interface FighterDef {
  id: number;
  key: string;
  name: string;
  title: string;
  accentColor: number;
  accentHex: string;
  bio: string;
  kickName: string;
  kickLunge: number;
}

export interface StageDef {
  id: number; // 1..15
  key: string; // 'stage_01'..'stage_15'
  name: string;
  paletteHex: string;
  accentColor: number;
  hazardColor: number;
  phantomWhisper: string;
  hazardIntervalMs: number;
  /** Normalized Y (0=top, 1=bottom) in the 2048x1024 stage texture where the wall/stairs/baseboard meets the full-width fighting floor. */
  wallSeamFrac: number;
}

export interface KickComboStyleDef {
  index: number; // 0..3 for B, X, Y, RB
  code: 'B' | 'X' | 'Y' | 'RB';
  keyHint: string;
  name: string;
  color: number;
  hex: string;
  stepDurations: readonly [number, number, number];
  stepDamages: readonly [number, number, number];
  lungeMult: number;
  reachBonus: number;
  liftPx: number;
  lowSweep?: boolean;
  heavyFinisher?: boolean;
}

export interface BlockStyleDef {
  index: number;
  code: 'B' | 'X' | 'Y' | 'LB' | 'RB';
  keyHint: string;
  name: string;
  color: number;
  hex: string;
}

export interface RunProgress {
  playerFighterId: number;
  gameMode?: GameMode; // 'arcade' (27-fight castle) or 'endless_snowmen'
  difficulty: Difficulty;
  seriesMode: SeriesMode;
  fightIndex: number; // 0..26 in castle, 0..∞ in endless snowmen
  wins: number;
  losses: number;
  totalKicksLanded: number;
  totalBlocks: number;
  finalChallengerId?: number;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    fightNumber: number;
    totalFights: number;
    gameMode?: GameMode;
    wins: number;
    losses: number;
    difficulty: Difficulty;
    player: {
      name: string;
      hp: number;
      x: number;
      y: number;
      state: string;
      grounded: boolean;
      activeCombo?: string | null;
      evading?: boolean;
    } | null;
    enemy: {
      name: string;
      hp: number;
      x: number;
      y: number;
      state: string;
    } | null;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startQuickMatch?: (fighterId?: number, difficulty?: Difficulty) => void;
  startEndlessSnowmen?: (fighterId?: number, difficulty?: Difficulty) => void;
  jumpToStage?: (stageId: number, fighterId?: number) => void;
  jumpToFinalBoss?: (fighterId?: number) => void;
  jumpToEnding?: (fighterId?: number, finalChallengerId?: number, wins?: number, losses?: number) => void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
