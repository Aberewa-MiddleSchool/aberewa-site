import Phaser from 'phaser';
import voiceManifest from '../../assets/voices/manifest.json';
import { audio, BgmTrackKey, SfxKey } from '../audio';
import { applyHiDpiCamera, getLogicalSize, getLogicalSizeFromResize } from '../display';
import {
  AMBER_CARTWHEEL_ANCHOR_X,
  AMBER_CARTWHEEL_CELL_H,
  AMBER_CARTWHEEL_CELL_W,
  AMBER_CARTWHEEL_END_OFFSET,
  AMBER_CARTWHEEL_FLOOR_Y,
  AMBER_CARTWHEEL_STAND_H,
  AMBER_CARTWHEEL_TIMELINE,
  AMBER_CARTWHEEL_TOTAL_MS,
  AmberCartwheelStep,
  ANKHARA_AIR_EYE_LEVEL,
  ANKHARA_CELL_SIZE,
  ANKHARA_FIGHTER_ID,
  ANKHARA_LAND_MS,
  ANKHARA_LAUNCH_MS,
  ANKHARA_MAX_COMBO_SPINS,
  ANKHARA_ORIGIN_X,
  ANKHARA_ORIGIN_Y,
  ANKHARA_SCALE_FACTOR,
  ANKHARA_SPIN_MS,
  ANKHARA_STAGE_ID,
  CAMI_STAGE_ID,
  COMBO_CELL_SIZE,
  COMBO_ORIGIN_X,
  COMBO_ORIGIN_Y,
  DODGE_CELL_SIZE,
  DODGE_ORIGIN_X,
  DODGE_ORIGIN_Y,
  FIGHTER_COMBO_ATLAS_LIST,
  FIGHTER_DODGE_ATLAS_LIST,
  FIGHTER_WALK_ATLAS_LIST,
  FIGHTERS,
  getBestOfForFight,
  getCastleStoryIntroLines,
  getComboAtlasConfig,
  getDodgeAtlasConfig,
  getFighterDefById,
  getFighterComboStyle,
  getFinalBossIntroLines,
  getOpponentForFight,
  getSignatureKickConfig,
  getSignatureKickStep,
  getSkullWinLine,
  getStageForFight,
  getStoryMidFightLine,
  getStoryPostMatchLines,
  getWalkAtlasConfig,
  getWinterAtlasPrefix,
  HAZARD_DAMAGE,
  SKULL_INTRO_LINE,
  HOLLY_ARC_END_MS,
  HOLLY_ARC_START_MS,
  HOLLY_ATTACK_TIMELINE,
  HOLLY_ATTACK_TOTAL_MS,
  HOLLY_CELL_SIZE,
  HOLLY_FIGHTER_ID,
  HOLLY_KICK_HIT_DAMAGE,
  HOLLY_MAX_FORWARD_TRAVEL,
  HOLLY_ORIGIN_X,
  HOLLY_ORIGIN_Y,
  HOLLY_SCALE_FACTOR,
  HOLLY_SPEED_MULT,
  HOLLY_SPIN_HIT_COUNT,
  HOLLY_STAGE_ID,
  HollyAttackStep,
  isAmber,
  isAnkhara,
  isCustomMoveFighter,
  isGothicNewFighter,
  isHeather,
  isKeisha,
  isPrisma,
  isRuby,
  isSteampunkFighter,
  isWinterTwin,
  isZelia,
  IVORY_ARC_END_MS,
  IVORY_ARC_PEAK_LOGICAL,
  IVORY_ARC_START_MS,
  IVORY_ATTACK_TIMELINE,
  IVORY_ATTACK_TOTAL_MS,
  IVORY_CHAIN_WINDOW_START_MS,
  IVORY_FIGHTER_ID,
  IVORY_LAUNCH_END_MS,
  IVORY_MAX_EXTRA_CHAINS,
  IVORY_MAX_FORWARD_TRAVEL,
  IVORY_SPIN_END_MS,
  IVORY_SPIN_HIT_DAMAGES,
  KEISHA_ORIGIN_X,
  KEISHA_ORIGIN_Y,
  KEISHA_SCALE_FACTOR,
  KEISHA_STAGE_ID,
  KEISHA_WALK_SCALE,
  KEISHA_COMBO_SCALE,
  KEISHA_DODGE_SCALE,
  KICK_COMBO_STYLES,
  KICK_HIT_COUNT,
  KICK_HIT_DAMAGE,
  RUBY_KICK_ARC_PEAK_LOGICAL,
  RUBY_KICK_REACH,
  RUBY_KICK_TIMELINE,
  RUBY_KICK_TOTAL_MS,
  RubyKickStep,
  SIGNATURE_KICK_LIST,
  SignatureKickConfig,
  SignatureKickFxKind,
  StoryDialogueTrigger,
  TOTAL_FIGHTS,
  WALK_CELL_SIZE,
  WALK_ORIGIN_X,
  WALK_ORIGIN_Y,
  STAGES,
} from '../data';
import { inputManager } from '../input';
import { StageAtmosphere } from '../stageAtmosphere';
import { FighterDef, RunProgress, StageDef } from '../types';

type FighterActionState =
  | 'idle'
  | 'walk_fwd'
  | 'walk_back'
  | 'crouch'
  | 'jump'
  | 'evade'
  | 'kick'
  | 'hit'
  | 'electrocute'
  | 'knockdown';

interface IceShard {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  vAngle: number;
  life: number;
  maxLife: number;
  color: number;
}

interface RubyGlitterParticle {
  x: number; // Logical arena X
  y: number; // Logical arena Y (0 = ground, negative = above ground)
  vx: number; // Logical units/sec
  vy: number; // Logical units/sec
  size: number; // Logical radius
  life: number;
  maxLife: number;
  maxAlpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  color: number;
  isStar: boolean;
}

interface KineticWave {
  x: number; // Origin logical X
  y: number; // Origin logical Y
  dir: 1 | -1;
  life: number;
  maxLife: number;
  color: number;
}

interface PlasmaWaveProjectile {
  ownerIsPlayer: boolean;
  x: number;
  y: number;
  vx: number;
  dir: 1 | -1;
  life: number;
  maxLife: number;
  damage: number;
  color: number;
  hit: boolean;
}

interface CyberSpark {
  x: number; // Logical arena X
  y: number; // Logical arena Y
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  color: number;
}

interface FighterEntity {
  role: boolean;
  feintTimer: number;
  feintCooldown: number;
  counterWindow: number;
  weightShift: number;
  isPlayer: boolean;
  def: FighterDef;
  sprite: Phaser.GameObjects.Sprite;
  hollyBreathSprite?: Phaser.GameObjects.Sprite;
  hollySnowSprite?: Phaser.GameObjects.Sprite;
  shadow: Phaser.GameObjects.Ellipse;
  styleBadge: Phaser.GameObjects.Text;
  commentGfx: Phaser.GameObjects.Graphics;
  commentTxt: Phaser.GameObjects.Text;
  commentTimer: number;
  commentDelay: number;
  x: number; // Logical arena X: 95..1185
  y: number; // Logical height above floor: 0 = grounded, < 0 = airborne
  vx: number;
  vy: number;
  actualVx: number; // Post-pushbox & arena-clamp horizontal velocity for grounded walk cadence
  facing: 1 | -1; // 1 = facing right, -1 = facing left
  hp: number; // 0..100
  displayHp: number;
  state: FighterActionState;
  stateTimer: number;
  walkCycle: number;
  lastWalkStepInt: number; // Tracks robotic servo footstep cadence for Chrome-7
  breathePhase: number;
  blinkTimer: number;
  blinkDuration: number;
  evadeCooldown: number; // Recharge cooldown for LB / Q / I Evade dodge/roll
  evadeDir: 1 | -1; // Direction of current evade roll/dash
  activeKickCombo: number | null; // null = A-button Power Move; 0..3 = B/X/Y/RB 3-hit kicking combos
  knockdownTime: number;
  kickComboStep: number; // Current attack index in the 3-hit combo chain
  kickStepDuration: number; // Duration of current step in seconds
  kickStepHasHit: boolean; // Whether the current hit in the chain already connected
  kickHitsLanded: number; // Hits landed in the current combo
  kickComboDamage: number; // Exact cumulative damage dealt in the current combo
  kickCooldown: number;
  flashTimer: number;
  // Holly/Ivory-specific animation & attack state
  hollyAttackElapsedMs: number;
  hollyAttackFacing: 1 | -1;
  hollyStrikeConsumed: boolean[];
  hollyLastStepIdx: number;
  hollyCrouchLevel: number; // 0..3 smooth crouch down / reverse rise
  hollyLandTimer: number; // > 0 during crouch 2 -> 1 landing transition
  hollyHitDuration: number;
  ivoryChainQueued: boolean; // Buffered kick input during Ivory's spin kick to extend past 3 hits
  ivoryChainCount: number; // Number of seamless spin extensions chained so far
  ivoryComboWindowTimer: number; // Post-landing grace window to link another spin kick onto the combo
  // Ankhara-specific aerial inverted split-kick combo & animation state
  ankharaAttackPhase: 'launch' | 'spin' | 'land';
  ankharaPhaseElapsedMs: number;
  ankharaAttackFacing: 1 | -1;
  ankharaSpinCount: number;
  ankharaSpinHitConsumed: boolean;
  ankharaChainQueued: boolean;
  ankharaHitVariant: number;
  ankharaCrouchLevel: number;
  // Ruby Sweep 18-frame somersault kick state
  rubyKickElapsedMs: number;
  rubyKickFacing: 1 | -1;
  rubyStrikeConsumed: boolean[];
  rubyLastStepIdx: number;
  // Upgraded signature multi-frame kick state (Jade, Crimson, Frost, Teal)
  sigKickElapsedMs: number;
  sigKickFacing: 1 | -1;
  sigStrikeConsumed: boolean[];
  sigLastStepIdx: number;
  // Chrome-7 rivalry mid-fight callout cooldown
  rivalryCalloutCooldown: number;
  // Amber Brawler 36-frame cartwheel kick state
  amberKickElapsedMs: number;
  amberKickFacing: 1 | -1;
  amberKickAnchorX: number;
  amberStrikeConsumed: boolean[];
  amberLastStepIdx: number;
  amberChainQueued: boolean;
  amberComboWindowTimer: number;
}

interface SigKickFxParticle {
  kind: SignatureKickFxKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  size: number;
  angle: number;
  vAngle: number;
  life: number;
  maxLife: number;
  maxAlpha: number;
  color: number;
}

interface ElectricalHazard {
  phase: 'idle' | 'telegraph' | 'active';
  timer: number;
  x: number; // Logical X
  halfWidth: number;
  hitPlayer: boolean;
  hitEnemy: boolean;
}

const ARENA_W = 1280;
const ARENA_LEFT = 95;
const ARENA_RIGHT = 1185;
const P1_START_X = 445;
const P2_START_X = 835;
const MOVE_SPEED = 320;
const BACK_SPEED = 250;
const JUMP_VEL = -940; // Heroic high evasive jump arc
const GRAVITY = 2050;
const KICK_STEP_DURATION = 0.24; // Snappy per-hit duration for hits 1 & 2
const KICK_FINAL_STEP_DURATION = 0.27; // Slightly fuller follow-through on hit 3
const KICK_REACH = 244;
const IVORY_SPIN_KICK_REACH = 252;
const PUSHBOX_VERT_OVERLAP = 245; // Full torso/head vertical band so fighters only cross when jumping cleanly overhead
const EVADE_DURATION = 0.34; // Crisp invulnerable 4-frame Capoeira esquiva dodge duration
const EVADE_COOLDOWN = 0.72; // Responsive recharge cooldown between evades
const EVADE_SPEED = 560; // Horizontal burst speed during evade roll/dash
const WALK_STRIDE_LOGICAL = 210; // Logical horizontal distance covered by one full 2-step walk cycle

export class FightScene extends Phaser.Scene {
  private run!: RunProgress;
  private readonly totalFights = TOTAL_FIGHTS;
  private stageDef!: StageDef;
  private p1Def!: FighterDef;
  private p2Def!: FighterDef;
  private bestOf: 1 | 3 | 5 | 7 | 9 | 31 = 3;
  private roundsToWin = 2;
  private p1RoundsWon = 0;
  private p2RoundsWon = 0;
  private currentRound = 1;

  private p1!: FighterEntity;
  private p2!: FighterEntity;
  private hazard!: ElectricalHazard;

  // The movement cycle is visual and follows simulation time, including pauses.
  private gingaClock = 0;
  private openingTime = 0;
  private gingaMarker!: Phaser.GameObjects.Rectangle;
  private get gingaBeat(): number {
    return Math.cos(this.gingaClock * Math.PI * 2 / 0.78);
  }

  // Match flow
  private roundPhase: 'fighting' | 'round_end' = 'fighting';
  private roundWinnerIsPlayer: boolean | null = null;
  private roundEndTimer = 0;
  private voiceWaitElapsed = 0;
  private pendingWinVoice: { line: string; minWait: number; voiceKey: SfxKey } | null = null;
  private hitStopTimer = 0;
  private aiDecisionTimer = 0;
  private aiIntent: 'approach' | 'retreat' | 'kick' | 'combo' | 'evade' | 'jump' | 'idle' = 'idle';
  private aiComboChoice = 0;

  // Visuals
  private bgImg!: Phaser.GameObjects.Image;
  private floorDeckTile?: Phaser.GameObjects.TileSprite;
  private floorDeckTrimGfx!: Phaser.GameObjects.Graphics;
  private floorEtchImg?: Phaser.GameObjects.Image;
  private floorEtchBaseX = 640;
  private atmosphere?: StageAtmosphere;
  private hazardGfx!: Phaser.GameObjects.Graphics;
  private iceOverlayGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private iceShards: IceShard[] = [];
  private rubyGlitter: RubyGlitterParticle[] = [];
  private sigKickFx: SigKickFxParticle[] = [];
      private cyberSparks: CyberSpark[] = [];
  private impactClearTimer?: Phaser.Time.TimerEvent;
  private popups: Array<{ txt: Phaser.GameObjects.Text; vy: number; life: number }> = [];
  // Separate caption layer for Ivory's "Chute giratório!" callout
  private ivoryCaptionBg!: Phaser.GameObjects.Rectangle;
  private ivoryCaptionTxt!: Phaser.GameObjects.Text;
  private ivoryCaptionTimer = 0;

  // HUD
  private hudTopBg!: Phaser.GameObjects.Rectangle;
  private p1HpBg!: Phaser.GameObjects.Rectangle;
  private p1HpTrail!: Phaser.GameObjects.Rectangle;
  private p1HpFill!: Phaser.GameObjects.Rectangle;
  private p1NameTxt!: Phaser.GameObjects.Text;
  private p1RecordTxt!: Phaser.GameObjects.Text;

  private p2HpBg!: Phaser.GameObjects.Rectangle;
  private p2HpTrail!: Phaser.GameObjects.Rectangle;
  private p2HpFill!: Phaser.GameObjects.Rectangle;
  private p2NameTxt!: Phaser.GameObjects.Text;
  private p2StageTxt!: Phaser.GameObjects.Text;

  private skullGlow!: Phaser.GameObjects.Arc;
  private skullIcon!: Phaser.GameObjects.Image;
  private skullFxGfx!: Phaser.GameObjects.Graphics;
  private skullSpeechGfx!: Phaser.GameObjects.Graphics;
  private skullSpeechTxt!: Phaser.GameObjects.Text;
  private skullTalkTimer = 0;
  private dialogueQueue: FighterDef[] = [];
  private dialogueClip?: Phaser.Sound.BaseSound;
  private dialogueSpeaker?: number;
  private dialogueEnabled = true;
  private skullBaseScale = 0.25;
  private fightCounterTxt!: Phaser.GameObjects.Text;
  private p1Pips: Phaser.GameObjects.Arc[] = [];
  private p2Pips: Phaser.GameObjects.Arc[] = [];

  private bannerTxt!: Phaser.GameObjects.Text;
  private whisperTxt!: Phaser.GameObjects.Text;
  private controlsFooterBg!: Phaser.GameObjects.Rectangle;
  private controlsFooterTxt!: Phaser.GameObjects.Text;

  // Pause overlay
  private paused = false;
  private pauseOverlay!: Phaser.GameObjects.Container;
  private pauseSelection = 0; // Resume, change fighter, castle menu
  private switchChoice: FighterDef | null = null;
  private switchLoading = false;
  private switchFailed = false;
  private pauseTitleTxt!: Phaser.GameObjects.Text;
  private pauseResumeTxt!: Phaser.GameObjects.Text;
  private pauseFighterTxt!: Phaser.GameObjects.Text;
  private pauseMenuTxt!: Phaser.GameObjects.Text;
  private pauseHintTxt!: Phaser.GameObjects.Text;

  // Layout cache
  private viewW = 1280;
  private viewH = 720;
  private floorScreenY = 635;
  private unitScale = 1;
  private onResizeBound?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'FightScene' });
  }

  public init(data?: { run?: RunProgress }): void {
    this.run = data?.run
      ? { ...data.run }
      : {
          playerFighterId: 1,
          gameMode: 'arcade',
          difficulty: 'normal',
          seriesMode: 'auto',
          fightIndex: 0,
          wins: 0,
          losses: 0,
          totalKicksLanded: 0,
          totalBlocks: 0,
        };

    this.run.gameMode = 'arcade';
    this.run.finalChallengerId =
      this.run.playerFighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;

    this.p1Def = getFighterDefById(this.run.playerFighterId);
    this.p2Def = getOpponentForFight(this.run.fightIndex, this.run.playerFighterId, this.run.finalChallengerId);
    this.stageDef = getStageForFight(this.run.fightIndex, this.p1Def.id, this.p2Def.id);
    this.bestOf = getBestOfForFight(this.run.fightIndex, this.run.seriesMode);
    this.roundsToWin = Math.ceil(this.bestOf / 2);

    this.p1RoundsWon = 0;
    this.p2RoundsWon = 0;
    this.currentRound = 1;
    this.roundPhase = 'fighting';
    this.roundWinnerIsPlayer = null;
    this.roundEndTimer = 0;
    this.voiceWaitElapsed = 0;
    this.pendingWinVoice = null;
    this.hitStopTimer = 0;
    this.aiDecisionTimer = 0;
    this.aiIntent = 'idle';
    this.skullTalkTimer = 0;
    try {
      this.dialogueEnabled = localStorage.getItem('roda_fighter_voices') !== 'off';
    } catch {
      this.dialogueEnabled = true;
    }
    this.dialogueQueue = this.dialogueEnabled ? [this.p1Def, this.p2Def] : [];
    this.ivoryCaptionTimer = 0;
    this.paused = false;
    this.pauseSelection = 0;
    this.switchChoice = null;
    this.switchLoading = false;
    this.switchFailed = false;
    this.popups = [];
    this.iceShards = [];
    this.rubyGlitter = [];
    this.sigKickFx = [];
    this.cyberSparks = [];
    this.p1Pips = [];
    this.p2Pips = [];
  }



  private static readonly WINTER_CHAR_SUFFIXES = [
    'turn',
    'kick',
    'forward',
    'backward',
    'crouch',
    'hit',
    'fall',
    'xray',
  ] as const;

  private static readonly ANKHARA_CHAR_SUFFIXES = [
    'move',
    'fall',
    'hit',
    'xray',
  ] as const;

  private static readonly WINTER_FX_ATLASES = ['holly_breath', 'holly_snow'] as const;
  private static readonly HOLLY_SPIN_ATLASES = [
    'holly_launch',
    'holly_spin_a',
    'holly_spin_b',
    'holly_land',
  ] as const;
  private static readonly IVORY_SPIN_ATLASES = [
    'ivory_launch',
    'ivory_spin_a',
    'ivory_spin_b',
    'ivory_land',
    'ivory_victory',
  ] as const;

  public preload(): void {
    // Release stale per-fight textures from previous stages/opponents so WebGL VRAM stays lean
    this.cleanupUnusedFightTextures();

    let queued = 0;
    // Cache optional lines separately from swap-critical fighter atlases.
    // A missing voice must never prevent a mid-fight character change.
    if (this.dialogueEnabled) {
      for (const [id, line] of Object.entries(voiceManifest)) {
        const key = 'fighter_voice_' + id;
        if (!this.cache.audio.exists(key)) {
          this.load.audio(key, line.file);
          queued++;
        }
      }
    }
    const bgmTrack = this.pickFightBgmTrack();
    const bgmUrlMap: Partial<Record<BgmTrackKey, string>> = {
      bgm_heather: 'assets/audio/heather_hiphop_bgm.mp3',
      bgm_prisma: 'assets/audio/prisma_hiphop_bgm.mp3',
      bgm_zelia: 'assets/audio/zelia_hiphop_bgm.mp3',
    };
    const bgmUrl = bgmUrlMap[bgmTrack];
    if (bgmUrl && !this.cache.audio.exists(bgmTrack)) {
      this.load.audio(bgmTrack, bgmUrl);
      queued++;
    }
    if (!this.textures.exists(this.stageDef.key)) {
      this.load.image(this.stageDef.key, `assets/backgrounds/${this.stageDef.key}.webp`);
      queued++;
    }
    const stageAnimKey = `${this.stageDef.key}_anim`;
    if (this.stageDef.id <= 14 && !this.textures.exists(stageAnimKey)) {
      this.load.spritesheet(stageAnimKey, `assets/sprites/stage_atlas/${stageAnimKey}.webp`, {
        frameWidth: 512,
        frameHeight: 512,
      });
      queued++;
    }

    const activeFighters = [this.p1Def, this.p2Def];
    queued += this.queueFighterTextures(activeFighters);
    if (queued > 0) {
      applyHiDpiCamera(this);
      const { width: w, height: h } = getLogicalSize(this);
      const backdrop = this.textures.exists('stage_12')
        ? this.add.image(w / 2, h / 2, 'stage_12').setScale(Math.max(w / 2048, h / 1024)).setAlpha(0.35)
        : null;
      const label = this.add
        .text(
          w / 2,
          h / 2,
          `ENTERING STAGE ${this.stageDef.id}: ${this.stageDef.name}!`,
          {
            fontFamily: 'Bangers, Georgia, serif',
            fontSize: '36px',
            color: '#fde047',
            stroke: '#090611',
            strokeThickness: 7,
          }
        )
        .setOrigin(0.5);
      this.load.once('complete', () => {
        backdrop?.destroy();
        label.destroy();
      });
    }
  }

  // Used at stage entry and for the incoming player while the match is paused.
  private queueFighterTextures(activeFighters: FighterDef[]): number {
    let queued = 0;
    let anyTwin = false;
    for (const def of activeFighters) {
      const dodgeCfg = getDodgeAtlasConfig(def.id);
      if (dodgeCfg && !this.textures.exists(dodgeCfg.textureKey)) {
        this.load.spritesheet(dodgeCfg.textureKey, dodgeCfg.assetPath, {
          frameWidth: DODGE_CELL_SIZE,
          frameHeight: DODGE_CELL_SIZE,
        });
        queued++;
      }
      const comboCfg = getComboAtlasConfig(def.id);
      if (comboCfg && !this.textures.exists(comboCfg.textureKey)) {
        this.load.spritesheet(comboCfg.textureKey, comboCfg.assetPath, {
          frameWidth: COMBO_CELL_SIZE,
          frameHeight: COMBO_CELL_SIZE,
        });
        queued++;
      }
      const walkCfg = getWalkAtlasConfig(def.id);
      if (walkCfg) {
        if (!this.textures.exists(walkCfg.fwdKey)) {
          this.load.spritesheet(walkCfg.fwdKey, walkCfg.fwdPath, {
            frameWidth: WALK_CELL_SIZE,
            frameHeight: WALK_CELL_SIZE,
          });
          queued++;
        }
        if (walkCfg.backKey !== walkCfg.fwdKey && !this.textures.exists(walkCfg.backKey)) {
          this.load.spritesheet(walkCfg.backKey, walkCfg.backPath, {
            frameWidth: WALK_CELL_SIZE,
            frameHeight: WALK_CELL_SIZE,
          });
          queued++;
        }
      }
      if (isKeisha(def.id) || isCustomMoveFighter(def.id)) {
        const sigKick = getSignatureKickConfig(def.id);
        if (sigKick && !this.textures.exists(sigKick.textureKey)) {
          this.load.spritesheet(sigKick.textureKey, sigKick.assetPath, {
            frameWidth: sigKick.cellWidth,
            frameHeight: sigKick.cellHeight,
          });
          queued++;
        }
        continue;
      }
      if (isAnkhara(def.id)) {
        for (const suf of FightScene.ANKHARA_CHAR_SUFFIXES) {
          const atlasKey = `ankhara_${suf}`;
          if (!this.textures.exists(atlasKey)) {
            this.load.spritesheet(atlasKey, `assets/sprites/ankhara/${atlasKey}.webp`, {
              frameWidth: ANKHARA_CELL_SIZE,
              frameHeight: ANKHARA_CELL_SIZE,
            });
            queued++;
          }
        }
        for (const walkAnim of ['ankhara_walk_fwd', 'ankhara_walk_back'] as const) {
          if (!this.textures.exists(`${walkAnim}__f000`)) {
            this.load.pack(`${walkAnim}_pack`, `assets/${walkAnim}/pack.json`);
            queued++;
          }
        }
        continue;
      }
      if (isWinterTwin(def.id)) {
        anyTwin = true;
        const prefix = getWinterAtlasPrefix(def.id);
        for (const suf of FightScene.WINTER_CHAR_SUFFIXES) {
          const atlasKey = `${prefix}_${suf}`;
          if (!this.textures.exists(atlasKey)) {
            this.load.spritesheet(atlasKey, `assets/sprites/${prefix}/${atlasKey}.webp`, {
              frameWidth: HOLLY_CELL_SIZE,
              frameHeight: HOLLY_CELL_SIZE,
            });
            queued++;
          }
        }
        if (def.id === HOLLY_FIGHTER_ID) {
          for (const spinKey of FightScene.HOLLY_SPIN_ATLASES) {
            if (!this.textures.exists(spinKey)) {
              this.load.spritesheet(spinKey, `assets/sprites/holly/${spinKey}.webp`, {
                frameWidth: HOLLY_CELL_SIZE,
                frameHeight: HOLLY_CELL_SIZE,
              });
              queued++;
            }
          }
        }
        if (def.id === IVORY_FIGHTER_ID) {
          for (const spinKey of FightScene.IVORY_SPIN_ATLASES) {
            if (!this.textures.exists(spinKey)) {
              this.load.spritesheet(spinKey, `assets/sprites/ivory/${spinKey}.webp`, {
                frameWidth: HOLLY_CELL_SIZE,
                frameHeight: HOLLY_CELL_SIZE,
              });
              queued++;
            }
          }
        }
        continue;
      }
      const actionsKey = `${def.key}_actions`;
      if (!this.textures.exists(actionsKey)) {
        this.load.spritesheet(actionsKey, `assets/sprites/${actionsKey}.webp`, {
          frameWidth: 256,
          frameHeight: 256,
        });
        queued++;
      }
      const walkKey = `${def.key}_walk`;
      if (!walkCfg && !this.textures.exists(walkKey)) {
        this.load.spritesheet(walkKey, `assets/sprites/${walkKey}.webp`, {
          frameWidth: 256,
          frameHeight: 256,
        });
        queued++;
      }
      if (isRuby(def.id) && !this.textures.exists('fighter_06_kick')) {
        this.load.spritesheet('fighter_06_kick', 'assets/sprites/fighter_06_kick.webp', {
          frameWidth: 256,
          frameHeight: 256,
        });
        queued++;
      }
      const sigKick = getSignatureKickConfig(def.id);
      if (sigKick && !this.textures.exists(sigKick.textureKey)) {
        this.load.spritesheet(sigKick.textureKey, sigKick.assetPath, {
          frameWidth: sigKick.cellWidth,
          frameHeight: sigKick.cellHeight,
        });
        queued++;
      }
      if (isAmber(def.id) && !this.textures.exists('fighter_08_cartwheel')) {
        this.load.spritesheet('fighter_08_cartwheel', 'assets/sprites/fighter_08_cartwheel.webp', {
          frameWidth: AMBER_CARTWHEEL_CELL_W,
          frameHeight: AMBER_CARTWHEEL_CELL_H,
        });
        queued++;
      }
    }

    if (anyTwin) {
      for (const fxKey of FightScene.WINTER_FX_ATLASES) {
        if (!this.textures.exists(fxKey)) {
          this.load.spritesheet(fxKey, `assets/sprites/holly/${fxKey}.webp`, {
            frameWidth: HOLLY_CELL_SIZE,
            frameHeight: HOLLY_CELL_SIZE,
          });
          queued++;
        }
      }
    }
    return queued;
  }

  private cleanupUnusedFightTextures(): void {
    const keepKeys = new Set<string>([
      'stage_01',
      'stage_01_anim',
      'stage_12',
      this.stageDef.key,
      `${this.stageDef.key}_anim`,
      `${this.p1Def.key}_actions`,
      `${this.p1Def.key}_walk`,
      `${this.p2Def.key}_actions`,
      `${this.p2Def.key}_walk`,
    ]);
    if (isRuby(this.p1Def.id) || isRuby(this.p2Def.id)) {
      keepKeys.add('fighter_06_kick');
    } else if (this.textures.exists('fighter_06_kick')) {
      this.textures.remove('fighter_06_kick');
    }
    for (const sig of SIGNATURE_KICK_LIST) {
      if (this.p1Def.id === sig.fighterId || this.p2Def.id === sig.fighterId) {
        keepKeys.add(sig.textureKey);
      } else if (this.textures.exists(sig.textureKey)) {
        this.textures.remove(sig.textureKey);
      }
    }
    const p1DodgeKey = getDodgeAtlasConfig(this.p1Def.id)?.textureKey;
    const p2DodgeKey = getDodgeAtlasConfig(this.p2Def.id)?.textureKey;
    for (const dodgeCfg of FIGHTER_DODGE_ATLAS_LIST) {
      if (dodgeCfg.textureKey === p1DodgeKey || dodgeCfg.textureKey === p2DodgeKey) {
        keepKeys.add(dodgeCfg.textureKey);
      } else if (this.textures.exists(dodgeCfg.textureKey)) {
        this.textures.remove(dodgeCfg.textureKey);
      }
    }
    const p1ComboKey = getComboAtlasConfig(this.p1Def.id)?.textureKey;
    const p2ComboKey = getComboAtlasConfig(this.p2Def.id)?.textureKey;
    for (const comboCfg of FIGHTER_COMBO_ATLAS_LIST) {
      if (comboCfg.textureKey === p1ComboKey || comboCfg.textureKey === p2ComboKey) {
        keepKeys.add(comboCfg.textureKey);
      } else if (this.textures.exists(comboCfg.textureKey)) {
        this.textures.remove(comboCfg.textureKey);
      }
    }
    // The forward and backward rows may share a texture. Keep all active keys
    // before removing walk sheets left over from a previous hall or pause swap.
    for (const fighter of [this.p1Def, this.p2Def]) {
      const cfg = getWalkAtlasConfig(fighter.id);
      if (!cfg) continue;
      keepKeys.add(cfg.fwdKey);
      keepKeys.add(cfg.backKey);
    }
    for (const cfg of FIGHTER_WALK_ATLAS_LIST) {
      for (const key of [cfg.fwdKey, cfg.backKey]) {
        if (!keepKeys.has(key) && this.textures.exists(key)) this.textures.remove(key);
      }
    }
    if (isAmber(this.p1Def.id) || isAmber(this.p2Def.id)) {
      keepKeys.add('fighter_08_cartwheel');
    } else if (this.textures.exists('fighter_08_cartwheel')) {
      this.textures.remove('fighter_08_cartwheel');
    }
    let anyTwin = false;
    for (const def of [this.p1Def, this.p2Def]) {
      if (isAnkhara(def.id)) {
        for (const suf of FightScene.ANKHARA_CHAR_SUFFIXES) {
          keepKeys.add(`ankhara_${suf}`);
        }
      }
      if (isWinterTwin(def.id)) {
        anyTwin = true;
        const prefix = getWinterAtlasPrefix(def.id);
        for (const suf of FightScene.WINTER_CHAR_SUFFIXES) {
          keepKeys.add(`${prefix}_${suf}`);
        }
        if (def.id === HOLLY_FIGHTER_ID) {
          for (const spinKey of FightScene.HOLLY_SPIN_ATLASES) {
            keepKeys.add(spinKey);
          }
        }
        if (def.id === IVORY_FIGHTER_ID) {
          for (const spinKey of FightScene.IVORY_SPIN_ATLASES) {
            keepKeys.add(spinKey);
          }
        }
      }
    }
    if (anyTwin) {
      for (const fxKey of FightScene.WINTER_FX_ATLASES) keepKeys.add(fxKey);
    }

    for (const f of FIGHTERS) {
      if (isWinterTwin(f.id) || isAnkhara(f.id) || isKeisha(f.id) || isCustomMoveFighter(f.id)) continue;
      for (const suffix of ['_actions', '_walk']) {
        const key = `${f.key}${suffix}`;
        if (!keepKeys.has(key) && this.textures.exists(key)) {
          this.textures.remove(key);
        }
      }
    }
    for (const suf of FightScene.ANKHARA_CHAR_SUFFIXES) {
      const key = `ankhara_${suf}`;
      if (!keepKeys.has(key) && this.textures.exists(key)) {
        this.textures.remove(key);
      }
    }
    for (const prefix of ['holly', 'ivory'] as const) {
      for (const suf of FightScene.WINTER_CHAR_SUFFIXES) {
        const key = `${prefix}_${suf}`;
        if (!keepKeys.has(key) && this.textures.exists(key)) {
          this.textures.remove(key);
        }
      }
    }
    for (const spinKey of FightScene.HOLLY_SPIN_ATLASES) {
      if (!keepKeys.has(spinKey) && this.textures.exists(spinKey)) {
        this.textures.remove(spinKey);
      }
    }
    for (const spinKey of FightScene.IVORY_SPIN_ATLASES) {
      if (!keepKeys.has(spinKey) && this.textures.exists(spinKey)) {
        this.textures.remove(spinKey);
      }
    }
    for (const fxKey of FightScene.WINTER_FX_ATLASES) {
      if (!keepKeys.has(fxKey) && this.textures.exists(fxKey)) {
        this.textures.remove(fxKey);
      }
    }
    for (const { key } of STAGES) {
      if (!keepKeys.has(key) && this.textures.exists(key)) {
        this.textures.remove(key);
      }
      const animTexKey = `${key}_anim`;
      if (!keepKeys.has(animTexKey) && this.textures.exists(animTexKey)) {
        if (this.anims.exists(`${animTexKey}_loop`)) this.anims.remove(`${animTexKey}_loop`);
        if (this.anims.exists(`${animTexKey}_loop_rev`)) this.anims.remove(`${animTexKey}_loop_rev`);
        this.textures.remove(animTexKey);
      }
    }
  }

  private ensureBloodAnimations(): void {
    if (!this.textures.exists('blood_splatter')) return;
    if (!this.anims.exists('blood_spit')) {
      this.anims.create({
        key: 'blood_spit',
        frames: this.anims.generateFrameNumbers('blood_splatter', { start: 0, end: 3 }),
        frameRate: 15,
        repeat: 0,
      });
    }
    if (!this.anims.exists('blood_burst')) {
      this.anims.create({
        key: 'blood_burst',
        frames: this.anims.generateFrameNumbers('blood_splatter', { start: 4, end: 7 }),
        frameRate: 16,
        repeat: 0,
      });
    }
  }

  private pickFightBgmTrack(): BgmTrackKey {
    if (isHeather(this.p1Def.id) || isHeather(this.p2Def.id)) return 'bgm_heather';
    if (isPrisma(this.p1Def.id) || isPrisma(this.p2Def.id)) return 'bgm_prisma';
    if (isZelia(this.p1Def.id) || isZelia(this.p2Def.id)) return 'bgm_zelia';
    if (isSteampunkFighter(this.p1Def.id) || isSteampunkFighter(this.p2Def.id)) return 'bgm_steampunk';
    if (isGothicNewFighter(this.p1Def.id) || isGothicNewFighter(this.p2Def.id)) return 'bgm_gothic';
    if (
      this.stageDef.id === HOLLY_STAGE_ID ||
      isWinterTwin(this.p1Def.id) ||
      isWinterTwin(this.p2Def.id)
    ) {
      return 'bgm_frosted';
    }
    return 'bgm';
  }

  public create(): void {
    this.openingTime = 0.9;
    this.gingaClock = 0;
    inputManager.init();
    inputManager.resetEdges();
    audio.setBgmTrack(this, this.pickFightBgmTrack());
    inputManager.onFirstGesture(() => audio.unlockAndStartBgm(this));
    this.ensureBloodAnimations();


    // Full-bleed realistic stage background artwork (2048x1024) paired with sprite-atlas stage animations
    this.bgImg = this.add.image(0, 0, this.stageDef.key).setOrigin(0.5, 1).setDepth(1);
    // Dedicated foreground castle fighting floor plane separating fighters cleanly from the background wall
    if (this.textures.exists('castle_floor_tile')) {
      this.floorDeckTile = this.add
        .tileSprite(0, 0, 1280, 180, 'castle_floor_tile')
        .setOrigin(0.5, 0)
        .setDepth(3.5)
        .setAlpha(0.86);
    }
    this.floorDeckTrimGfx = this.add.graphics().setDepth(3.8);
    this.floorEtchImg = this.createFloorDisclaimerEtching();
    this.atmosphere = new StageAtmosphere(this, this.stageDef);

    // Hazard, ice-block/shock overlay, and FX graphics layers
    this.hazardGfx = this.add.graphics().setDepth(12);
    this.iceOverlayGfx = this.add.graphics().setDepth(26);
    this.fxGfx = this.add.graphics().setDepth(30);

    // Create fighters centered on the spooky circular rug
    this.p1 = this.createFighter(true, this.p1Def, P1_START_X, 1);
    this.p2 = this.createFighter(false, this.p2Def, P2_START_X, -1);

    // Initialize electrical hazard
    this.hazard = {
      phase: 'idle',
      timer: this.stageDef.hazardIntervalMs * 0.65 / 1000,
      x: 640,
      halfWidth: 68,
      hitPlayer: false,
      hitEnemy: false,
    };

    // Build HUD
    this.createHud();
    this.createPauseOverlay();

    applyHiDpiCamera(this);
    const { width: initW, height: initH } = getLogicalSize(this);
    this.layout(initW, initH);
    this.triggerStageComments();
    this.syncFighterSprites();
    const isFinalBossFight = this.run.fightIndex === this.totalFights - 1;
    const startBanner = isFinalBossFight
      ? `FINAL RODA • ${this.p2Def.name}!`
      : `FIGHT ${this.run.fightIndex + 1} • ROUND 1!`;
    this.showBanner(
      startBanner,
      isFinalBossFight ? '#f43f5e' : '#fde047',
      isFinalBossFight ? 1.75 : 1.35
    );
    this.triggerSkullAnnouncement(SKULL_INTRO_LINE, 3.5, 'skull_intro');

    this.onResizeBound = (size: Phaser.Structs.Size) => {
      applyHiDpiCamera(this);
      const { width, height } = getLogicalSizeFromResize(size);
      this.layout(width, height);
      this.syncFighterSprites();
    };
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
      this.dialogueQueue = [];
      this.stopDialogue();
      audio.stopAllVoices();
      this.atmosphere?.destroy();
      this.atmosphere = undefined;

    });

    this.syncWindowState();
  }

  /**
   * Generates a weathered, perspective-foreshortened "17+ MATURE CONTENT" etching
   * chiseled directly into each stage's floor material (stone, ice, marble, or hardwood).
   */
  private createFloorDisclaimerEtching(): Phaser.GameObjects.Image {
    const material: 'stone' | 'ice' | 'marble' | 'wood' =
      this.stageDef.id === HOLLY_STAGE_ID
        ? 'ice'
        : this.stageDef.id === ANKHARA_STAGE_ID
          ? 'marble'
          : this.stageDef.id === KEISHA_STAGE_ID || this.stageDef.id === CAMI_STAGE_ID
            ? 'wood'
            : 'stone';

    const texKey = `floor_etch_${material}`;
    if (!this.textures.exists(texKey)) {
      const palette = {
        stone: {
          groove: 'rgba(8, 6, 14, 0.92)',
          core: 'rgba(18, 16, 26, 0.68)',
          bevel: 'rgba(203, 213, 225, 0.44)',
        },
        ice: {
          groove: 'rgba(12, 42, 74, 0.85)',
          core: 'rgba(24, 68, 108, 0.56)',
          bevel: 'rgba(224, 242, 254, 0.62)',
        },
        marble: {
          groove: 'rgba(4, 28, 26, 0.9)',
          core: 'rgba(10, 44, 40, 0.64)',
          bevel: 'rgba(153, 246, 228, 0.48)',
        },
        wood: {
          groove: 'rgba(28, 13, 5, 0.88)',
          core: 'rgba(54, 26, 10, 0.62)',
          bevel: 'rgba(245, 198, 128, 0.36)',
        },
      }[material];

      const srcW = 880;
      const srcH = 150;
      const srcCanvas = document.createElement('canvas');
      srcCanvas.width = srcW;
      srcCanvas.height = srcH;
      const ctx = srcCanvas.getContext('2d');

      if (ctx) {
        const cx = srcW * 0.5;
        const drawChiseled = (drawFn: (c: CanvasRenderingContext2D) => void) => {
          // Lower-right lit bevel lip catching torch/ambient light
          ctx.save();
          ctx.translate(1.8, 2.0);
          ctx.fillStyle = palette.bevel;
          ctx.strokeStyle = palette.bevel;
          drawFn(ctx);
          ctx.restore();

          // Upper-left deep recessed chisel shadow
          ctx.save();
          ctx.translate(-1.5, -1.6);
          ctx.fillStyle = palette.groove;
          ctx.strokeStyle = palette.groove;
          drawFn(ctx);
          ctx.restore();

          // Recessed carved trough fill
          ctx.save();
          ctx.fillStyle = palette.core;
          ctx.strokeStyle = palette.core;
          drawFn(ctx);
          ctx.restore();
        };

        drawChiseled((c) => {
          // Weathered top & bottom chiseled border rules with corner diamond notches
          c.lineWidth = 2.6;
          c.beginPath();
          c.moveTo(76, 24);
          c.lineTo(310, 24);
          c.moveTo(334, 24);
          c.lineTo(546, 24);
          c.moveTo(570, 24);
          c.lineTo(804, 24);

          c.moveTo(64, 130);
          c.lineTo(372, 130);
          c.moveTo(508, 130);
          c.lineTo(816, 130);
          c.stroke();

          // Small carved corner diamond emblems
          for (const dx of [58, 822]) {
            c.beginPath();
            c.moveTo(dx, 68);
            c.lineTo(dx + 9, 77);
            c.lineTo(dx, 86);
            c.lineTo(dx - 9, 77);
            c.closePath();
            c.fill();
          }

          // Primary chiseled 17+ disclaimer text
          c.textAlign = 'center';
          c.textBaseline = 'middle';
          c.font = '700 44px Georgia, "Times New Roman", serif';
          c.fillText('17+  MATURE  CONTENT', cx, 67);

          // Secondary carved advisory sub-line
          c.font = '700 18px ChakraPetch, Georgia, sans-serif';
          c.fillText('STRONG LANGUAGE  ·  ARCADE COMBAT VIOLENCE', cx, 108);
        });

        // Apply deterministic weathered stone/wood/ice erosion & hairline cracks so it looks ancient
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        let seed = material === 'stone' ? 1337 : material === 'ice' ? 2027 : material === 'marble' ? 4099 : 7717;
        const rand = () => {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          return seed / 4294967296;
        };
        // Hairline diagonal floor cracks crossing the inscription
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.72)';
        for (let i = 0; i < 9; i++) {
          let x = 70 + rand() * (srcW - 140);
          let y = 12 + rand() * (srcH - 24);
          ctx.lineWidth = 1.2 + rand() * 1.6;
          ctx.beginPath();
          ctx.moveTo(x, y);
          const segs = 3 + Math.floor(rand() * 3);
          for (let s = 0; s < segs; s++) {
            x += (rand() - 0.5) * 44;
            y += (rand() - 0.35) * 26;
            ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        // Subtle worn-down pitting speckles from countless footsteps
        for (let i = 0; i < 220; i++) {
          const px = 48 + rand() * (srcW - 96);
          const py = 14 + rand() * (srcH - 28);
          const rx = 1.0 + rand() * 3.8;
          const ry = 0.8 + rand() * 2.2;
          ctx.fillStyle = `rgba(0, 0, 0, ${0.22 + rand() * 0.45})`;
          ctx.beginPath();
          ctx.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Warp flat inscription into true 2.5D receding floor perspective
      const dstW = srcW;
      const dstH = 108;
      const tex = this.textures.createCanvas(texKey, dstW, dstH);
      if (tex) {
        const dCtx = tex.getContext();
        const topWidthFrac = 0.76;
        for (let y = 0; y < dstH; y++) {
          const t = y / Math.max(1, dstH - 1);
          const srcY = Math.min(srcH - 1, Math.floor(Math.pow(t, 1.14) * (srcH - 1)));
          const rowW = dstW * (topWidthFrac + (1 - topWidthFrac) * t);
          const rowX = (dstW - rowW) * 0.5;
          dCtx.drawImage(srcCanvas, 0, srcY, srcW, 1, rowX, y, rowW, 1);
        }
        tex.refresh();
      }
    }

    const baseAlpha = material === 'wood' ? 0.52 : material === 'ice' ? 0.56 : 0.62;
    return this.add
      .image(0, 0, texKey)
      .setOrigin(0.5, 0.5)
      .setDepth(3.9)
      .setAlpha(baseAlpha);
  }

  private triggerStageComments(): void {
    if (this.run.fightIndex === this.totalFights - 1) {
      const lines = getFinalBossIntroLines(this.p1.def, this.p2.def);
      this.p1.commentTxt.setText(lines.playerLine);
      this.p1.commentDelay = 0;
      this.p1.commentTimer = 4.6;

      this.p2.commentTxt.setText(lines.opponentLine);
      this.p2.commentDelay = 0.25;
      this.p2.commentTimer = 4.6;
      return;
    }

    // Dark RODA story exchange told purely through Angola Capoeirista sprites speaking to each other!
    const storyLines = getCastleStoryIntroLines(
      this.p1.def,
      this.p2.def,
      this.stageDef.id,
      this.run.fightIndex
    );
    this.p1.commentTxt.setText(storyLines.p1Line);
    this.p1.commentDelay = 0;
    this.p1.commentTimer = this.run.fightIndex < 2 ? 4.2 : 3.5;

    this.p2.commentTxt.setText(storyLines.p2Line);
    this.p2.commentDelay = 0.25;
    this.p2.commentTimer = this.run.fightIndex < 2 ? 4.2 : 3.5;
  }

  private triggerStoryCallout(
    speaker: FighterEntity,
    trigger: StoryDialogueTrigger,
    force = false
  ): void {
    if (!force && (speaker.rivalryCalloutCooldown > 0 || speaker.commentTimer > 0.2)) return;
    const opponent = speaker === this.p1 ? this.p2 : this.p1;
    const seed =
      Math.floor(this.time.now * 0.01) +
      this.run.fightIndex * 7 +
      this.currentRound * 13 +
      speaker.def.id;
    const line = getStoryMidFightLine(speaker.def.id, opponent.def.id, trigger, seed);
    speaker.commentTxt.setText(line);
    speaker.commentDelay = 0;
    speaker.commentTimer = 2.4;
    speaker.rivalryCalloutCooldown = 5.4;
  }

  private createFighter(isPlayer: boolean, def: FighterDef, startX: number, facing: 1 | -1): FighterEntity {
    const isHolly = isWinterTwin(def.id);
    const isAnk = isAnkhara(def.id);
    const isKei = isKeisha(def.id);
    const shadow = this.add.ellipse(0, 0, 148, 32, 0x000000, 0.5).setDepth(14);
    const sprite = this.add
      .sprite(0, 0, def.key, 0)
      .setOrigin(
        isHolly ? HOLLY_ORIGIN_X : isAnk ? ANKHARA_ORIGIN_X : isKei ? KEISHA_ORIGIN_X : 0.5,
        isHolly ? HOLLY_ORIGIN_Y : isAnk ? ANKHARA_ORIGIN_Y : isKei ? KEISHA_ORIGIN_Y : 0.968
      )
      .setDepth(isPlayer ? 20 : 19);

    let hollyBreathSprite: Phaser.GameObjects.Sprite | undefined;
    let hollySnowSprite: Phaser.GameObjects.Sprite | undefined;
    if (isHolly) {
      hollyBreathSprite = this.add
        .sprite(0, 0, this.textures.exists('holly_breath') ? 'holly_breath' : def.key, 0)
        .setOrigin(0.18, 0.52)
        .setDepth(isPlayer ? 21 : 20)
        .setVisible(false);
      hollySnowSprite = this.add
        .sprite(0, 0, this.textures.exists('holly_snow') ? 'holly_snow' : def.key, 0)
        .setOrigin(0.5, 0.78)
        .setDepth(isPlayer ? 21 : 20)
        .setVisible(false);
    }

    const styleBadge = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '15px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(25)
      .setVisible(false);

    const commentGfx = this.add.graphics().setDepth(46);
    const commentTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11.5px',
        color: '#0f172a',
        align: 'center',
        wordWrap: { width: 250 },
      })
      .setOrigin(0.5)
      .setDepth(47)
      .setVisible(false);

    return {
      isPlayer,
      def,
      sprite,
      hollyBreathSprite,
      hollySnowSprite,
      shadow,
      styleBadge,
      commentGfx,
      commentTxt,
      commentTimer: 0,
      commentDelay: 0,
      x: startX,
      y: 0,
      vx: 0,
      vy: 0,
      actualVx: 0,
      facing,
      hp: 100,
      displayHp: 100,
      state: 'idle',
      stateTimer: 0,
      walkCycle: 0,
      lastWalkStepInt: 0,
      breathePhase: isPlayer ? 0 : 1.7,
      blinkTimer: Phaser.Math.FloatBetween(1.4, 3.2),
      blinkDuration: 0,
      role: false,
      feintTimer: 0,
      feintCooldown: 0,
      counterWindow: 0,
      weightShift: 0,
      evadeCooldown: 0,
      evadeDir: facing,
      activeKickCombo: null,
      knockdownTime: 0,
      kickComboStep: 0,
      kickStepDuration: KICK_STEP_DURATION,
      kickStepHasHit: false,
      kickHitsLanded: 0,
      kickComboDamage: 0,
      kickCooldown: 0,
      flashTimer: 0,
      hollyAttackElapsedMs: 0,
      hollyAttackFacing: facing,
      hollyStrikeConsumed: [false, false, false],
      hollyLastStepIdx: -1,
      hollyCrouchLevel: 0,
      hollyLandTimer: 0,
      hollyHitDuration: 0.3,
      ivoryChainQueued: false,
      ivoryChainCount: 0,
      ivoryComboWindowTimer: 0,
      ankharaAttackPhase: 'launch',
      ankharaPhaseElapsedMs: 0,
      ankharaAttackFacing: facing,
      ankharaSpinCount: 0,
      ankharaSpinHitConsumed: false,
      ankharaChainQueued: false,
      ankharaHitVariant: 0,
      ankharaCrouchLevel: 0,
      rubyKickElapsedMs: 0,
      rubyKickFacing: facing,
      rubyStrikeConsumed: [false, false, false],
      rubyLastStepIdx: -1,
      sigKickElapsedMs: 0,
      sigKickFacing: facing,
      sigStrikeConsumed: [false, false, false],
      sigLastStepIdx: -1,
      rivalryCalloutCooldown: 2.5,
      amberKickElapsedMs: 0,
      amberKickFacing: facing,
      amberKickAnchorX: startX,
      amberStrikeConsumed: [false, false, false],
      amberLastStepIdx: -1,
      amberChainQueued: false,
      amberComboWindowTimer: 0,
    };
  }

  private getRubyKickStep(elapsedMs: number): { index: number; step: RubyKickStep; totalMs: number } {
    let acc = 0;
    for (let i = 0; i < RUBY_KICK_TIMELINE.length; i++) {
      acc += RUBY_KICK_TIMELINE[i].durationMs;
      if (elapsedMs < acc) {
        return { index: i, step: RUBY_KICK_TIMELINE[i], totalMs: RUBY_KICK_TOTAL_MS };
      }
    }
    const lastIdx = RUBY_KICK_TIMELINE.length - 1;
    return { index: lastIdx, step: RUBY_KICK_TIMELINE[lastIdx], totalMs: RUBY_KICK_TOTAL_MS };
  }

  private getAmberCartwheelStep(elapsedMs: number): {
    index: number;
    step: AmberCartwheelStep;
    totalMs: number;
  } {
    let acc = 0;
    for (let i = 0; i < AMBER_CARTWHEEL_TIMELINE.length; i++) {
      acc += AMBER_CARTWHEEL_TIMELINE[i].durationMs;
      if (elapsedMs < acc) {
        return { index: i, step: AMBER_CARTWHEEL_TIMELINE[i], totalMs: AMBER_CARTWHEEL_TOTAL_MS };
      }
    }
    const lastIdx = AMBER_CARTWHEEL_TIMELINE.length - 1;
    return { index: lastIdx, step: AMBER_CARTWHEEL_TIMELINE[lastIdx], totalMs: AMBER_CARTWHEEL_TOTAL_MS };
  }

  private getAmberCartwheelScale(): number {
    // Scale = Amber's existing standing height (212 * getFighterScale()) divided by 320, kept constant throughout the move
    return (212 * this.getFighterScale()) / AMBER_CARTWHEEL_STAND_H;
  }

  private getAmberLogicalPerPxX(): number {
    return (this.getAmberCartwheelScale() * ARENA_W) / Math.max(1, this.viewW);
  }

  private getAmberLogicalPerPxY(): number {
    return this.getAmberCartwheelScale() / Math.max(0.01, this.unitScale);
  }

  private startAmberCartwheel(f: FighterEntity, preserveCombo: boolean): void {
    f.state = 'kick';
    f.activeKickCombo = null;
    f.kickComboStep = 0;
    f.kickStepHasHit = false;
    if (!preserveCombo) {
      f.kickHitsLanded = 0;
      f.kickComboDamage = 0;
    }
    f.amberKickFacing = f.facing;
    f.amberKickAnchorX = f.x;
    f.amberKickElapsedMs = 0;
    f.amberStrikeConsumed = [false, false, false];
    f.amberLastStepIdx = -1;
    f.amberChainQueued = false;
    f.amberComboWindowTimer = 0;
    f.kickStepDuration = AMBER_CARTWHEEL_TOTAL_MS / 1000;
    f.stateTimer = f.kickStepDuration;
    f.vx = 0;
    f.vy = 0;
    f.y = 0;
    audio.playSfx(this, 'kick_whoosh', 0.68, Phaser.Math.FloatBetween(0.98, 1.06));
  }

  private createHud(): void {
    this.hudTopBg = this.add.rectangle(0, 0, 100, 96, 0x090611, 0.72).setDepth(40);

    // P1 Health bar (1960s comic panel ink border)
    this.p1HpBg = this.add.rectangle(0, 0, 360, 24, 0x1e1b2e).setStrokeStyle(3.5, 0x090611).setDepth(42).setOrigin(0, 0.5);
    this.p1HpTrail = this.add.rectangle(0, 0, 356, 20, 0xfacc15).setDepth(43).setOrigin(0, 0.5);
    this.p1HpFill = this.add.rectangle(0, 0, 356, 20, 0x22c55e).setDepth(44).setOrigin(0, 0.5);

    this.p1NameTxt = this.add
      .text(0, 0, this.p1Def.name, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '21px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 5,
      })
      .setDepth(45)
      .setOrigin(0, 0);

    // Wins and Losses record under player's health bar and name!
    this.p1RecordTxt = this.add
      .text(0, 0, `W: ${this.run.wins}   L: ${this.run.losses}`, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '13px',
        color: '#fef3c7',
        stroke: '#090611',
        strokeThickness: 4,
      })
      .setDepth(45)
      .setOrigin(0, 0);

    // P2 Health bar (1960s comic panel ink border)
    this.p2HpBg = this.add.rectangle(0, 0, 360, 24, 0x1e1b2e).setStrokeStyle(3.5, 0x090611).setDepth(42).setOrigin(1, 0.5);
    this.p2HpTrail = this.add.rectangle(0, 0, 356, 20, 0xfacc15).setDepth(43).setOrigin(1, 0.5);
    this.p2HpFill = this.add.rectangle(0, 0, 356, 20, 0xef4444).setDepth(44).setOrigin(1, 0.5);

    this.p2NameTxt = this.add
      .text(0, 0, this.p2Def.name, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '21px',
        color: '#fef3c7',
        stroke: '#090611',
        strokeThickness: 5,
      })
      .setDepth(45)
      .setOrigin(1, 0);

    this.p2StageTxt = this.add
      .text(
        0,
        0,
        `STAGE ${this.stageDef.id}: ${this.stageDef.name}`,
        {
          fontFamily: 'ChakraPetch, sans-serif',
          fontSize: '11.5px',
          color: this.stageDef.paletteHex,
          stroke: '#090611',
          strokeThickness: 4,
        }
      )
      .setDepth(45)
      .setOrigin(1, 0);

    // Center: Glowing Green-Eyed Skull replacing Timer & acting as Match Announcer!
    this.skullGlow = this.add.circle(0, 0, 34, 0x22c55e, 0.35).setDepth(41);
    this.skullIcon = this.add.image(0, 0, 'hud_skull').setOrigin(0.5).setDepth(45);
    this.skullFxGfx = this.add.graphics().setDepth(46);
    this.skullSpeechGfx = this.add.graphics().setDepth(52);
    this.skullSpeechTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12.5px',
        color: '#0f172a',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(53)
      .setVisible(false);
    this.fightCounterTxt = this.add
      .text(
        0,
        0,
        `FIGHT ${this.run.fightIndex + 1}/${TOTAL_FIGHTS} • BO${this.bestOf}`,
        {
          fontFamily: 'ChakraPetch, sans-serif',
          fontSize: '11.5px',
          color: '#fde047',
          stroke: '#090611',
          strokeThickness: 4,
        }
      )
      .setOrigin(0.5)
      .setDepth(45);

    // Dedicated separate caption layer for Ivory's "Chute giratório!" callout (never overlaps HUD/fighters)
    this.ivoryCaptionBg = this.add
      .rectangle(0, 0, 260, 36, 0x090611, 0.92)
      .setStrokeStyle(3, 0x7dd3fc, 1)
      .setDepth(56)
      .setVisible(false);
    this.ivoryCaptionTxt = this.add
      .text(0, 0, 'Chute giratório!', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '24px',
        color: '#e0f2fe',
        stroke: '#090611',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(57)
      .setVisible(false);

    // Round pips
    for (let i = 0; i < this.roundsToWin; i++) {
      this.p1Pips.push(this.add.circle(0, 0, 6, 0x1e293b).setStrokeStyle(2.5, 0x090611).setDepth(45));
      this.p2Pips.push(this.add.circle(0, 0, 6, 0x1e293b).setStrokeStyle(2.5, 0x090611).setDepth(45));
    }

    // Center 1960s Comic Action Announcement Banner + stage whisper
    this.bannerTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '60px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 10,
      })
      .setOrigin(0.5)
      .setDepth(55)
      .setAlpha(0);

    this.whisperTxt = this.add
      .text(0, 0, this.stageDef.phantomWhisper, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11.5px',
        color: '#fef3c7',
        stroke: '#090611',
        strokeThickness: 4,
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(45);

    // Bottom desktop control strip
    this.controlsFooterBg = this.add.rectangle(0, 0, 100, 24, 0x090611, 0.86).setDepth(40);
    this.gingaMarker = this.add.rectangle(0, 0, 54, 2, 0xffce53).setDepth(41);
    const footerCopy =
      'STICK   GINGA     UP   JUMP     DOWN   NEGATIVA     A   POWER     B / X / Y / RB   COMBOS     LB   ESQUIVA     DOWN + LB   ROLÊ     LT   FEINT     START   PAUSE';
    this.controlsFooterTxt = this.add
      .text(0, 0, footerCopy, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '10px',
        color: '#fef3c7',
      })
      .setOrigin(0.5)
      .setDepth(45);
  }

  private createPauseOverlay(): void {
    const dim = this.add.rectangle(0, 0, 6000, 4000, 0x05030a, 0.74);
    const boxShadow = this.add.rectangle(6, 6, 410, 272, 0x090611, 0.95);
    const box = this.add.rectangle(0, 0, 410, 272, 0xfef3c7, 0.98).setStrokeStyle(4, 0x090611);
    this.pauseTitleTxt = this.add
      .text(0, -93, 'PAUSED!', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '44px',
        color: '#090611',
      })
      .setOrigin(0.5);

    this.pauseResumeTxt = this.add
      .text(0, -35, '> RESUME FIGHT', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '17px',
        color: '#15803d',
      })
      .setOrigin(0.5);

    this.pauseFighterTxt = this.add
      .text(0, 6, 'CHANGE FIGHTER', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '17px',
        color: '#475569',
      })
      .setOrigin(0.5);
    this.pauseMenuTxt = this.add
      .text(0, 50, '  RETURN TO CASTLE MENU', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '15px',
        color: '#475569',
      })
      .setOrigin(0.5);


    this.pauseHintTxt = this.add
      .text(0, 101, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '14px',
        color: '#5b453e',
      })
      .setOrigin(0.5);
    this.pauseOverlay = this.add
      .container(0, 0, [dim, boxShadow, box, this.pauseTitleTxt, this.pauseResumeTxt,
        this.pauseFighterTxt, this.pauseMenuTxt, this.pauseHintTxt])
      .setDepth(80)
      .setVisible(false);
  }

  private layout(w: number, h: number): void {
    this.viewW = w;
    this.viewH = h;
    const compact = h < 500 || w < 860;
    this.unitScale = Math.min(w / 1280, h / 720);

    // Plant fighters squarely on the foreground fighting floor strip (leaving clean shadow + floor apron above footer)
    const hideFooter = false;
    const footerH = hideFooter ? 0 : 22;
    const minBottomClearance = footerH + Math.max(24, Math.round(h * 0.045));
    this.floorScreenY = Math.min(h * (compact ? 0.9 : 0.91), h - minBottomClearance);

    // Foreground floor deck starts well behind the fighters' heels so the wall baseboard is always clearly above their feet
    const floorDeckTopY = Math.round(this.floorScreenY - Math.max(h * 0.125, 66 * this.unitScale));
    const floorDeckH = Math.max(40, h - floorDeckTopY);

    // Position stage background artwork (2048x1024) so its wall-to-floor seam sits cleanly at floorDeckTopY (never pushed down under fighters' feet)
    const wallSeamFrac = this.stageDef.wallSeamFrac ?? 0.78;
    const floorBandFrac = Math.max(0.08, 1 - wallSeamFrac);
    const minScaleForTop = floorDeckTopY / (wallSeamFrac * 1024);
    const bgScale = Math.max((w * 1.06) / 2048, h / 1024, minScaleForTop);
    const drawnBgH = 1024 * bgScale;
    const desiredBottomY = floorDeckTopY + floorBandFrac * drawnBgH;
    const bgBottomY = Math.min(desiredBottomY, drawnBgH);
    const seamScreenY = bgBottomY - floorBandFrac * drawnBgH;
    this.bgImg.setPosition(w / 2, bgBottomY).setScale(bgScale);

    // Layout foreground castle stone fighting floor deck + architectural baseboard trim
    const isHardwoodStage =
      this.stageDef.id === KEISHA_STAGE_ID || this.stageDef.id === CAMI_STAGE_ID;
    if (this.floorDeckTile) {
      this.floorDeckTile.setVisible(!isHardwoodStage);
      if (!isHardwoodStage) {
        const tileScaleY = floorDeckH / 512;
        const tileScaleX = Math.max(0.55, tileScaleY * 1.15);
        this.floorDeckTile
          .setPosition(w / 2, floorDeckTopY)
          .setSize(w + 160, floorDeckH + 8)
          .setTileScale(tileScaleX, tileScaleY);
        const stageFloorTint =
          this.stageDef.id === HOLLY_STAGE_ID
            ? 0x93c5fd
            : this.stageDef.id === ANKHARA_STAGE_ID
              ? 0x5eead4
              : 0x9ca3af;
        this.floorDeckTile.setTint(stageFloorTint);
      }
    }

    if (this.floorDeckTrimGfx) {
      this.floorDeckTrimGfx.clear();
      if (!isHardwoodStage) {
      // Subtle stage-colored floor wash so each hall's lighting reflects onto the stone deck
      this.floorDeckTrimGfx.fillStyle(this.stageDef.accentColor, 0.08);
      this.floorDeckTrimGfx.fillRect(0, floorDeckTopY, w, floorDeckH);

      // Soft dark ambient-occlusion shadow cast by the back wall onto the rear of the foreground floor
      const shadowSteps = 5;
      const shadowDepth = Math.max(18, Math.round(floorDeckH * 0.24));
      for (let i = 0; i < shadowSteps; i++) {
        const frac = 1 - i / shadowSteps;
        const bandY = floorDeckTopY + (i / shadowSteps) * shadowDepth;
        const bandH = shadowDepth / shadowSteps + 1;
        this.floorDeckTrimGfx.fillStyle(0x05030a, 0.44 * frac);
        this.floorDeckTrimGfx.fillRect(0, bandY, w, bandH);
      }

      // Crisp gothic stone baseboard / curb lip separating the background wall from the walkable foreground floor
      const curbH = Math.max(4, Math.round(5 * this.unitScale));
      this.floorDeckTrimGfx.fillStyle(0x090611, 0.92);
      this.floorDeckTrimGfx.fillRect(0, floorDeckTopY - curbH, w, curbH + 1);
      this.floorDeckTrimGfx.fillStyle(this.stageDef.accentColor, 0.42);
      this.floorDeckTrimGfx.fillRect(0, floorDeckTopY, w, Math.max(2, Math.round(2 * this.unitScale)));

      // Subtle foreground vignette along the bottom edge of the floor for grounded 2.5D depth
      this.floorDeckTrimGfx.fillStyle(0x05030a, 0.28);
      this.floorDeckTrimGfx.fillRect(0, h - footerH - Math.round(14 * this.unitScale), w, Math.round(16 * this.unitScale));
      }
    }

    // Position the carved 17+ floor disclaimer directly in perspective on the walkable foreground floor of every stage
    if (this.floorEtchImg) {
      this.floorEtchBaseX = w * 0.5;
      const floorWalkBandH = Math.max(32, h - footerH - floorDeckTopY);
      const etchCenterY = floorDeckTopY + floorWalkBandH * 0.58;
      const targetW = Math.min(w * 0.64, 620 * this.unitScale);
      const targetH = Math.min(floorWalkBandH * 0.58, targetW * (108 / 880));
      this.floorEtchImg
        .setPosition(this.floorEtchBaseX, etchCenterY)
        .setDisplaySize(targetW, targetH);
    }

    // Layout sprite-atlas stage atmosphere locked to exact background architectural coordinates
    this.atmosphere?.layout(w, h, this.floorScreenY, this.unitScale, seamScreenY, bgBottomY, bgScale);

    // Top HUD band (tall enough to frame enlarged fighter names cleanly)
    const hudH = compact ? 84 : 108;
    this.hudTopBg.setPosition(w / 2, hudH / 2).setSize(w, hudH);

    // Safe margins
    const leftPad = 20;
    const rightPad = 20;
    const centerGap = compact ? 112 : 148;
    const barW = Math.max(120, Math.min(410, (w - leftPad - rightPad - centerGap) / 2));
    const barH = compact ? 16 : 22;
    const barY = compact ? 18 : 24;

    // P1 HUD
    this.p1HpBg.setPosition(leftPad, barY).setSize(barW, barH);
    this.p1HpTrail.setPosition(leftPad + 2, barY).setSize(barW - 4, barH - 4);
    this.p1HpFill.setPosition(leftPad + 2, barY).setSize(barW - 4, barH - 4);

    this.p1NameTxt
      .setPosition(leftPad, barY + barH / 2 + 3)
      .setFontSize(compact ? 19 : 28)
      .setStroke('#090611', compact ? 5 : 6);
    this.p1RecordTxt
      .setPosition(leftPad, barY + barH / 2 + (compact ? 25 : 35))
      .setFontSize(compact ? 10 : 12.5);

    // P2 HUD
    const p2Right = w - rightPad;
    this.p2HpBg.setPosition(p2Right, barY).setSize(barW, barH);
    this.p2HpTrail.setPosition(p2Right - 2, barY).setSize(barW - 4, barH - 4);
    this.p2HpFill.setPosition(p2Right - 2, barY).setSize(barW - 4, barH - 4);

    this.p2NameTxt
      .setPosition(p2Right, barY + barH / 2 + 3)
      .setFontSize(compact ? 19 : 28)
      .setStroke('#090611', compact ? 5 : 6);
    this.p2StageTxt
      .setPosition(p2Right, barY + barH / 2 + (compact ? 25 : 35))
      .setFontSize(compact ? 9.5 : 11.5);

    // Center Skull (replaces timer & animates as match announcer)
    const skullY = compact ? 28 : 36;
    const skullScale = compact ? 0.19 : 0.25;
    this.skullBaseScale = skullScale;
    this.skullIcon.setPosition(w / 2, skullY).setScale(skullScale);
    this.skullGlow.setPosition(w / 2, skullY).setRadius(compact ? 22 : 30);
    this.fightCounterTxt
      .setPosition(w / 2, skullY + (compact ? 28 : 38))
      .setFontSize(compact ? 9 : 11);
    this.skullSpeechTxt
      .setPosition(w / 2, hudH + (compact ? 16 : 22))
      .setFontSize(compact ? 9.5 : 12.5)
      .setWordWrapWidth(Math.min(w - 40, 560));

    // Keep a clear lane on either side of the skull. The long series needs
    // two rows of eight marks. On narrow displays they sit inside each HP bar.
    const longSeries = this.roundsToWin > 8;
    const insideBar = longSeries && (w < 840 || compact);
    const pipR = insideBar ? Math.min(3, barW / 45) : longSeries ? (compact ? 3.25 : 4) : compact ? 4.5 : 5.5;
    const pipY = barY + barH / 2 + (compact ? 12 : 14);
    const spacing = pipR * 2.8;
    for (let i = 0; i < this.p1Pips.length; i++) {
      const x = insideBar
        ? leftPad + barW - (i + 0.5) * barW / this.roundsToWin
        : w / 2 - (compact ? 42 : 58) - (i % 8) * spacing;
      const y = insideBar ? barY : pipY + Math.floor(i / 8) * spacing;
      const border = longSeries ? 1.5 : 2.5;
      this.p1Pips[i].setPosition(x, y).setRadius(pipR).setStrokeStyle(border, 0x090611);
      this.p2Pips[i].setPosition(w - x, y).setRadius(pipR).setStrokeStyle(border, 0x090611);
    }

    // Banner & stage whisper (banner sits cleanly below whisperTxt and above fighter speech bubbles)
    const bannerY = compact ? Math.max(h * 0.28, hudH + 36) : h * 0.215;
    this.bannerTxt.setPosition(w / 2, bannerY).setFontSize(compact ? 26 : 44);
    this.whisperTxt
      .setPosition(w / 2, hudH + (compact ? 12 : 16))
      .setFontSize(compact ? 9 : 11)
      .setWordWrapWidth(w - 40);

    // Footer controls bar
    const fH = 22;
    this.gingaMarker.setVisible(!hideFooter).setPosition(w / 2, h - fH);
    this.controlsFooterBg.setVisible(!hideFooter).setPosition(w / 2, h - fH / 2).setSize(w, fH);
    this.controlsFooterTxt
      .setVisible(!hideFooter)
      .setPosition(w / 2, h - fH / 2)
      .setFontSize(compact ? 9 : 11);
    this.controlsFooterTxt.setScale(Math.min(1, (w - 16) / this.controlsFooterTxt.width));

    this.pauseOverlay.setPosition(w / 2, h / 2).setScale(Math.min(1, w / 440, h / 300));
    if (this.ivoryCaptionBg && this.ivoryCaptionTxt) {
      const capY = hudH + (compact ? 46 : 58);
      this.ivoryCaptionTxt.setFontSize(compact ? 18 : 24).setPosition(w / 2, capY);
      this.ivoryCaptionBg
        .setPosition(w / 2, capY)
        .setSize(this.ivoryCaptionTxt.width + 28, compact ? 28 : 36);
    }
    this.refreshHudBars();
  }

  // A spoken line uses the stage-caption slot until its actual sound ends.
  // Chat bubbles cannot erase it and hit stop cannot desynchronise it.
  private stopDialogue(): void {
    const clip = this.dialogueClip;
    if (!clip) return;
    this.dialogueClip = undefined;
    this.dialogueSpeaker = undefined;
    clip.destroy();
    if (this.whisperTxt?.scene) this.whisperTxt.setText(this.stageDef.phantomWhisper);
  }

  private updateDialogue(): void {
    if (!this.dialogueQueue.length || this.dialogueClip || this.roundPhase !== 'fighting' ||
        this.skullTalkTimer > 0 || audio.muted || audio.isAnyVoicePlaying()) return;
    const speaker = this.dialogueQueue.shift()!;
    const key = 'fighter_voice_' + speaker.id;
    const line = voiceManifest[speaker.id as keyof typeof voiceManifest];
    if (!line || !this.cache.audio.exists(key)) return;
    try {
      const clip = this.sound.add(key, { volume: 0.91 });
      this.dialogueClip = clip;
      this.dialogueSpeaker = speaker.id;
      const finish = () => {
        if (this.dialogueClip === clip) this.stopDialogue();
      };
      clip.once('complete', finish);
      clip.once('stop', finish);
      if (!clip.play()) { this.stopDialogue(); return; }
      this.whisperTxt.setText(speaker.name + '   •   ' + line.text);
    } catch {
      // The game remains fully playable if the browser cannot decode a clip.
      this.stopDialogue();
    }
  }

  private triggerIvoryChuteVoiceAndCaption(): void {
    // Play recorded pt-BR voice clip (respecting mute, zero delay) alongside snowy wind gust; fallback to Web Speech pt-BR if unavailable
    if (!audio.muted) {
      audio.playSfx(this, 'ivory_snow_wind', 0.42, 1.08);
      if (!this.dialogueClip && !audio.isAnyVoicePlaying() && this.cache.audio.exists('ivory_chute_giratorio')) {
        const isWebAudio = 'context' in this.sound;
        audio.playVoiceSfx(this, 'ivory_chute_giratorio', isWebAudio ? 1.18 : 1.0, 1.02);
      } else if (!this.dialogueClip && !audio.isAnyVoicePlaying() && typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          window.speechSynthesis.cancel();
          const u = new SpeechSynthesisUtterance('Chute giratório!');
          u.lang = 'pt-BR';
          u.rate = 1.12;
          u.pitch = 1.15;
          window.speechSynthesis.speak(u);
        } catch {
          // Ignore speech synthesis errors in headless environments
        }
      }
    }
    // Display "Chute giratório!" on separate caption layer once per press
    this.ivoryCaptionTimer = 1.35;
    if (this.ivoryCaptionBg && this.ivoryCaptionTxt) {
      this.ivoryCaptionBg.setVisible(true).setAlpha(0.9);
      this.ivoryCaptionTxt.setVisible(true).setAlpha(1);
    }
  }

  private toScreenX(logicalX: number): number {
    return (logicalX / ARENA_W) * this.viewW;
  }

  private toScreenY(logicalY: number): number {
    return this.floorScreenY + logicalY * this.unitScale;
  }

  private showBanner(text: string, colorHex = '#ffffff', durationSec = 1.2): void {
    this.bannerTxt.setText(text).setColor(colorHex).setAlpha(1).setScale(1.08);
    this.tweens.killTweensOf(this.bannerTxt);
    this.tweens.add({
      targets: this.bannerTxt,
      scale: 1,
      duration: 180,
      ease: 'Back.Out',
    });
    this.tweens.add({
      targets: this.bannerTxt,
      alpha: 0,
      delay: Math.max(250, durationSec * 1000 - 300),
      duration: 300,
    });
  }

  private spawnPopup(
    logicalX: number,
    logicalY: number,
    text: string,
    colorHex: string,
    fontScale = 1
  ): void {
    const txt = this.add
      .text(this.toScreenX(logicalX), this.toScreenY(logicalY), text, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: `${Math.max(18, Math.round(26 * fontScale * this.unitScale))}px`,
        color: colorHex,
        stroke: '#090611',
        strokeThickness: 6,
      })
      .setOrigin(0.5)
      .setDepth(50);
    const margin = txt.width * 0.5 + 14;
    if (this.viewW > margin * 2) {
      txt.x = Phaser.Math.Clamp(txt.x, margin, this.viewW - margin);
    }
    this.popups.push({ txt, vy: -75, life: 0.68 });
  }

  private refreshHudBars(): void {
    const p1MaxW = Math.max(10, this.p1HpBg.width - 4);
    const p2MaxW = Math.max(10, this.p2HpBg.width - 4);

    this.p1HpFill.width = p1MaxW * (Phaser.Math.Clamp(this.p1.hp, 0, 100) / 100);
    this.p1HpTrail.width = p1MaxW * (Phaser.Math.Clamp(this.p1.displayHp, 0, 100) / 100);

    this.p2HpFill.width = p2MaxW * (Phaser.Math.Clamp(this.p2.hp, 0, 100) / 100);
    this.p2HpTrail.width = p2MaxW * (Phaser.Math.Clamp(this.p2.displayHp, 0, 100) / 100);

    this.p1RecordTxt.setText(`W: ${this.run.wins}   L: ${this.run.losses}`);

    for (let i = 0; i < this.p1Pips.length; i++) {
      this.p1Pips[i].setFillStyle(i < this.p1RoundsWon ? 0x22c55e : 0x1e293b);
      this.p2Pips[i].setFillStyle(i < this.p2RoundsWon ? 0xef4444 : 0x1e293b);
    }
  }

  private togglePause(force?: boolean): void {
    this.paused = force !== undefined ? force : !this.paused;
    if (this.paused && this.dialogueClip?.isPlaying) this.dialogueClip.pause();
    if (!this.paused && this.dialogueClip?.isPaused) this.dialogueClip.resume();
    audio.pauseVoices(this.paused);
    this.pauseSelection = 0;
    this.switchChoice = null;
    this.switchFailed = false;
    this.pauseOverlay.setVisible(this.paused);
    this.refreshPauseSelection();
  }

  private refreshPauseSelection(): void {
    const choice = this.switchChoice;
    this.pauseTitleTxt.setText(choice ? 'CHANGE FIGHTER' : 'PAUSED!');
    this.pauseResumeTxt
      .setText(choice ? choice.title : this.pauseSelection === 0 ? '> RESUME FIGHT' : '  RESUME FIGHT')
      .setColor(this.pauseSelection === 0 ? '#15803d' : '#475569');
    this.pauseFighterTxt
      .setFontSize(choice ? 25 : 17)
      .setText(choice ? '<   ' + choice.name + '   >' :
        this.pauseSelection === 1 ? '> CHANGE FIGHTER' : '  CHANGE FIGHTER')
      .setColor(this.pauseSelection === 1 ? '#6b21a8' : '#475569');
    this.pauseMenuTxt
      .setText(choice ? choice.kickName : this.pauseSelection === 2 ? '> RETURN TO CASTLE MENU' : '  RETURN TO CASTLE MENU')
      .setColor(this.pauseSelection === 2 ? '#dc2626' : '#475569');
    this.pauseHintTxt.setText(
      this.switchLoading ? 'LOADING FIGHTER…' :
      this.switchFailed ? 'COULD NOT LOAD    A  RETRY    B  CANCEL' :
      choice ? 'LEFT / RIGHT  CHOOSE     A  SELECT     B  CANCEL' :
      'UP / DOWN  MOVE     A  SELECT     B  RESUME'
    );
  }

  private browseFighters(step: number): void {
    const choices = FIGHTERS.filter(({ id }) => id !== this.p2Def.id);
    const current = choices.indexOf(this.switchChoice ?? this.p1Def);
    this.switchChoice = choices[(current + step + choices.length) % choices.length];
    this.switchFailed = false;
    this.refreshPauseSelection();
  }

  private changeFighter(choice: FighterDef): void {
    if (choice.id === this.p1Def.id) {
      this.togglePause(true);
      return;
    }
    // Keep the active fighter intact until her replacement has fully loaded.
    if (this.queueFighterTextures([choice]) === 0) {
      this.installFighter(choice);
      return;
    }
    this.switchLoading = true;
    this.switchFailed = false;
    this.refreshPauseSelection();
    this.load.once('complete', (_loader: Phaser.Loader.LoaderPlugin, _loaded: number, failed: number) => {
      this.switchLoading = false;
      if (this.switchChoice !== choice || failed) {
        this.switchFailed = !!this.switchChoice && failed > 0;
        this.cleanupUnusedFightTextures();
        this.refreshPauseSelection();
        return;
      }
      this.installFighter(choice);
    });
    this.load.start();
  }

  private installFighter(choice: FighterDef): void {
    const old = this.p1;
    const next = this.createFighter(true, choice, old.x, old.facing);
    if (this.dialogueEnabled) {
      if (this.dialogueSpeaker === old.def.id) this.stopDialogue();
      this.dialogueQueue = [choice, ...this.dialogueQueue.filter(f => f.id === this.p2Def.id)];
    }
    // Keep the exact body position, health and recovery. Never carry a
    // character-specific attack timeline into a different atlas.
    next.y = old.y;
    next.vy = old.vy;
    next.vx = old.vx;
    next.hp = old.hp;
    next.displayHp = old.displayHp;
    next.kickCooldown = old.kickCooldown;
    next.evadeCooldown = old.evadeCooldown;
    next.flashTimer = old.flashTimer;
    next.state = old.state === 'kick' ? (old.y < 0 ? 'jump' : 'idle') : old.state;
    next.stateTimer = old.state === 'kick' ? 0 : old.stateTimer;
    next.knockdownTime = old.knockdownTime;
    next.evadeDir = old.evadeDir;
    next.role = old.role;
    next.feintTimer = old.feintTimer;
    next.feintCooldown = old.feintCooldown;
    next.counterWindow = old.counterWindow;
    next.weightShift = old.weightShift;
    next.hollyHitDuration = old.hollyHitDuration;
    next.rivalryCalloutCooldown = old.rivalryCalloutCooldown;
    for (const object of [old.sprite, old.hollyBreathSprite, old.hollySnowSprite, old.shadow,
      old.styleBadge, old.commentGfx, old.commentTxt]) object?.destroy();
    this.p1 = next;
    this.p1Def = choice;
    this.run.playerFighterId = choice.id;
    this.run.finalChallengerId = isAnkhara(choice.id) ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
    this.p1NameTxt.setText(choice.name);
    this.cleanupUnusedFightTextures();
    this.refreshHudBars();
    this.syncFighterSprites();
    this.syncWindowState();
    this.togglePause(true);
  }

  private triggerSkullAnnouncement(text: string, minDurationSec: number, voiceKey?: SfxKey): number {
    let voiceDur = 0;
    if (voiceKey) {
      voiceDur = audio.playSkullVoice(this, voiceKey, text, 0.94, 1.06);
    }
    this.skullTalkTimer = Math.max(minDurationSec, voiceDur > 0 ? voiceDur + 0.25 : minDurationSec);
    this.skullSpeechTxt.setText(text).setVisible(true);
    this.whisperTxt.setVisible(false);
    this.updateSkullAnnouncer(this.time.now, 0);
    return this.skullTalkTimer;
  }

  private updateSkullAnnouncer(time: number, dt: number): void {
    const voiceActive = audio.isSkullSpeaking();
    const mouthOpen = audio.getSkullMouthOpenness(dt);
    const talking = this.skullTalkTimer > 0 || voiceActive;
    if (this.skullTalkTimer > 0) {
      this.skullTalkTimer = Math.max(0, this.skullTalkTimer - dt);
    }

    // Vivid continuous pulsing green eyes + aura behind the skull (flares brighter on spoken syllables!)
    const eyePulse = 0.5 + 0.5 * Math.sin(time * (talking ? 0.014 : 0.007));
    this.skullGlow.setAlpha((talking ? 0.36 : 0.26) + eyePulse * 0.22 + mouthOpen * 0.32);

    const sx = this.skullIcon.x;
    const sy = this.skullIcon.y;
    const dispW = this.skullIcon.width * this.skullBaseScale;
    const dispH = this.skullIcon.height * this.skullBaseScale;

    // Audio-synced jaw drop & cackling head tilt (snaps cleanly still during silent pauses!)
    if (mouthOpen > 0.04) {
      const headTilt = Math.sin(time * 0.018) * (1.2 + mouthOpen * 4.5);
      this.skullIcon
        .setScale(this.skullBaseScale * (1 + mouthOpen * 0.045), this.skullBaseScale * (1 + mouthOpen * 0.13))
        .setAngle(headTilt);
    } else {
      this.skullIcon.setScale(this.skullBaseScale).setAngle(0);
    }

    // Draw pulsing emerald eye blooms directly on both eye sockets + voice-synced articulated jaw cavity
    this.skullFxGfx.clear();
    const eyeOffX = dispW * 0.148;
    const eyeOffY = -dispH * 0.015;
    const eyeRad = Math.max(3.2, dispW * (0.068 + eyePulse * 0.026 + mouthOpen * 0.03));

    for (const dir of [-1, 1]) {
      const ex = sx + dir * eyeOffX;
      const ey = sy + eyeOffY;
      this.skullFxGfx.fillStyle(0x22c55e, 0.38 + eyePulse * 0.35 + mouthOpen * 0.2);
      this.skullFxGfx.fillCircle(ex, ey, eyeRad * 1.85);
      this.skullFxGfx.fillStyle(0x4ade80, 0.72 + eyePulse * 0.28);
      this.skullFxGfx.fillCircle(ex, ey, eyeRad);
      this.skullFxGfx.fillStyle(0xecfdf5, 0.7 + eyePulse * 0.3);
      this.skullFxGfx.fillCircle(ex, ey, eyeRad * 0.42);
    }

    // Articulated jaw cavity strictly synced to live spoken voice amplitude (0 = shut, 1 = wide open)
    if (mouthOpen > 0.07) {
      const jawTopY = sy + dispH * 0.24;
      const jawW = dispW * (0.31 + mouthOpen * 0.07);
      const jawH = dispH * (0.035 + mouthOpen * 0.185);

      // Deep dark mouth opening with bold comic ink outline
      this.skullFxGfx.fillStyle(0x05030a, 0.96);
      this.skullFxGfx.fillRoundedRect(sx - jawW * 0.5, jawTopY, jawW, jawH, 3);
      // Glowing emerald phantom throat glow inside open mouth
      this.skullFxGfx.fillStyle(0x34d399, 0.45 * mouthOpen);
      this.skullFxGfx.fillEllipse(sx, jawTopY + jawH * 0.52, jawW * 0.68, jawH * 0.58);
      // Crisp lower bone mandible bar dropping cleanly as the skull speaks
      const chinY = jawTopY + jawH;
      this.skullFxGfx.fillStyle(0xe2e8f0, 0.95);
      this.skullFxGfx.lineStyle(1.5, 0x090611, 1);
      this.skullFxGfx.fillRoundedRect(sx - jawW * 0.44, chinY - 1.5, jawW * 0.88, Math.max(3, dispH * 0.075), 2);
      this.skullFxGfx.strokeRoundedRect(sx - jawW * 0.44, chinY - 1.5, jawW * 0.88, Math.max(3, dispH * 0.075), 2);
    }

    // 1960s Comic Book speech balloon directly beneath the talking skull
    this.skullSpeechGfx.clear();
    if (this.skullTalkTimer > 0) {
      const fade = Phaser.Math.Clamp(this.skullTalkTimer / 0.35, 0, 1);
      this.skullSpeechTxt.setVisible(true).setAlpha(fade);
      const padX = 16;
      const padY = 6;
      const bw = this.skullSpeechTxt.width + padX * 2;
      const bh = this.skullSpeechTxt.height + padY * 2;
      const cx = this.skullSpeechTxt.x;
      const cy = this.skullSpeechTxt.y;

      this.skullSpeechGfx.fillStyle(0x090611, 0.88 * fade);
      this.skullSpeechGfx.fillRoundedRect(cx - bw / 2 + 3, cy - bh / 2 + 3, bw, bh, 10);
      this.skullSpeechGfx.fillStyle(0xfef3c7, 0.98 * fade);
      this.skullSpeechGfx.lineStyle(3, 0x090611, fade);
      this.skullSpeechGfx.fillRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 10);
      this.skullSpeechGfx.strokeRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 10);
      this.skullSpeechGfx.fillTriangle(
        cx - 7,
        cy - bh / 2 + 2,
        cx + 7,
        cy - bh / 2 + 2,
        cx,
        cy - bh / 2 - 9
      );
      this.skullSpeechGfx.lineBetween(cx - 7, cy - bh / 2, cx, cy - bh / 2 - 9);
      this.skullSpeechGfx.lineBetween(cx + 7, cy - bh / 2, cx, cy - bh / 2 - 9);
    } else {
      this.skullSpeechTxt.setVisible(false);
      this.whisperTxt.setVisible(true);
    }
  }

  public update(time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    const inp = inputManager.poll();

    if (!inp.gamepadConnected) {
      if (!this.paused) {
        this.pauseSelection = 0;
        this.togglePause(true);
      }
      inputManager.resetEdges();
      return;
    }
    if (!this.paused) this.updateSkullAnnouncer(time, dt);
    if (this.switchLoading || this.switchChoice) {
      if (inp.backJustPressed || inp.pauseJustPressed) {
        this.switchChoice = null;
        this.switchFailed = false;
        this.refreshPauseSelection();
      } else if (!this.switchLoading && this.switchChoice) {
        if (inp.leftJustPressed || inp.rightJustPressed) {
          audio.playSfx(this, 'menu_move', 0.5);
          this.browseFighters(inp.leftJustPressed ? -1 : 1);
        } else if (inp.confirmJustPressed) {
          this.changeFighter(this.switchChoice);
        }
      }
      return;
    }

    if (inp.pauseJustPressed && (this.paused || this.roundPhase === 'fighting')) {
      audio.playSfx(this, 'menu_move', 0.5);
      this.togglePause();
      return;
    }

    if (this.paused) {
      if (inp.upJustPressed || inp.downJustPressed) {
        this.pauseSelection = (this.pauseSelection + (inp.downJustPressed ? 1 : 2)) % 3;
        if (this.roundPhase !== 'fighting' && this.pauseSelection === 1) {
          this.pauseSelection = inp.downJustPressed ? 2 : 0;
        }
        audio.playSfx(this, 'menu_move', 0.5);
        this.refreshPauseSelection();
      } else if (this.pauseSelection === 1 && (inp.leftJustPressed || inp.rightJustPressed)) {
        this.browseFighters(inp.leftJustPressed ? -1 : 1);
      } else if (inp.confirmJustPressed) {
        if (this.pauseSelection === 0) {
          this.togglePause(false);
        } else if (this.pauseSelection === 1) {
          this.browseFighters(0);
        } else {
          this.scene.start('MenuScene');
        }
      } else if (inp.backJustPressed) {
        this.togglePause(false);
      }
      return;
    }

    this.updateDialogue();
    this.stepSimulation(dt, inp);
  }

  public stepSimulation(dt: number, inp = inputManager.poll()): void {
    // Keep living background atmosphere animating smoothly
    this.atmosphere?.update(dt);

    // Hit-stop freeze frames for crisp impact crunch
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= dt;
      return;
    }

    // Smooth HP trails
    this.p1.displayHp = Phaser.Math.Linear(this.p1.displayHp, this.p1.hp, Math.min(1, dt * 8));
    this.p2.displayHp = Phaser.Math.Linear(this.p2.displayHp, this.p2.hp, Math.min(1, dt * 8));

    // Update popups
    for (let i = this.popups.length - 1; i >= 0; i--) {
      const p = this.popups[i];
      p.life -= dt;
      p.txt.y += p.vy * dt;
      p.txt.setAlpha(Phaser.Math.Clamp(p.life / 0.35, 0, 1));
      if (p.life <= 0) {
        p.txt.destroy();
        this.popups.splice(i, 1);
      }
    }

    // Update separate Ivory "Chute giratório!" caption layer
    if (this.ivoryCaptionTimer > 0) {
      this.ivoryCaptionTimer = Math.max(0, this.ivoryCaptionTimer - dt);
      const a = Phaser.Math.Clamp(this.ivoryCaptionTimer / 0.3, 0, 1);
      this.ivoryCaptionBg?.setVisible(this.ivoryCaptionTimer > 0).setAlpha(0.88 * a);
      this.ivoryCaptionTxt?.setVisible(this.ivoryCaptionTimer > 0).setAlpha(a);
    }

    if (this.roundPhase === 'round_end') {
      this.roundEndTimer = Math.max(0, this.roundEndTimer - dt);
      // Settle any walking/blocking/crouching winner cleanly to idle with zero floor slide during round_end
      for (const f of [this.p1, this.p2]) {
        if (
          f.state === 'walk_fwd' ||
          f.state === 'walk_back' ||
          f.state === 'crouch' ||
          f.state === 'evade'
        ) {
          f.state = 'idle';
          f.vx = 0;
        } else if (f.state === 'idle' && f.y >= 0) {
          f.vx = 0;
        }
      }
      const prevDx = this.p2.x - this.p1.x;
      const wasVertOverlap = Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP;
      const p1PrevX = this.p1.x;
      const p2PrevX = this.p2.x;
      this.updateFighterPhysics(this.p1, dt);
      this.updateFighterPhysics(this.p2, dt);
      this.resolveFighterPushbox(prevDx, wasVertOverlap);
      this.p1.actualVx = dt > 0 ? (this.p1.x - p1PrevX) / dt : 0;
      this.p2.actualVx = dt > 0 ? (this.p2.x - p2PrevX) / dt : 0;
      this.updateWalkCadence(this.p1, dt);
      this.updateWalkCadence(this.p2, dt);
      this.syncFighterSprites();
      this.updateAndDrawIceAndShockEffects(dt);
      this.refreshHudBars();
      this.syncWindowState();

      // If a win announcement was queued behind a previous voice (e.g., intro or fighter callout),
      // wait for the previous voice to finish (with safety timeout) before speaking the win line.
      if (this.pendingWinVoice) {
        const prevSpeaking = audio.isAnyVoicePlaying();
        if (prevSpeaking && this.voiceWaitElapsed < 3.5) {
          this.voiceWaitElapsed += dt;
          return;
        }
        const pending = this.pendingWinVoice;
        this.pendingWinVoice = null;
        this.voiceWaitElapsed = 0;
        const talkDur = this.triggerSkullAnnouncement(pending.line, pending.minWait, pending.voiceKey);
        this.roundEndTimer = Math.max(pending.minWait, talkDur);
        return;
      }

      if (this.roundEndTimer <= 0) {
        const voiceStillPlaying = audio.isAnyVoicePlaying();
        if (voiceStillPlaying && this.voiceWaitElapsed < 5.5) {
          this.voiceWaitElapsed += dt;
          return;
        }
        this.advanceAfterRound();
      }
      return;
    }

    // Both players meet low at the pé do berimbau. A command breaks the
    // opening early and is immediately honored, including a one-frame tap.
    if (this.openingTime > 0) {
      const ready = inp.left || inp.right || inp.down || inp.jumpJustPressed ||
        inp.kickJustPressed || inp.comboJustPressed >= 0 || inp.evadeJustPressed || inp.feintJustPressed;
      this.openingTime = ready ? 0 : Math.max(0, this.openingTime - dt);
      if (this.openingTime > 0) {
        this.syncFighterSprites();
        this.refreshHudBars();
        return;
      }
    }
    this.gingaClock += dt;
    this.gingaMarker.setX(this.viewW * 0.5 + Math.sin(this.gingaClock * Math.PI / 0.78) * 94)
      .setAlpha(0.68 - 0.32 * this.gingaBeat);

    // Auto-face each other when not locked in attack, evade, or knockdown
    if (
      this.p1.state !== 'kick' &&
      this.p1.state !== 'evade' &&
      this.p1.state !== 'knockdown'
    ) {
      this.p1.facing = this.p2.x >= this.p1.x ? 1 : -1;
    }
    if (
      this.p2.state !== 'kick' &&
      this.p2.state !== 'evade' &&
      this.p2.state !== 'knockdown'
    ) {
      this.p2.facing = this.p1.x >= this.p2.x ? 1 : -1;
    }

    // Handle Player 1 Input
    this.applyFighterControls(
      this.p1,
      {
        left: inp.left,
        right: inp.right,
        down: inp.down,
        jumpJustPressed: inp.jumpJustPressed,
        kickHeld: inp.kick,
        kickJustPressed: inp.kickJustPressed,
        comboJustPressed: inp.comboJustPressed,
        evadeJustPressed: inp.evadeJustPressed,
        feintJustPressed: inp.feintJustPressed,
      },
      dt
    );

    // Handle AI Opponent
    const aiCmd = this.computeAiCommand(dt);
    this.applyFighterControls(this.p2, aiCmd, dt);

    // Record pre-physics relative side & vertical band so grounded fighters can never cross through each other
    const prevDx = this.p2.x - this.p1.x;
    const wasVertOverlap = Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP;
    const p1PrevX = this.p1.x;
    const p2PrevX = this.p2.x;

    // Physics & state updates
    this.updateFighterPhysics(this.p1, dt);
    this.updateFighterPhysics(this.p2, dt);

    // Enforce solid fighter-to-fighter pushbox separation every frame (including corners, landings, knockdown & spin kicks)
    this.resolveFighterPushbox(prevDx, wasVertOverlap);

    // Measure true post-collision ground velocity and advance walk animations in lockstep with real floor travel
    this.p1.actualVx = dt > 0 ? (this.p1.x - p1PrevX) / dt : 0;
    this.p2.actualVx = dt > 0 ? (this.p2.x - p2PrevX) / dt : 0;
    this.updateWalkCadence(this.p1, dt);
    this.updateWalkCadence(this.p2, dt);

    // Check Power Move & 3-Hit Kicking Combo Hitboxes
    this.checkKickHit(this.p1, this.p2);
    this.checkKickHit(this.p2, this.p1);

    // Re-enforce strict pushbox separation after hit reactions/knockdowns so bodies can never overlap
    this.resolveFighterPushbox(this.p2.x - this.p1.x, Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP);

    // Update Periodic Stage Electrical Hazard
    this.updateElectricalHazard(dt);

    // Subtle seamless corridor parallax so the endless castle wall & foreground floor shift with true 2.5D depth
    const midX = (this.p1.x + this.p2.x) * 0.5;
    const corridorScroll = (midX - ARENA_W * 0.5) * 0.16;
    this.atmosphere?.setScroll(corridorScroll);
    if (this.bgImg) {
      this.bgImg.x = this.viewW * 0.5 - corridorScroll * 0.42;
    }
    if (this.floorDeckTile) {
      this.floorDeckTile.tilePositionX = corridorScroll * 0.95;
    }

    if (this.floorEtchImg) {
      const etchScrollFactor =
        this.stageDef.id === KEISHA_STAGE_ID || this.stageDef.id === CAMI_STAGE_ID ? 0.42 : 0.95;
      this.floorEtchImg.x = this.floorEtchBaseX - corridorScroll * etchScrollFactor;
    }

    // Render everything
    this.syncFighterSprites();
    this.updateAndDrawIceAndShockEffects(dt);
    this.drawStageHazard();
    this.refreshHudBars();
    this.syncWindowState();
  }

  private getFighterPushHalfWidth(f: FighterEntity): number {
    // Size pushbox from actual rendered body width so fighters never visually overlap at any viewport aspect ratio,
    // while staying comfortably inside KICK_REACH (244) and SWORD_REACH (256) when standing chest-to-chest.
    const bodyHalfPx = isAnkhara(f.def.id) ? 66 : isWinterTwin(f.def.id) ? 64 : 62;
    const visualHalfLogical =
      bodyHalfPx * this.getFighterScale() * (ARENA_W / Math.max(1, this.viewW));
    const baseHalf = Phaser.Math.Clamp(visualHalfLogical, 94, 108);
    // Prone knocked-down bodies occupy more horizontal floor space so standing fighters never step onto them
    return f.state === 'knockdown' ? baseHalf + 36 : baseHalf;
  }

  private resolveFighterPushbox(prevDx: number, wasVertOverlap: boolean): void {
    const minSep = this.getFighterPushHalfWidth(this.p1) + this.getFighterPushHalfWidth(this.p2);
    const nowVertOverlap = Math.abs(this.p1.y - this.p2.y) < PUSHBOX_VERT_OVERLAP;
    if (!nowVertOverlap) return;

    const p1MinX = this.p1.state === 'knockdown' ? ARENA_LEFT + 40 : ARENA_LEFT;
    const p1MaxX = this.p1.state === 'knockdown' ? ARENA_RIGHT - 40 : ARENA_RIGHT;
    const p2MinX = this.p2.state === 'knockdown' ? ARENA_LEFT + 40 : ARENA_LEFT;
    const p2MaxX = this.p2.state === 'knockdown' ? ARENA_RIGHT - 40 : ARENA_RIGHT;

    // Driving aerial/spin/cartwheel kicks push opponents cleanly without crossing over
    const p1DrivingSpin =
      (isWinterTwin(this.p1.def.id) || isAnkhara(this.p1.def.id) || isAmber(this.p1.def.id)) &&
      this.p1.state === 'kick';
    const p2DrivingSpin =
      (isWinterTwin(this.p2.def.id) || isAnkhara(this.p2.def.id) || isAmber(this.p2.def.id)) &&
      this.p2.state === 'kick';

    if (p1DrivingSpin !== p2DrivingSpin) {
      const spinner = p1DrivingSpin ? this.p1 : this.p2;
      const other = p1DrivingSpin ? this.p2 : this.p1;
      const spinnerMinX = p1DrivingSpin ? p1MinX : p2MinX;
      const spinnerMaxX = p1DrivingSpin ? p1MaxX : p2MaxX;
      const otherMinX = p1DrivingSpin ? p2MinX : p1MinX;
      const otherMaxX = p1DrivingSpin ? p2MaxX : p1MaxX;
      const dir = isAnkhara(spinner.def.id)
        ? spinner.ankharaAttackFacing
        : isAmber(spinner.def.id)
          ? spinner.amberKickFacing
          : spinner.hollyAttackFacing;
      const relX = (other.x - spinner.x) * dir;
      if (relX < minSep && relX > -110) {
        other.x = Phaser.Math.Clamp(spinner.x + dir * minSep, otherMinX, otherMaxX);
        spinner.x = Phaser.Math.Clamp(other.x - dir * minSep, spinnerMinX, spinnerMaxX);
        return;
      }
    }

    // Preserve previous left/right side whenever fighters were already vertically overlapping so they can NEVER pass through each other
    const curDx = this.p2.x - this.p1.x;
    let dir: 1 | -1;
    if (wasVertOverlap && Math.abs(prevDx) > 0.5) {
      dir = prevDx >= 0 ? 1 : -1;
    } else if (Math.abs(curDx) > 1) {
      dir = curDx >= 0 ? 1 : -1;
    } else if (Math.abs(prevDx) > 0.5) {
      dir = prevDx >= 0 ? 1 : -1;
    } else {
      dir = this.p1.facing;
    }

    const signedSep = (this.p2.x - this.p1.x) * dir;
    if (signedSep >= minSep) return;

    const overlap = minSep - signedSep;
    const p1Immobile = this.p1.state === 'knockdown';
    const p2Immobile = this.p2.state === 'knockdown';

    if (p1Immobile && !p2Immobile) {
      this.p2.x = Phaser.Math.Clamp(this.p2.x + dir * overlap, p2MinX, p2MaxX);
    } else if (p2Immobile && !p1Immobile) {
      this.p1.x = Phaser.Math.Clamp(this.p1.x - dir * overlap, p1MinX, p1MaxX);
    } else {
      const half = overlap * 0.5;
      this.p1.x = Phaser.Math.Clamp(this.p1.x - dir * half, p1MinX, p1MaxX);
      this.p2.x = Phaser.Math.Clamp(this.p2.x + dir * half, p2MinX, p2MaxX);
    }

    // Corner-aware residual push: if one fighter hit the arena wall, push the other out by the full remaining overlap
    const rem = minSep - (this.p2.x - this.p1.x) * dir;
    if (rem > 0.01) {
      const p2AtWall = (dir === 1 && this.p2.x >= p2MaxX - 0.5) || (dir === -1 && this.p2.x <= p2MinX + 0.5);
      const p1AtWall = (dir === 1 && this.p1.x <= p1MinX + 0.5) || (dir === -1 && this.p1.x >= p1MaxX - 0.5);
      if (p2AtWall && !p1AtWall) {
        this.p1.x = Phaser.Math.Clamp(this.p1.x - dir * rem, p1MinX, p1MaxX);
        if (this.p1.vx * dir > 0) this.p1.vx = 0;
      } else if (p1AtWall && !p2AtWall) {
        this.p2.x = Phaser.Math.Clamp(this.p2.x + dir * rem, p2MinX, p2MaxX);
        if (this.p2.vx * dir < 0) this.p2.vx = 0;
      } else {
        this.p1.x = Phaser.Math.Clamp(this.p1.x - dir * rem * 0.5, p1MinX, p1MaxX);
        this.p2.x = Phaser.Math.Clamp(this.p2.x + dir * rem * 0.5, p2MinX, p2MaxX);
      }
    }
  }

  private updateWalkCadence(f: FighterEntity, dt: number): void {
    if (f.state === 'walk_fwd' || f.state === 'walk_back') {
      const movedDist = Math.abs(f.actualVx) * dt;
      if (Math.abs(f.actualVx) >= 12) {
        // 8 walk-cycle units per full 2-step stride (WALK_STRIDE_LOGICAL) so feet never skate on the floor!
        f.walkCycle += (movedDist / WALK_STRIDE_LOGICAL) * 8;
      }
    } else {
      f.walkCycle = 0;
      f.lastWalkStepInt = 0;
    }
  }

  private getWinterAttackStep(
    fighterId: number,
    elapsedMs: number
  ): { index: number; step: HollyAttackStep; totalMs: number } {
    const timeline = fighterId === IVORY_FIGHTER_ID ? IVORY_ATTACK_TIMELINE : HOLLY_ATTACK_TIMELINE;
    const totalMs = fighterId === IVORY_FIGHTER_ID ? IVORY_ATTACK_TOTAL_MS : HOLLY_ATTACK_TOTAL_MS;
    let acc = 0;
    for (let i = 0; i < timeline.length; i++) {
      acc += timeline[i].durationMs;
      if (elapsedMs < acc) {
        return { index: i, step: timeline[i], totalMs };
      }
    }
    const lastIdx = timeline.length - 1;
    return { index: lastIdx, step: timeline[lastIdx], totalMs };
  }

  private applyGroundedVx(f: FighterEntity, targetVx: number, dt: number): void {
    // Only Frosted Ballroom (Hall 13) has icy low-traction physics for non-twins;
    // all other stages (and Holly/Ivory everywhere) have crisp, zero-slide grounded traction!
    const onIce = this.stageDef.id === HOLLY_STAGE_ID && !isWinterTwin(f.def.id);
    if (onIce) {
      const rate = targetVx === 0 ? 5.5 : 8.5;
      f.vx = Phaser.Math.Linear(f.vx, targetVx, Math.min(1, dt * rate));
      if (targetVx === 0 && Math.abs(f.vx) < 6) {
        f.vx = 0;
      }
    } else {
      f.vx = targetVx;
    }
  }

  private chainIvorySpinCycle(f: FighterEntity): void {
    f.ivoryChainQueued = false;
    f.ivoryChainCount++;
    const opponent = f.isPlayer ? this.p2 : this.p1;
    if (Math.abs(opponent.x - f.x) > 12) {
      f.hollyAttackFacing = opponent.x >= f.x ? 1 : -1;
      f.facing = f.hollyAttackFacing;
    }
    f.hollyAttackElapsedMs = IVORY_LAUNCH_END_MS;
    f.hollyStrikeConsumed = [false, false, false];
    f.hollyLastStepIdx = -1;
    f.kickStepDuration = (IVORY_ATTACK_TOTAL_MS - IVORY_LAUNCH_END_MS) / 1000;
    f.stateTimer = f.kickStepDuration;
    audio.playSfx(this, 'ivory_snow_wind', 0.82, Math.min(1.3, 1.12 + f.ivoryChainCount * 0.04));
    this.spawnPopup(f.x, f.y - 225, 'SPIN CHAIN!', '#7dd3fc', 1.04);
  }

  private spawnCyberSparks(
    x: number,
    y: number,
    count: number,
    primaryColor: number,
    dir: 1 | -1 | 0 = 0
  ): void {
    const palette = [primaryColor, 0x00f5ff, 0xf97316, 0xffffff];
    for (let i = 0; i < count; i++) {
      if (this.cyberSparks.length >= 90) {
        this.cyberSparks.shift();
      }
      const baseAngle =
        dir === 0
          ? Phaser.Math.FloatBetween(-Math.PI, 0)
          : dir === 1
            ? Phaser.Math.FloatBetween(-Math.PI * 0.45, Math.PI * 0.25)
            : Phaser.Math.FloatBetween(Math.PI * 0.75, Math.PI * 1.45);
      const spd = Phaser.Math.FloatBetween(180, 520);
      const maxLife = Phaser.Math.FloatBetween(0.14, 0.34);
      this.cyberSparks.push({
        x: x + Phaser.Math.FloatBetween(-16, 16),
        y: y + Phaser.Math.FloatBetween(-16, 16),
        vx: Math.cos(baseAngle) * spd,
        vy: Math.sin(baseAngle) * spd - Phaser.Math.FloatBetween(40, 140),
        len: Phaser.Math.FloatBetween(8, 22),
        life: maxLife,
        maxLife,
        color: palette[i % palette.length],
      });
    }
  }

  private startKickCombo(f: FighterEntity, comboIdx: number): void {
    const style = getFighterComboStyle(f.def.id, comboIdx, 0);
    f.state = 'kick';
    f.activeKickCombo = style.index;
    f.kickComboStep = 0;
    f.kickStepHasHit = false;
    f.kickHitsLanded = 0;
    f.kickComboDamage = 0;
    f.hollyLandTimer = 0;
    f.hollyCrouchLevel = 0;
    f.ankharaCrouchLevel = 0;
    f.kickStepDuration = style.stepDurations[0];
    f.stateTimer = style.stepDurations[0];
    f.vx = f.facing * Math.round(Math.max(76, f.def.kickLunge) * style.lungeMult);
    const rate = 0.96 + style.index * 0.05;
    audio.playSfx(this, 'kick_whoosh', 0.68, rate);
    const sparkY = style.lowSweep ? f.y - 34 : f.y - 120;
    this.spawnCyberSparks(f.x + f.facing * 24, sparkY, 6, style.color, f.facing);
  }

  private startEvade(f: FighterEntity, dir: 1 | -1): void {
    f.state = 'evade';
    f.stateTimer = EVADE_DURATION;
    f.evadeCooldown = EVADE_COOLDOWN;
    f.evadeDir = dir;
    f.activeKickCombo = null;
    f.kickComboStep = 0;
    f.kickStepHasHit = true;
    f.ivoryChainQueued = false;
    f.ankharaChainQueued = false;
    f.amberChainQueued = false;
    f.hollyLandTimer = 0;
    f.hollyCrouchLevel = 0;
    f.ankharaCrouchLevel = 0;
    f.y = 0;
    f.vy = 0;
    f.vx = dir * EVADE_SPEED;
    audio.playSfx(this, 'kick_whoosh', 0.62, 1.32);
    this.spawnCyberSparks(f.x, f.y - 95, 8, 0x38bdf8, -dir as 1 | -1);
    const charHLogical = (212 * this.getFighterScale()) / Math.max(0.01, this.unitScale);
    this.spawnPopup(f.x, f.y - charHLogical * 0.88, f.role ? 'ROLÊ!' : 'ESQUIVA!', '#38bdf8', 0.96);
  }

  private applyFighterControls(
    f: FighterEntity,
    cmd: {
      left: boolean;
      right: boolean;
      down: boolean;
      jumpJustPressed: boolean;
      kickHeld?: boolean;
      kickJustPressed: boolean;
      comboJustPressed?: number;
      evadeJustPressed?: boolean;
      feintJustPressed?: boolean;
    },
    dt = 1 / 60
  ): void {
    // Allow Ivory ("Frost Heel") to press Power Move near the end of her spin to chain!
    if (
      f.state === 'kick' &&
      f.activeKickCombo === null &&
      f.def.id === IVORY_FIGHTER_ID &&
      cmd.kickJustPressed &&
      f.ivoryChainCount < IVORY_MAX_EXTRA_CHAINS &&
      f.hollyAttackElapsedMs >= IVORY_CHAIN_WINDOW_START_MS
    ) {
      f.ivoryChainQueued = true;
      if (f.hollyAttackElapsedMs >= IVORY_SPIN_END_MS) {
        this.chainIvorySpinCycle(f);
      }
      return;
    }

    // Allow Ankhara ("Capoeira Roda Mestre") to chain her inverted helicopter Power Move with rapid A taps!
    if (
      f.state === 'kick' &&
      f.activeKickCombo === null &&
      isAnkhara(f.def.id) &&
      cmd.kickJustPressed &&
      (f.ankharaAttackPhase === 'spin' ||
        f.ankharaAttackPhase === 'land' ||
        (f.ankharaAttackPhase === 'launch' && f.ankharaPhaseElapsedMs >= 25))
    ) {
      f.ankharaChainQueued = true;
      if (f.ankharaAttackPhase === 'land') {
        f.ankharaAttackPhase = 'spin';
        f.ankharaPhaseElapsedMs = 0;
        f.ankharaSpinCount++;
        f.ankharaSpinHitConsumed = false;
        f.ankharaChainQueued = false;
        const rate = Math.min(1.36, 1.0 + Math.min(8, f.ankharaSpinCount) * 0.045);
        audio.playSfx(this, 'kick_whoosh', 0.72, rate);
      }
      return;
    }

    // Allow Amber Brawler to chain her cartwheel Power Move with rapid A taps!
    if (
      f.state === 'kick' &&
      f.activeKickCombo === null &&
      isAmber(f.def.id) &&
      cmd.kickJustPressed &&
      f.amberKickElapsedMs >= 40
    ) {
      f.amberChainQueued = true;
      return;
    }

    // A clean slip earns an early exit from recovery. It never adds damage.
    const striking = cmd.kickJustPressed || (cmd.comboJustPressed ?? -1) >= 0;
    if (striking && f.counterWindow > 0 && (f.state === 'evade' || f.state === 'crouch' || f.state === 'idle')) {
      if (f.state === 'evade') {
        f.state = 'idle';
        f.stateTimer = 0;
        f.vx = 0;
        f.facing = (f.isPlayer ? this.p2.x : this.p1.x) >= f.x ? 1 : -1;
      }
      f.kickCooldown = f.counterWindow = 0;
      this.spawnPopup(f.x, f.y - 195, 'CONTRA!', '#ffce53', 1);
    }

    // LB escapes hitstun too. Down + LB enters a grounded rolê.
    if (
      cmd.evadeJustPressed &&
      f.evadeCooldown <= 0 &&
      f.y >= 0 &&
      f.state !== 'knockdown' &&
      f.state !== 'electrocute' &&
      f.state !== 'evade' &&
      f.state !== 'kick'
    ) {
      const evadeDir: 1 | -1 = cmd.left && !cmd.right ? -1 : cmd.right && !cmd.left ? 1 : (-f.facing as 1 | -1);
      f.feintTimer = f.counterWindow = 0;
      f.role = cmd.down;
      this.startEvade(f, evadeDir);
      return;
    }

    if (
      f.state === 'hit' ||
      f.state === 'evade' ||
      f.state === 'electrocute' ||
      f.state === 'knockdown' ||
      f.state === 'kick'
    ) {
      return;
    }

    const isHolly = isWinterTwin(f.def.id);
    const isAnk = isAnkhara(f.def.id);
    const moveSpd = isHolly ? MOVE_SPEED * HOLLY_SPEED_MULT : MOVE_SPEED;
    const backSpd = isHolly ? BACK_SPEED * HOLLY_SPEED_MULT : BACK_SPEED;
    const grounded = f.y >= 0;

    // Airborne: kicking strictly disabled while airborne
    if (!grounded) {
      if (cmd.left && !cmd.right) f.vx = -moveSpd * 0.86;
      else if (cmd.right && !cmd.left) f.vx = moveSpd * 0.86;
      else f.vx *= 0.94;
      return;
    }

    // A short false entry (finta) draws a reaction but has no strike box.
    // The retreat can be interrupted with any attack, jump or esquiva.
    if (cmd.feintJustPressed && f.feintCooldown <= 0 && !striking && !cmd.jumpJustPressed) {
      f.feintTimer = 0.28;
      f.feintCooldown = 0.72;
      if (f.isPlayer) this.aiDecisionTimer = Math.min(this.aiDecisionTimer, 0.06);
    }
    if (striking || cmd.jumpJustPressed) f.feintTimer = 0;
    if (f.feintTimer > 0) {
      f.state = 'crouch';
      this.applyGroundedVx(f, f.facing * (f.feintTimer > 0.16 ? 195 : -145), dt);
      return;
    }

    // Grounded 3-hit combinations
    const comboIdx = cmd.comboJustPressed ?? -1;
    if (comboIdx >= 0 && f.kickCooldown <= 0) {
      this.startKickCombo(f, comboIdx);
      return;
    }

    // Grounded: A / Space / J = POWER MOVE (each fighter's original signature kick!)
    if (cmd.kickJustPressed && f.kickCooldown <= 0) {
      if (isAmber(f.def.id)) {
        const continueAmberCombo = f.amberComboWindowTimer > 0 && f.kickHitsLanded > 0;
        this.startAmberCartwheel(f, continueAmberCombo);
        return;
      }

      const continueIvoryCombo =
        f.def.id === IVORY_FIGHTER_ID &&
        f.ivoryComboWindowTimer > 0 &&
        f.kickHitsLanded > 0 &&
        f.ivoryChainCount < IVORY_MAX_EXTRA_CHAINS;

      f.state = 'kick';
      f.activeKickCombo = null;
      f.kickComboStep = 0;
      f.kickStepHasHit = false;
      if (!continueIvoryCombo) {
        f.kickHitsLanded = 0;
        f.kickComboDamage = 0;
        f.ivoryChainCount = 0;
      } else {
        f.ivoryChainCount++;
      }
      f.ivoryChainQueued = false;
      f.ivoryComboWindowTimer = 0;
      f.hollyLandTimer = 0;
      f.hollyCrouchLevel = 0;
      f.ankharaCrouchLevel = 0;

      if (isAnk) {
        f.ankharaAttackFacing = f.facing;
        f.ankharaAttackPhase = 'launch';
        f.ankharaPhaseElapsedMs = 0;
        f.ankharaSpinCount = 0;
        f.ankharaSpinHitConsumed = false;
        f.ankharaChainQueued = false;
        f.kickStepDuration = (ANKHARA_LAUNCH_MS + ANKHARA_SPIN_MS + ANKHARA_LAND_MS) / 1000;
        f.stateTimer = f.kickStepDuration;
        f.vx = f.facing * 170;
        audio.playSfx(this, 'kick_whoosh', 0.72, 1.06);
        return;
      }

      if (isHolly) {
        const isIvory = f.def.id === IVORY_FIGHTER_ID;
        const totalMs = isIvory ? IVORY_ATTACK_TOTAL_MS : HOLLY_ATTACK_TOTAL_MS;
        f.hollyAttackFacing = f.facing;
        f.hollyAttackElapsedMs = 0;
        f.hollyStrikeConsumed = Array.from({ length: isIvory ? 3 : HOLLY_SPIN_HIT_COUNT }, () => false);
        f.hollyLastStepIdx = -1;
        f.kickStepDuration = totalMs / 1000;
        f.stateTimer = totalMs / 1000;
        f.vx = 0;
        if (isIvory) {
          this.triggerIvoryChuteVoiceAndCaption();
        } else {
          audio.playSfx(this, 'ivory_snow_wind', 0.72, 1.06);
        }
        return;
      }

      if (isRuby(f.def.id)) {
        f.rubyKickFacing = f.facing;
        f.rubyKickElapsedMs = 0;
        f.rubyStrikeConsumed = [false, false, false];
        f.rubyLastStepIdx = -1;
        f.kickStepDuration = RUBY_KICK_TOTAL_MS / 1000;
        f.stateTimer = f.kickStepDuration;
        f.vx = f.facing * 100;
        this.spawnRubyKickGlitter(f, 12, false);
        audio.playSfx(this, 'kick_whoosh', 0.65, Phaser.Math.FloatBetween(0.98, 1.08));
        return;
      }

      const sigKick = getSignatureKickConfig(f.def.id);
      if (sigKick) {
        f.sigKickFacing = f.facing;
        f.sigKickElapsedMs = 0;
        f.sigStrikeConsumed = [false, false, false];
        f.sigLastStepIdx = -1;
        f.kickStepDuration = sigKick.totalMs / 1000;
        f.stateTimer = f.kickStepDuration;
        f.vx = f.facing * (sigKick.timeline[0]?.vx ?? 120);
        this.spawnSignatureKickFx(f, sigKick, false);
        audio.playSfx(this, 'kick_whoosh', 0.66, Phaser.Math.FloatBetween(0.96, 1.08));
        return;
      }

      f.kickStepDuration = KICK_STEP_DURATION;
      f.stateTimer = KICK_STEP_DURATION;
      f.vx = f.facing * Math.round(f.def.kickLunge * 1.45);
      audio.playSfx(this, 'kick_whoosh', 0.65, Phaser.Math.FloatBetween(0.96, 1.04));
      return;
    }

    // Grounded: Heroic High Evasive Jump
    if (cmd.jumpJustPressed) {
      f.state = 'jump';
      f.vy = JUMP_VEL;
      f.y = -1;
      f.hollyLandTimer = 0;
      f.hollyCrouchLevel = 0;
      audio.playSfx(this, 'jump', 0.45);
      return;
    }

    // Grounded: Evasive Crouch (Down / D-Pad Down)
    if (cmd.down) {
      f.state = 'crouch';
      f.hollyLandTimer = 0;
      this.applyGroundedVx(f, 0, dt);
      return;
    }

    // Grounded ginga transfers weight from the back foot to the front.
    // Advance and withdrawal have opposite accents. Steps remain distance driven.
    const pulse = 0.24 * this.gingaBeat;
    const advance = moveSpd * (1 + pulse);
    const withdraw = backSpd * (1 - pulse);
    if (cmd.left && !cmd.right) {
      const movingForward = f.facing === -1;
      this.applyGroundedVx(f, movingForward ? -advance : -withdraw, dt);
      f.state = movingForward ? 'walk_fwd' : 'walk_back';
      f.hollyLandTimer = 0;
    } else if (cmd.right && !cmd.left) {
      const movingForward = f.facing === 1;
      this.applyGroundedVx(f, movingForward ? advance : withdraw, dt);
      f.state = movingForward ? 'walk_fwd' : 'walk_back';
      f.hollyLandTimer = 0;
    } else {
      this.applyGroundedVx(f, 0, dt);
      f.state = 'idle';
    }
  }

  private computeAiCommand(dt: number): {
    left: boolean;
    right: boolean;
    down: boolean;
    jumpJustPressed: boolean;
    kickJustPressed: boolean;
    comboJustPressed: number;
    evadeJustPressed: boolean;
  } {
    const isEasy = this.run.difficulty === 'easy';
    const stageFactor = Math.min(1, this.run.fightIndex / Math.max(1, this.totalFights - 1));
    const reactionWindow = isEasy ? 0.42 - stageFactor * 0.08 : 0.22 - stageFactor * 0.07;

    // Evade active/telegraphed ceiling shock if standing inside its strike lane
    if (
      (this.hazard.phase === 'telegraph' || this.hazard.phase === 'active') &&
      Math.abs(this.p2.x - this.hazard.x) < this.hazard.halfWidth + 28 &&
      this.p2.y >= 0
    ) {
      const moveLeft = this.p2.x <= this.hazard.x && this.p2.x > ARENA_LEFT + 90;
      const shouldEvade = this.p2.evadeCooldown <= 0 && Math.random() < (isEasy ? 0.04 : 0.14);
      return {
        left: moveLeft,
        right: !moveLeft,
        down: false,
        jumpJustPressed: !shouldEvade && Math.random() < (isEasy ? 0.03 : 0.08),
        kickJustPressed: false,
        comboJustPressed: -1,
        evadeJustPressed: shouldEvade,
      };
    }

    const dist = Math.abs(this.p2.x - this.p1.x);
    this.aiDecisionTimer -= dt;

    if (this.aiDecisionTimer <= 0) {
      this.aiDecisionTimer = Phaser.Math.FloatBetween(reactionWindow, reactionWindow + 0.28);
      const r = Math.random();

      if ((this.p1.state === 'kick' || this.p1.feintTimer > 0) && dist < KICK_REACH + 35) {
        const evadeChance = isEasy ? 0.08 : 0.18 + stageFactor * 0.12;
        if (r < evadeChance && this.p2.evadeCooldown <= 0) {
          this.aiIntent = 'evade';
        } else {
          this.aiIntent = 'retreat';
        }
      } else if (dist > KICK_REACH - 10) {
        this.aiIntent = r < 0.76 ? 'approach' : r < 0.9 ? 'idle' : 'jump';
      } else {
        const attackChance = isEasy ? 0.38 : 0.62 + stageFactor * 0.12;
        if (r < attackChance * 0.45) {
          this.aiIntent = 'kick'; // Power Move
        } else if (r < attackChance) {
          this.aiIntent = 'combo'; // One of the 4 3-hit kicking combos
          this.aiComboChoice = Phaser.Math.Between(0, KICK_COMBO_STYLES.length - 1);
        } else if (r < attackChance + 0.16 && this.p2.evadeCooldown <= 0) {
          this.aiIntent = 'evade';
        } else if (r < attackChance + 0.30) {
          this.aiIntent = 'retreat';
        } else {
          this.aiIntent = 'idle';
        }
      }
    }

    const toPlayerLeft = this.p1.x < this.p2.x;
    let left = false;
    let right = false;
    let jumpJustPressed = false;
    let kickJustPressed = false;
    let comboJustPressed = -1;
    let evadeJustPressed = false;

    if (this.aiIntent === 'approach') {
      const minComfortDist =
        this.getFighterPushHalfWidth(this.p1) + this.getFighterPushHalfWidth(this.p2) + 10;
      if (dist > minComfortDist) {
        left = toPlayerLeft;
        right = !toPlayerLeft;
      }
    } else if (this.aiIntent === 'retreat') {
      left = !toPlayerLeft;
      right = toPlayerLeft;
    } else if (this.aiIntent === 'kick') {
      kickJustPressed = true;
      this.aiIntent = 'idle';
    } else if (this.aiIntent === 'combo') {
      comboJustPressed = this.aiComboChoice;
      this.aiIntent = 'idle';
    } else if (this.aiIntent === 'evade') {
      evadeJustPressed = true;
      this.aiIntent = 'idle';
    } else if (this.aiIntent === 'jump') {
      jumpJustPressed = true;
      this.aiIntent = 'approach';
    }

    const down = evadeJustPressed && this.gingaBeat < 0;
    return { left, right, down, jumpJustPressed, kickJustPressed, comboJustPressed, evadeJustPressed };
  }

  private updateFighterPhysics(f: FighterEntity, dt: number): void {
    f.feintTimer = f.state === 'crouch' ? Math.max(0, f.feintTimer - dt) : 0;
    f.feintCooldown = Math.max(0, f.feintCooldown - dt);
    f.counterWindow = Math.max(0, f.counterWindow - dt);
    const walking = f.state === 'walk_fwd' || f.state === 'walk_back';
    // Sink into the low guard at each transfer, without changing airborne poses.
    const low = walking &&
      (f.state === 'walk_fwd' ? this.gingaBeat < -0.72 : this.gingaBeat > 0.72);
    f.weightShift = low ? f.weightShift + dt : 0;
    if (f.kickCooldown > 0) f.kickCooldown = Math.max(0, f.kickCooldown - dt);
    if (f.flashTimer > 0) f.flashTimer = Math.max(0, f.flashTimer - dt);
    if (f.evadeCooldown > 0) f.evadeCooldown = Math.max(0, f.evadeCooldown - dt);
    if (f.ivoryComboWindowTimer > 0) {
      f.ivoryComboWindowTimer = Math.max(0, f.ivoryComboWindowTimer - dt);
    }
    if (f.amberComboWindowTimer > 0) {
      f.amberComboWindowTimer = Math.max(0, f.amberComboWindowTimer - dt);
    }

    // Update instant stage comment speech bubble timers
    if (f.commentDelay > 0) {
      f.commentDelay = Math.max(0, f.commentDelay - dt);
    } else if (f.commentTimer > 0) {
      f.commentTimer = Math.max(0, f.commentTimer - dt);
    }
    if (f.rivalryCalloutCooldown > 0) {
      f.rivalryCalloutCooldown = Math.max(0, f.rivalryCalloutCooldown - dt);
    }

    // Living idle breathing & natural periodic eye blinking
    f.breathePhase += dt * 3.4;
    if (f.blinkDuration > 0) {
      f.blinkDuration = Math.max(0, f.blinkDuration - dt);
    } else {
      f.blinkTimer -= dt;
      if (f.blinkTimer <= 0) {
        f.blinkDuration = 0.14;
        f.blinkTimer = Phaser.Math.FloatBetween(2.3, 4.4);
      }
    }

    const isHolly = isWinterTwin(f.def.id);
    const isAnk = isAnkhara(f.def.id);

    // Ankhara smooth crouch progression (1 -> 2 -> 3 low crouch, reverse rise to 0)
    if (isAnk) {
      if (f.state === 'crouch') {
        f.ankharaCrouchLevel = Math.min(3, Math.max(1, f.ankharaCrouchLevel + dt * 16));
      } else if (f.state === 'idle' && f.ankharaCrouchLevel > 0) {
        f.ankharaCrouchLevel = Math.max(0, f.ankharaCrouchLevel - dt * 18);
      } else if (f.state !== 'idle') {
        f.ankharaCrouchLevel = 0;
      }
    }

    // Holly/Ivory crouch progression (0->3 hold low, reverse 2->1->0 to rise), landing recovery, and sustained block hold
    if (isHolly) {
      if (f.state === 'crouch') {
        f.hollyCrouchLevel = Math.min(3, f.hollyCrouchLevel + dt * 18);
      } else if (f.state === 'idle' && f.hollyCrouchLevel > 0) {
        f.hollyCrouchLevel = Math.max(0, f.hollyCrouchLevel - dt * 18);
      } else if (f.state !== 'idle') {
        f.hollyCrouchLevel = 0;
      }

      if (f.hollyLandTimer > 0) {
        f.hollyLandTimer = Math.max(0, f.hollyLandTimer - dt);
      }


    }

    // Horizontal motion (Power Moves only run when activeKickCombo === null; B/X/Y/RB run 3-hit combos!)
    const isPowerMove = f.state === 'kick' && f.activeKickCombo === null;
    const isTwinSpinKicking = isHolly && isPowerMove;
    const isIvoryKicking = f.def.id === IVORY_FIGHTER_ID && isPowerMove;
    const isAnkharaKicking = isAnk && isPowerMove;
    const isRubyKicking = isRuby(f.def.id) && isPowerMove;
    const sigKickCfg = isPowerMove ? getSignatureKickConfig(f.def.id) : null;
    const isSigKicking = sigKickCfg !== null;
    const isAmberKicking = isAmber(f.def.id) && isPowerMove;
    if (isAnkharaKicking) {
      f.facing = f.ankharaAttackFacing;
      if (f.ankharaAttackPhase === 'launch') {
        f.vx = f.ankharaAttackFacing * 170;
      } else if (f.ankharaAttackPhase === 'spin') {
        f.vx = f.ankharaAttackFacing * 180;
      } else {
        f.vx = f.ankharaAttackFacing * 60;
      }
    } else if (isTwinSpinKicking) {
      f.facing = f.hollyAttackFacing;
      const arcStart = isIvoryKicking ? IVORY_ARC_START_MS : HOLLY_ARC_START_MS;
      const arcEnd = isIvoryKicking ? IVORY_ARC_END_MS : HOLLY_ARC_END_MS;
      const maxTravel = isIvoryKicking ? IVORY_MAX_FORWARD_TRAVEL : HOLLY_MAX_FORWARD_TRAVEL;
      const inArc = f.hollyAttackElapsedMs >= arcStart && f.hollyAttackElapsedMs <= arcEnd;
      const arcSpanSec = (arcEnd - arcStart) / 1000;
      f.vx = inArc ? f.hollyAttackFacing * (maxTravel / arcSpanSec) : 0;
    } else if (isRubyKicking) {
      f.facing = f.rubyKickFacing;
      const { step } = this.getRubyKickStep(f.rubyKickElapsedMs);
      if (step.frame <= 3) {
        f.vx = f.rubyKickFacing * 140;
      } else if (step.frame <= 11) {
        f.vx = f.rubyKickFacing * 310;
      } else if (step.frame <= 13) {
        f.vx = f.rubyKickFacing * 140;
      } else {
        f.vx = 0;
      }
    } else if (isSigKicking && sigKickCfg) {
      f.facing = f.sigKickFacing;
      const { step } = getSignatureKickStep(sigKickCfg, f.sigKickElapsedMs);
      f.vx = f.sigKickFacing * step.vx;
    } else if (isAmberKicking) {
      // Picture already moves across cells; zero extra velocity or jump!
      f.facing = f.amberKickFacing;
      f.vx = 0;
      f.vy = 0;
      f.y = 0;
    }
    const minX = f.state === 'knockdown' ? ARENA_LEFT + 40 : ARENA_LEFT;
    const maxX = f.state === 'knockdown' ? ARENA_RIGHT - 40 : ARENA_RIGHT;
    if (!isAmberKicking) {
      f.x = Phaser.Math.Clamp(f.x + f.vx * dt, minX, maxX);
    }

    if (
      (!isTwinSpinKicking && !isAnkharaKicking && !isRubyKicking && !isSigKicking && !isAmberKicking && f.state === 'kick') ||
      f.state === 'evade' ||
      f.state === 'hit' ||
      f.state === 'knockdown'
    ) {
      const decay = f.state === 'evade' ? 0.16 : f.state === 'knockdown' && f.y >= 0 ? 0.015 : 0.06;
      f.vx *= Math.pow(decay, dt);
      if (Math.abs(f.vx) < 8) {
        f.vx = 0;
      }
    }

    // Vertical gravity (grounded strictly at y = 0; Ankhara elevates upside down to opponent eye level during her inverted split kick!)
    if (isAnkharaKicking) {
      if (f.ankharaAttackPhase === 'launch') {
        const t = Phaser.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_LAUNCH_MS, 0, 1);
        f.y = -Math.sin(t * Math.PI * 0.5) * ANKHARA_AIR_EYE_LEVEL;
      } else if (f.ankharaAttackPhase === 'spin') {
        // Hover upside down in mid-air right at opponent's eye level with subtle aerial bob!
        const bob = Math.sin((f.ankharaPhaseElapsedMs / ANKHARA_SPIN_MS) * Math.PI * 2) * 5;
        f.y = -ANKHARA_AIR_EYE_LEVEL + bob;
      } else {
        const t = Phaser.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_LAND_MS, 0, 1);
        f.y = -(1 - t) * ANKHARA_AIR_EYE_LEVEL;
      }
      f.vy = 0;
    } else if (isTwinSpinKicking) {
      const ms = f.hollyAttackElapsedMs;
      const arcStart = isIvoryKicking ? IVORY_ARC_START_MS : HOLLY_ARC_START_MS;
      const arcEnd = isIvoryKicking ? IVORY_ARC_END_MS : HOLLY_ARC_END_MS;
      if (isIvoryKicking && f.ivoryChainCount > 0 && ms < IVORY_SPIN_END_MS) {
        // Smooth seamless hover at face-kick height during chained spin extensions!
        f.y = -0.98 * IVORY_ARC_PEAK_LOGICAL;
      } else if (ms >= arcStart && ms <= arcEnd) {
        const arcT = (ms - arcStart) / (arcEnd - arcStart);
        let liftFrac: number;
        if (arcT < 0.1) {
          liftFrac = Math.sin((arcT / 0.1) * (Math.PI * 0.5));
        } else if (arcT <= 0.88) {
          liftFrac = 0.96 + 0.04 * Math.sin(((arcT - 0.1) / 0.78) * Math.PI);
        } else {
          liftFrac = 0.96 * Math.cos(((arcT - 0.88) / 0.12) * (Math.PI * 0.5));
        }
        f.y = -liftFrac * IVORY_ARC_PEAK_LOGICAL;
      } else {
        f.y = 0;
      }
      f.vy = 0;
    } else if (isRubyKicking) {
      const { step } = this.getRubyKickStep(f.rubyKickElapsedMs);
      f.y = -step.airLift * RUBY_KICK_ARC_PEAK_LOGICAL;
      f.vy = 0;
    } else if (isSigKicking && sigKickCfg) {
      const { step } = getSignatureKickStep(sigKickCfg, f.sigKickElapsedMs);
      f.y = -step.airLift * sigKickCfg.arcPeakLogical;
      f.vy = 0;
    } else if (isAmberKicking) {
      f.y = 0;
      f.vy = 0;
    } else if (f.y < 0 || f.vy < 0) {
      f.vy += GRAVITY * dt;
      f.y += f.vy * dt;
      if (f.y >= 0) {
        f.y = 0;
        f.vy = 0;
        if (f.state === 'jump') {
          f.state = 'idle';
          const onIce = this.stageDef.id === HOLLY_STAGE_ID && !isHolly;
          if (!onIce) {
            f.vx = 0;
          }
          if (isHolly) {
            f.hollyLandTimer = 0.12; // Land through crouch 2, 1
          }
        } else if (f.state === 'knockdown') {
          audio.playSfx(this, 'knockdown_thud', 0.72);
          this.cameras.main.shake(120, 0.006);
        }
      }
    }

    // Timers for locked states
    if (f.state === 'evade') {
      f.stateTimer -= dt;
      if (f.stateTimer <= 0) {
        f.state = 'idle';
        f.vx = 0;
      }
    } else if (f.state === 'kick') {
      if (isAnkharaKicking) {
        f.ankharaPhaseElapsedMs += dt * 1000;
        if (f.ankharaAttackPhase === 'launch' && f.ankharaPhaseElapsedMs >= ANKHARA_LAUNCH_MS) {
          f.ankharaAttackPhase = 'spin';
          f.ankharaPhaseElapsedMs = 0;
          f.ankharaSpinHitConsumed = false;
          audio.playSfx(this, 'kick_whoosh', 0.7, 1.04);
        } else if (f.ankharaAttackPhase === 'spin' && f.ankharaPhaseElapsedMs >= ANKHARA_SPIN_MS) {
          // AI Ankhara occasionally chains 1-2 extra spins; player can chain endlessly with rapid A taps!
          const aiAutoChain =
            !f.isPlayer &&
            this.roundPhase === 'fighting' &&
            f.ankharaSpinCount < (this.run.difficulty === 'easy' ? 1 : 2) &&
            f.kickHitsLanded > 0 &&
            Math.random() < 0.65;
          if ((f.ankharaChainQueued || aiAutoChain) && this.roundPhase === 'fighting') {
            f.ankharaChainQueued = false;
            f.ankharaSpinCount++;
            f.ankharaPhaseElapsedMs = 0;
            f.ankharaSpinHitConsumed = false;
            const rate = Math.min(1.36, 1.02 + Math.min(8, f.ankharaSpinCount) * 0.045);
            audio.playSfx(this, 'kick_whoosh', 0.74, rate);
          } else {
            f.ankharaAttackPhase = 'land';
            f.ankharaPhaseElapsedMs = 0;
          }
        } else if (f.ankharaAttackPhase === 'land' && f.ankharaPhaseElapsedMs >= ANKHARA_LAND_MS) {
          f.state = 'idle';
          f.y = 0;
          f.vx = 0;
          f.vy = 0;
          f.kickComboStep = 0;
          f.ankharaSpinCount = 0;
          f.ankharaChainQueued = false;
          f.kickCooldown = 0.06;
        }
      } else if (isTwinSpinKicking) {
        f.hollyAttackElapsedMs += dt * 1000;
        // Seamless spin-chain transition for Ivory right before landing!
        if (
          f.def.id === IVORY_FIGHTER_ID &&
          f.ivoryChainQueued &&
          f.hollyAttackElapsedMs >= IVORY_SPIN_END_MS &&
          this.roundPhase === 'fighting'
        ) {
          this.chainIvorySpinCycle(f);
        }
        const { index, step, totalMs } = this.getWinterAttackStep(f.def.id, f.hollyAttackElapsedMs);
        if (index !== f.hollyLastStepIdx) {
          f.hollyLastStepIdx = index;
          if (step.whoosh) {
            const rate =
              step.strikeIndex % 3 === 1
                ? Phaser.Math.FloatBetween(1.08, 1.16)
                : step.strikeIndex % 3 === 2
                  ? Phaser.Math.FloatBetween(0.92, 0.99)
                  : Phaser.Math.FloatBetween(0.98, 1.05);
            audio.playSfx(this, 'ivory_snow_wind', 0.74, rate);
          }
        }
        f.stateTimer = Math.max(0, (totalMs - f.hollyAttackElapsedMs) / 1000);
        if (f.hollyAttackElapsedMs >= totalMs) {
          f.state = f.y < 0 ? 'jump' : 'idle';
          if (f.y >= 0) f.vx = 0;
          f.kickComboStep = 0;
          f.ivoryChainQueued = false;
          if (f.def.id === IVORY_FIGHTER_ID && f.kickHitsLanded > 0) {
            f.ivoryComboWindowTimer = 0.5;
            f.kickCooldown = 0.05;
          } else {
            f.kickCooldown = 0.14;
          }
        }
      } else if (isRubyKicking) {
        f.rubyKickElapsedMs += dt * 1000;
        const { index, step, totalMs } = this.getRubyKickStep(f.rubyKickElapsedMs);
        if (index !== f.rubyLastStepIdx) {
          f.rubyLastStepIdx = index;
          if (step.frame === 4) {
            this.spawnRubyKickGlitter(f, 6, true);
          }
          if (step.whoosh) {
            const rate =
              step.strikeIndex === 1
                ? Phaser.Math.FloatBetween(1.1, 1.18)
                : step.strikeIndex === 2
                  ? Phaser.Math.FloatBetween(0.92, 1.0)
                  : Phaser.Math.FloatBetween(1.02, 1.1);
            audio.playSfx(this, 'kick_whoosh', 0.68, rate);
          }
        }
        f.stateTimer = Math.max(0, (totalMs - f.rubyKickElapsedMs) / 1000);
        if (f.rubyKickElapsedMs >= totalMs) {
          f.state = 'idle';
          f.y = 0;
          f.vx = 0;
          f.vy = 0;
          f.kickComboStep = 0;
          f.kickCooldown = 0.12;
        }
      } else if (isSigKicking && sigKickCfg) {
        f.sigKickElapsedMs += dt * 1000;
        const { index, step, totalMs } = getSignatureKickStep(sigKickCfg, f.sigKickElapsedMs);
        if (index !== f.sigLastStepIdx) {
          f.sigLastStepIdx = index;
          if (step.fxBurst) {
            this.spawnSignatureKickFx(f, sigKickCfg, true);
          }
          if (step.whoosh) {
            const rate =
              step.strikeIndex === 1
                ? Phaser.Math.FloatBetween(1.08, 1.16)
                : step.strikeIndex === 2
                  ? Phaser.Math.FloatBetween(0.92, 1.0)
                  : Phaser.Math.FloatBetween(1.0, 1.08);
            audio.playSfx(this, 'kick_whoosh', 0.68, rate);
          }
        }
        f.stateTimer = Math.max(0, (totalMs - f.sigKickElapsedMs) / 1000);
        if (f.sigKickElapsedMs >= totalMs) {
          f.state = 'idle';
          f.y = 0;
          f.vx = 0;
          f.vy = 0;
          f.kickComboStep = 0;
          f.kickCooldown = 0.12;
        }
      } else if (isAmberKicking) {
        f.amberKickElapsedMs += dt * 1000;
        const logicalPerPxX = this.getAmberLogicalPerPxX();
        if (f.amberKickElapsedMs >= AMBER_CARTWHEEL_TOTAL_MS) {
          // Place normal guard 560 scaled pixels ahead of initial anchor, respecting stage bounds
          f.x = Phaser.Math.Clamp(
            f.amberKickAnchorX + f.amberKickFacing * AMBER_CARTWHEEL_END_OFFSET * logicalPerPxX,
            ARENA_LEFT,
            ARENA_RIGHT
          );
          f.y = 0;
          f.vx = 0;
          f.vy = 0;
          if (f.amberChainQueued && this.roundPhase === 'fighting') {
            const opponent = f.isPlayer ? this.p2 : this.p1;
            if (Math.abs(opponent.x - f.x) > 12) {
              f.facing = opponent.x >= f.x ? 1 : -1;
            }
            const keepCombo = f.kickHitsLanded > 0;
            this.startAmberCartwheel(f, keepCombo);
            if (keepCombo) {
              this.spawnPopup(f.x, f.y - 225, 'CARTWHEEL CHAIN!', '#fb923c', 1.06);
            }
          } else {
            f.state = 'idle';
            f.kickComboStep = 0;
            f.amberChainQueued = false;
            if (f.kickHitsLanded > 0) {
              f.amberComboWindowTimer = 0.4;
              f.kickCooldown = 0.04;
            } else {
              f.kickCooldown = 0.12;
            }
          }
        } else {
          const { index, step, totalMs } = this.getAmberCartwheelStep(f.amberKickElapsedMs);
          if (index !== f.amberLastStepIdx) {
            f.amberLastStepIdx = index;
            if (step.whoosh) {
              const rate =
                step.strikeIndex === 1
                  ? Phaser.Math.FloatBetween(1.08, 1.16)
                  : step.strikeIndex === 2
                    ? Phaser.Math.FloatBetween(0.92, 1.0)
                    : Phaser.Math.FloatBetween(1.0, 1.08);
              audio.playSfx(this, 'kick_whoosh', 0.68, rate);
            }
          }
          // Synchronize collision position with Amber's body for this frame (respecting stage bounds)
          f.x = Phaser.Math.Clamp(
            f.amberKickAnchorX + f.amberKickFacing * step.offsetPx * logicalPerPxX,
            ARENA_LEFT,
            ARENA_RIGHT
          );
          f.stateTimer = Math.max(0, (totalMs - f.amberKickElapsedMs) / 1000);
        }
      } else {
        f.stateTimer -= dt;
        if (f.stateTimer <= 0) {
          let comboStyle =
            f.activeKickCombo !== null ? getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep) : null;
          if (f.kickComboStep < KICK_HIT_COUNT - 1 && this.roundPhase === 'fighting') {
            f.kickComboStep++;
            if (f.activeKickCombo !== null) {
              comboStyle = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
            }
            f.kickStepDuration = comboStyle
              ? comboStyle.stepDurations[f.kickComboStep]
              : f.kickComboStep === KICK_HIT_COUNT - 1
                ? KICK_FINAL_STEP_DURATION
                : KICK_STEP_DURATION;
            f.stateTimer = f.kickStepDuration;
            f.kickStepHasHit = false;
            const lungeBase = comboStyle
              ? Math.round(Math.max(78, f.def.kickLunge) * comboStyle.lungeMult * (f.kickComboStep === 2 ? 1.15 : 0.92))
              : f.kickComboStep === KICK_HIT_COUNT - 1
                ? 130
                : 112;
            f.vx = f.facing * lungeBase;
            const whooshRate =
              f.kickComboStep === 1
                ? Phaser.Math.FloatBetween(1.08, 1.16)
                : Phaser.Math.FloatBetween(0.88, 0.96);
            audio.playSfx(this, 'kick_whoosh', 0.65, whooshRate);
            if (comboStyle) {
              this.spawnCyberSparks(f.x + f.facing * 26, f.y - 105, 5, comboStyle.color, f.facing);
            }
          } else {
            f.state = f.y < 0 ? 'jump' : 'idle';
            if (f.y >= 0) f.vx = 0;
            f.kickComboStep = 0;
            f.activeKickCombo = null;
            f.kickCooldown = comboStyle?.heavyFinisher ? 0.14 : 0.1;
          }
        }
      }
    } else if (f.state === 'hit' || f.state === 'electrocute') {
      f.stateTimer -= dt;
      if (f.stateTimer <= 0) {
        f.state = f.y < 0 ? 'jump' : 'idle';
        if (f.y >= 0) f.vx = 0;
      }
    } else if (f.state === 'knockdown') {
      f.knockdownTime += dt;
    }
  }

  private getFighterHurtbox(f: FighterEntity): { topY: number; bottomY: number; height: number } {
    // True scaled logical standing height (~338 units at 720p); crouching lowers hurtbox to 66% so high face kicks whiff overhead
    const fighterScale = this.getFighterScale();
    const standH = (212 * fighterScale) / Math.max(0.01, this.unitScale);
    const isCrouching = f.state === 'crouch';
    const height = isCrouching ? standH * (f.feintTimer > 0 ? 0.66 : 0.51)
      : f.weightShift > 0 ? standH * 0.66 : standH;
    return {
      topY: f.y - height,
      bottomY: f.y,
      height,
    };
  }

  private checkKickHit(attacker: FighterEntity, defender: FighterEntity): void {
    if (attacker.state !== 'kick') return;
    if (defender.state === 'knockdown') return;

    const comboStyle =
      attacker.activeKickCombo !== null ? getFighterComboStyle(attacker.def.id, attacker.activeKickCombo, attacker.kickComboStep) : null;
    const isPowerMove = comboStyle === null;
    const isHollyAttacker = isPowerMove && isWinterTwin(attacker.def.id);
    const isIvoryAttacker = isPowerMove && attacker.def.id === IVORY_FIGHTER_ID;
    const isAnkharaAttacker = isPowerMove && isAnkhara(attacker.def.id);
    const isRubyAttacker = isPowerMove && isRuby(attacker.def.id);
    const sigKickAttacker = isPowerMove ? getSignatureKickConfig(attacker.def.id) : null;
    const isAmberAttacker = isPowerMove && isAmber(attacker.def.id);
    let stepIdx = attacker.kickComboStep; // 0, 1, or 2
    let atkFacing: 1 | -1 = attacker.facing;

    if (isAnkharaAttacker) {
      if (attacker.ankharaAttackPhase !== 'spin') return;
      if (attacker.ankharaSpinHitConsumed) return;
      if (attacker.ankharaPhaseElapsedMs < 25 || attacker.ankharaPhaseElapsedMs > 135) return;
      stepIdx = Math.min(2, attacker.ankharaSpinCount);
      atkFacing = attacker.ankharaAttackFacing;
    } else if (isHollyAttacker) {
      const { step } = this.getWinterAttackStep(attacker.def.id, attacker.hollyAttackElapsedMs);
      if (step.strikeIndex < 0) return;
      if (attacker.hollyStrikeConsumed[step.strikeIndex]) return;
      stepIdx = step.strikeIndex;
      atkFacing = attacker.hollyAttackFacing;
    } else if (isRubyAttacker) {
      const { step } = this.getRubyKickStep(attacker.rubyKickElapsedMs);
      if (step.strikeIndex < 0) return;
      if (attacker.rubyStrikeConsumed[step.strikeIndex]) return;
      stepIdx = step.strikeIndex;
      atkFacing = attacker.rubyKickFacing;
    } else if (sigKickAttacker) {
      const { step } = getSignatureKickStep(sigKickAttacker, attacker.sigKickElapsedMs);
      if (step.strikeIndex < 0) return;
      if (attacker.sigStrikeConsumed[step.strikeIndex]) return;
      stepIdx = step.strikeIndex;
      atkFacing = attacker.sigKickFacing;
    } else if (isAmberAttacker) {
      const { step } = this.getAmberCartwheelStep(attacker.amberKickElapsedMs);
      if (step.strikeIndex < 0 || step.shoeBoxes.length === 0) return;
      if (attacker.amberStrikeConsumed[step.strikeIndex]) return;
      stepIdx = step.strikeIndex;
      atkFacing = attacker.amberKickFacing;
    } else {
      if (attacker.kickStepHasHit) return;
      const stepDur = Math.max(0.01, attacker.kickStepDuration);
      const elapsed = stepDur - attacker.stateTimer;
      const progress = elapsed / stepDur;
      if (progress < 0.30 || progress > 0.80) return;
    }

    const fighterScale = this.getFighterScale();
    const charHLogical = (212 * fighterScale) / Math.max(0.01, this.unitScale);
    const hurtbox = this.getFighterHurtbox(defender);

    if (isAmberAttacker) {
      const { step } = this.getAmberCartwheelStep(attacker.amberKickElapsedMs);
      const logicalPerPxX = this.getAmberLogicalPerPxX();
      const logicalPerPxY = this.getAmberLogicalPerPxY();
      const effectiveAnchorX = attacker.x - atkFacing * step.offsetPx * logicalPerPxX;
      const defHalfW = this.getFighterPushHalfWidth(defender);
      const defLeft = defender.x - defHalfW;
      const defRight = defender.x + defHalfW;

      let anyHorizontalOverlap = false;
      let anyFullOverlap = false;
      let allOverlapsAboveCrouch = true;

      for (const box of step.shoeBoxes) {
        const boxLeft =
          atkFacing === 1
            ? effectiveAnchorX + (box.x0 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX
            : effectiveAnchorX - (box.x1 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX;
        const boxRight =
          atkFacing === 1
            ? effectiveAnchorX + (box.x1 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX
            : effectiveAnchorX - (box.x0 - AMBER_CARTWHEEL_ANCHOR_X) * logicalPerPxX;
        const boxTop = -(AMBER_CARTWHEEL_FLOOR_Y - box.y0) * logicalPerPxY;
        const boxBottom = -(AMBER_CARTWHEEL_FLOOR_Y - box.y1) * logicalPerPxY;

        if (boxRight >= defLeft && boxLeft <= defRight) {
          anyHorizontalOverlap = true;
          if (hurtbox.bottomY >= boxTop && hurtbox.topY <= boxBottom) {
            anyFullOverlap = true;
            allOverlapsAboveCrouch = false;
            break;
          }
          if (hurtbox.topY <= boxBottom) {
            allOverlapsAboveCrouch = false;
          }
        }
      }

      if (!anyHorizontalOverlap) return;
      if (!anyFullOverlap) {
        if ((defender.state === 'crouch' || defender.weightShift > 0) && allOverlapsAboveCrouch) {
          defender.counterWindow = 0.34;
          attacker.amberStrikeConsumed[stepIdx] = true;
          attacker.kickComboStep = stepIdx;
          if (stepIdx === 0) {
            audio.playSfx(this, 'kick_whoosh', 0.45, 1.25);
            this.spawnPopup(defender.x, defender.y - charHLogical * 0.68, 'DUCK!', '#38bdf8', 1.05);
          }
        }
        return;
      }
    } else {
      const attackReach = comboStyle
        ? KICK_REACH + comboStyle.reachBonus
        : isHollyAttacker || isAnkharaAttacker
          ? IVORY_SPIN_KICK_REACH
          : isRubyAttacker
            ? RUBY_KICK_REACH
            : sigKickAttacker
              ? sigKickAttacker.reach
              : KICK_REACH;

      const dx = (defender.x - attacker.x) * atkFacing;
      if (dx < 8 || dx > attackReach) return;

      let kickTopY: number;
      let kickBottomY: number;
      if (comboStyle) {
        if (comboStyle.lowSweep) {
          kickTopY = attacker.y - charHLogical * 0.58;
          kickBottomY = attacker.y + 8;
        } else {
          kickTopY = attacker.y - charHLogical * 1.02;
          kickBottomY = attacker.y - charHLogical * 0.52;
        }
      } else if (isHollyAttacker) {
        const footY = attacker.y - charHLogical * 0.5;
        kickTopY = footY - 48;
        kickBottomY = footY + 38;
      } else if (isAnkharaAttacker) {
        const footY = attacker.y - charHLogical * 0.62;
        kickTopY = footY - 52;
        kickBottomY = footY + 46;
      } else if (isRubyAttacker) {
        kickTopY = attacker.y - charHLogical * 1.12;
        kickBottomY = attacker.y - charHLogical * 0.68;
      } else if (sigKickAttacker) {
        kickTopY = attacker.y - charHLogical * sigKickAttacker.hitboxTopFrac;
        kickBottomY = attacker.y - charHLogical * sigKickAttacker.hitboxBottomFrac;
      } else {
        kickTopY = attacker.y - charHLogical * 0.96;
        kickBottomY = attacker.y - charHLogical * 0.69;
      }

      if ((defender.state === 'crouch' || defender.weightShift > 0) && hurtbox.topY > kickBottomY) {
        defender.counterWindow = 0.34;
        if (isAnkharaAttacker) {
          attacker.ankharaSpinHitConsumed = true;
        } else if (isHollyAttacker) {
          attacker.hollyStrikeConsumed[stepIdx] = true;
          attacker.kickComboStep = stepIdx;
        } else if (isRubyAttacker) {
          attacker.rubyStrikeConsumed[stepIdx] = true;
          attacker.kickComboStep = stepIdx;
        } else if (sigKickAttacker) {
          attacker.sigStrikeConsumed[stepIdx] = true;
          attacker.kickComboStep = stepIdx;
        } else {
          attacker.kickStepHasHit = true;
        }
        if (stepIdx === 0) {
          audio.playSfx(this, 'kick_whoosh', 0.45, 1.25);
          this.spawnPopup(defender.x, defender.y - charHLogical * 0.68, 'DUCK!', '#38bdf8', 1.05);
        }
        return;
      }

      const overlapsVertically = hurtbox.bottomY >= kickTopY && hurtbox.topY <= kickBottomY;
      if (!overlapsVertically) return;
    }

    // Mark this combo step consumed so each strike connects at most once
    if (isAnkharaAttacker) {
      attacker.ankharaSpinHitConsumed = true;
    } else if (isHollyAttacker) {
      attacker.hollyStrikeConsumed[stepIdx] = true;
      attacker.kickComboStep = stepIdx;
    } else if (isRubyAttacker) {
      attacker.rubyStrikeConsumed[stepIdx] = true;
      attacker.kickComboStep = stepIdx;
    } else if (sigKickAttacker) {
      attacker.sigStrikeConsumed[stepIdx] = true;
      attacker.kickComboStep = stepIdx;
    } else if (isAmberAttacker) {
      attacker.amberStrikeConsumed[stepIdx] = true;
      attacker.kickComboStep = stepIdx;
    } else {
      attacker.kickStepHasHit = true;
    }

    // Reward only a real attack that intersects this dodge.
    if (defender.state === 'evade') {
      defender.counterWindow = 0.34;
      audio.playSfx(this, 'kick_whoosh', 0.55, 1.38);
      this.spawnCyberSparks(defender.x, defender.y - charHLogical * 0.55, 8, 0x38bdf8, defender.evadeDir);
      this.spawnPopup(defender.x, defender.y - charHLogical * 0.96, 'COUNTER!', '#67e8f9', 1.12);
      this.triggerStoryCallout(defender, 'evade');
      return;
    }

    const isFinalKick = isAnkharaAttacker
      ? !attacker.ankharaChainQueued && attacker.ankharaSpinCount >= 2
      : isAmberAttacker
        ? stepIdx === KICK_HIT_COUNT - 1 && !attacker.amberChainQueued
        : isHollyAttacker && !isIvoryAttacker
          ? stepIdx === HOLLY_SPIN_HIT_COUNT - 1
          : stepIdx === KICK_HIT_COUNT - 1;

    defender.counterWindow = defender.feintTimer = 0;
    // Damage: 3-Hit Combo styles use per-step damage; Power Moves use each fighter's signature damage!
    attacker.kickHitsLanded++;
    const hitNum = attacker.kickHitsLanded;
    const hitDamage = comboStyle
      ? (comboStyle.stepDamages[Math.min(2, Math.max(0, stepIdx))] ?? 4)
      : isIvoryAttacker
        ? IVORY_SPIN_HIT_DAMAGES[Math.min(2, Math.max(0, stepIdx))]
        : isHollyAttacker
          ? HOLLY_KICK_HIT_DAMAGE
          : KICK_HIT_DAMAGE;
    defender.hp = Math.max(0, Math.round((defender.hp - hitDamage) * 100) / 100);
    attacker.kickComboDamage = Math.round((attacker.kickComboDamage + hitDamage) * 10) / 10;
    if (attacker.isPlayer) this.run.totalKicksLanded++;

    if (defender.hp > 0 && (isFinalKick || hitNum === 3)) {
      if (Math.random() < 0.55) {
        this.triggerStoryCallout(attacker, 'hit_landed');
      } else {
        this.triggerStoryCallout(defender, 'hit_taken');
      }
    }

    audio.playKungFuKick(this, hitNum);
    const heavyHit = !!comboStyle?.heavyFinisher && isFinalKick;
    this.hitStopTimer = heavyHit ? 0.072 : isFinalKick || hitNum >= 3 ? 0.058 : 0.028;
    this.cameras.main.shake(
      heavyHit ? 155 : isFinalKick ? 130 : 75,
      heavyHit ? 0.01 : isFinalKick ? 0.008 : 0.0045
    );
    defender.flashTimer = heavyHit ? 0.16 : isFinalKick ? 0.14 : 0.09;

    const burstColor = comboStyle
      ? comboStyle.color
      : isAnkharaAttacker
        ? hitNum >= 3
          ? 0x2dd4bf
          : 0xfacc15
        : hitNum > 3
          ? 0x7dd3fc
          : hitNum >= 3
            ? 0xfb923c
            : 0xfef08a;
    const burstScale = hitNum > 3 ? 1.38 : hitNum >= 3 ? 1.28 : hitNum === 2 ? 1.02 : 0.86;
    {
      this.drawImpactBurst(
        Phaser.Math.Linear(attacker.x, defender.x, 0.74),
        defender.y - charHLogical * (0.8 + stepIdx * 0.03),
        burstColor,
        burstScale
      );
    }
    this.spawnBloodSpitAndSplatter(attacker, defender, hitNum);

    // 1960s Comic Book action popups (supports multi-hit combos & all 8 Volt sword skills!)
    const popupX =
      defender.x + (hitNum % 3 === 1 ? -atkFacing * 18 : hitNum % 3 === 2 ? atkFacing * 18 : 0);
    const popupY = defender.y - charHLogical * (0.9 + Math.min(3, (hitNum - 1) % 4) * 0.11);
    const dmgLabel = Number.isInteger(hitDamage) ? `${hitDamage}%` : `${hitDamage.toFixed(1)}%`;
    const totalDmg = attacker.kickComboDamage;
    const totalDmgLabel = Number.isInteger(totalDmg) ? `${totalDmg}%` : `${totalDmg.toFixed(1)}%`;

    const moveTitle = comboStyle ? `${comboStyle.name}!` : attacker.def.kickName;
    if (hitNum === 1) {
      this.spawnPopup(popupX, popupY, `POW! -${dmgLabel}`, comboStyle ? comboStyle.hex : '#fde047', 0.98);
    } else if (hitNum === 2) {
      this.spawnPopup(popupX, popupY, `2 HIT! CRACK!`, comboStyle ? comboStyle.hex : '#fb923c', 1.06);
    } else if (hitNum === 3) {
      this.spawnPopup(popupX, popupY, `3 HIT! ${moveTitle} -${totalDmgLabel}`, '#fde047', 1.18);
    } else {
      const comboTag = isAnkharaAttacker
        ? 'RODA COMBO!'
        : isAmberAttacker
          ? 'CARTWHEEL COMBO!'
          : 'ANGOLA COMBO!';
      const label =
        hitNum % 3 === 0
          ? `${hitNum} HIT! ${moveTitle} -${totalDmgLabel}`
          : `${hitNum} HIT! ${comboTag} -${totalDmgLabel}`;
      const scale = Math.min(1.38, 1.2 + (hitNum - 3) * 0.04);
      this.spawnPopup(
        popupX,
        popupY,
        label,
        hitNum % 3 === 0 ? (isAnkharaAttacker ? '#2dd4bf' : isAmberAttacker ? '#fb923c' : '#7dd3fc') : '#fde047',
        scale
      );
    }

    if (defender.hp <= 0) {
      this.triggerKnockdown(defender, atkFacing);
      this.handleRoundKO(attacker.isPlayer);
    } else {
      defender.state = 'hit';
      defender.activeKickCombo = null;
      defender.ankharaHitVariant = (defender.ankharaHitVariant + 1) % 2;
      defender.kickComboStep = 0; // Interrupt defender's own combo if hit
      defender.ivoryChainQueued = false;
      defender.ivoryComboWindowTimer = 0;
      defender.ankharaChainQueued = false;
      defender.amberChainQueued = false;
      defender.amberComboWindowTimer = 0;
      if (heavyHit) {
        defender.stateTimer = 0.38;
        defender.hollyHitDuration = 0.38;
        defender.vx = atkFacing * 440;
      } else if (isHollyAttacker) {
        // Keep opponent in hitstun across Holly's 340ms (6-hit) and Ivory's 520ms (3-hit+) spin intervals so every spin connects cleanly!
        defender.stateTimer = isIvoryAttacker ? 0.56 : 0.44;
        defender.hollyHitDuration = defender.stateTimer;
        defender.vx = atkFacing * (isFinalKick ? 160 : 48);
      } else if (isAnkharaAttacker) {
        // Keep opponent in hitstun across Ankhara's 160ms aerial helicopter spins so endless rapid-A combos connect seamlessly!
        defender.stateTimer = 0.36;
        defender.hollyHitDuration = 0.36;
        defender.vx = atkFacing * (isFinalKick ? 200 : 38);
      } else if (isAmberAttacker) {
        // Keep opponent cleanly in hitstun across all 3 sweeping shoe strikes and rapid-A cartwheel chains
        if (stepIdx < KICK_HIT_COUNT - 1) {
          defender.stateTimer = 0.34;
          defender.hollyHitDuration = 0.34;
          defender.vx = atkFacing * 40;
        } else {
          defender.stateTimer = attacker.amberChainQueued ? 0.56 : 0.36;
          defender.hollyHitDuration = defender.stateTimer;
          defender.vx = atkFacing * (attacker.amberChainQueued ? 120 : 240);
        }
      } else if (isFinalKick) {
        defender.stateTimer = 0.34;
        defender.hollyHitDuration = 0.34;
        defender.vx = atkFacing * 340;
      } else {
        defender.stateTimer = 0.32;
        defender.hollyHitDuration = 0.32;
        defender.vx = atkFacing * 42;
        if (!isHollyAttacker) {
          attacker.vx = atkFacing * 68;
        }
      }
    }
  }

  private spawnIceShards(target: FighterEntity, count: number, isShatter: boolean): void {
    const sx = this.toScreenX(target.x);
    const sy = this.toScreenY(target.y);
    const charHPx = 212 * this.getFighterScale();
    const u = Math.max(0.55, this.unitScale);
    const palette = [0xe0f2fe, 0x7dd3fc, 0x38bdf8, 0xffffff];
    for (let i = 0; i < count; i++) {
      if (this.iceShards.length >= 90) {
        this.iceShards.shift();
      }
      const ang = isShatter
        ? Phaser.Math.FloatBetween(-Math.PI, 0)
        : Phaser.Math.FloatBetween(-Math.PI * 0.9, -Math.PI * 0.1);
      const spd = (isShatter ? Phaser.Math.FloatBetween(130, 320) : Phaser.Math.FloatBetween(70, 170)) * u;
      this.iceShards.push({
        x: sx + Phaser.Math.FloatBetween(-42, 42) * u,
        y: sy - Phaser.Math.FloatBetween(0.15, 0.92) * charHPx,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - (isShatter ? 80 : 30) * u,
        size: Phaser.Math.FloatBetween(isShatter ? 7 : 5, isShatter ? 16 : 11) * u,
        angle: Phaser.Math.FloatBetween(0, Math.PI * 2),
        vAngle: Phaser.Math.FloatBetween(-9, 9),
        life: isShatter ? Phaser.Math.FloatBetween(0.38, 0.62) : Phaser.Math.FloatBetween(0.24, 0.42),
        maxLife: isShatter ? 0.62 : 0.42,
        color: palette[i % palette.length],
      });
    }
  }

  private spawnBloodSpitAndSplatter(attacker: FighterEntity, defender: FighterEntity, hitNumber = 1): void {
    if (!this.textures.exists('blood_splatter')) return;
    this.ensureBloodAnimations();

    const fighterScale = this.getFighterScale();
    const charHPx = 212 * fighterScale;
    const defSx = this.toScreenX(defender.x);
    const defSy = this.toScreenY(defender.y);
    const hitSx = this.toScreenX(Phaser.Math.Linear(attacker.x, defender.x, 0.74));
    const dir = isWinterTwin(attacker.def.id) ? attacker.hollyAttackFacing : attacker.facing;
    const scaleBoost = hitNumber >= 3 ? 1.18 : hitNumber === 2 ? 1.0 : 0.86;
    const heightBias = hitNumber >= 3 ? 0.86 : hitNumber === 2 ? 0.83 : 0.8;

    // 1. Animated blood-spit spray erupting from defender's head/mouth away from the kick
    // (Holly & Ivory's hit 0-3 sprites already draw red blood spitting on impact!)
    if (!isWinterTwin(defender.def.id)) {
      const spit = this.add
        .sprite(defSx + dir * 24 * fighterScale, defSy - charHPx * 0.82, 'blood_splatter', 0)
        .setOrigin(0.25, 0.5)
        .setDepth(34)
        .setScale(fighterScale * 0.62 * scaleBoost)
        .setFlipX(dir === -1)
        .setAngle(dir * Phaser.Math.FloatBetween(-12, 10));

      spit.play('blood_spit');
      this.tweens.add({
        targets: spit,
        x: spit.x + dir * (48 + hitNumber * 12) * fighterScale,
        y: spit.y + (14 + hitNumber * 4) * fighterScale,
        duration: 260,
        ease: 'Cubic.Out',
      });
      spit.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
        if (spit && spit.active) spit.destroy();
      });
    }

    // 2. Animated radial blood splatter burst at kick impact point
    const burst = this.add
      .sprite(hitSx + dir * 10 * fighterScale, defSy - charHPx * heightBias, 'blood_splatter', 4)
      .setOrigin(0.5, 0.5)
      .setDepth(33)
      .setScale(fighterScale * 0.58 * scaleBoost)
      .setAngle(Phaser.Math.Between(-30, 30));

    burst.play('blood_burst');
    burst.once(Phaser.Animations.Events.ANIMATION_COMPLETE, () => {
      if (burst && burst.active) burst.destroy();
    });
  }

  private triggerKnockdown(f: FighterEntity, launchDir: 1 | -1): void {
    f.state = 'knockdown';
    f.stateTimer = 2.0;
    f.knockdownTime = 0;
    f.vx = launchDir * 350;
    f.vy = -320;
    f.y = -2;
    audio.playSfx(this, 'ko_gong', 0.75);
  }

  private updateElectricalHazard(dt: number): void {
    const hz = this.hazard;
    hz.timer -= dt;

    if (hz.phase === 'idle' && hz.timer <= 0) {
      hz.phase = 'telegraph';
      hz.timer = 1.15;
      // Pick spot near center arena so both fighters can encounter or jump over it
      hz.x = Phaser.Math.Between(300, 980);
      hz.hitPlayer = false;
      hz.hitEnemy = false;
    } else if (hz.phase === 'telegraph' && hz.timer <= 0) {
      hz.phase = 'active';
      hz.timer = 0.95;
      audio.playSfx(this, 'electric_zap', 0.65);
    } else if (hz.phase === 'active') {
      // Check fighters overlapping the floor electrical arc (jumping high avoids it!)
      for (const f of [this.p1, this.p2]) {
        const alreadyHit = f.isPlayer ? hz.hitPlayer : hz.hitEnemy;
        if (alreadyHit || f.state === 'knockdown' || f.state === 'electrocute' || f.state === 'evade') continue;
        if (Math.abs(f.x - hz.x) < hz.halfWidth && f.y > -78) {
          if (f.isPlayer) hz.hitPlayer = true;
          else hz.hitEnemy = true;
          this.triggerElectrocution(f);
        }
      }

      if (hz.timer <= 0) {
        hz.phase = 'idle';
        hz.timer = (this.stageDef.hazardIntervalMs / 1000) * Phaser.Math.FloatBetween(0.85, 1.15);
      }
    }
  }

  private triggerElectrocution(f: FighterEntity, popupLabel = 'ZAP! -10%'): void {
    f.state = 'electrocute';
    f.activeKickCombo = null;
    f.stateTimer = 0.76;
    f.kickComboStep = 0;
    f.ivoryChainQueued = false;
    f.ivoryComboWindowTimer = 0;
    f.ankharaChainQueued = false;
    f.vx = 0;
    f.hp = Math.max(0, f.hp - HAZARD_DAMAGE);
    audio.playSfx(this, 'electric_zap', 0.85, 1.12);
    this.cameras.main.shake(110, 0.005);
    this.spawnPopup(f.x, f.y - 235, popupLabel, '#38bdf8', 1.12);

    if (f.hp <= 0) {
      this.triggerKnockdown(f, -f.facing as 1 | -1);
      this.handleRoundKO(!f.isPlayer);
    }
  }

  private handleRoundKO(playerWonRound: boolean): void {
    if (this.roundPhase === 'round_end') return;
    this.stopDialogue();
    this.roundPhase = 'round_end';
    this.roundWinnerIsPlayer = playerWonRound;

    // Immediately settle Ivory into her grounded victory stance (arms crossed, eyes closed, hat waving in the wind)
    const winner = playerWonRound ? this.p1 : this.p2;
    if (winner.def.id === IVORY_FIGHTER_ID && winner.state !== 'knockdown') {
      winner.state = 'idle';
      winner.y = 0;
      winner.vx = 0;
      winner.vy = 0;
      winner.kickComboStep = 0;
    }

    let seriesConcluded = false;
    if (playerWonRound) {
      this.p1RoundsWon++;
      if (this.p1RoundsWon >= this.roundsToWin) {
        seriesConcluded = true;
        this.run.wins++;
        this.showBanner('VICTORY!', '#fde047', 1.45);
      } else {
        this.showBanner(`ROUND ${this.currentRound} WON!`, '#86efac', 1.05);
      }
    } else {
      this.p2RoundsWon++;
      if (this.p2RoundsWon >= this.roundsToWin) {
        seriesConcluded = true;
        this.run.losses++;
        this.showBanner(this.run.fightIndex + 1 === this.totalFights ? 'DEFEATED!' : 'DEFEATED • NEXT HALL!', '#f87171', 1.45);
      } else {
        this.showBanner(`ROUND ${this.currentRound} LOST`, '#fca5a5', 1.05);
      }
    }

    this.voiceWaitElapsed = 0;
    this.pendingWinVoice = null;

    if (seriesConcluded) {
      const winnerDef = playerWonRound ? this.p1Def : this.p2Def;
      const winVoiceKey = `skull_win_${String(winnerDef.id).padStart(2, '0')}` as SfxKey;
      const baseWait = 2.5;
      const winLine = getSkullWinLine(winnerDef.id, winnerDef.name);
      if (audio.isAnyVoicePlaying()) {
        this.pendingWinVoice = { line: winLine, minWait: baseWait, voiceKey: winVoiceKey };
        this.roundEndTimer = 0.25;
      } else {
        const talkDur = this.triggerSkullAnnouncement(winLine, baseWait, winVoiceKey);
        this.roundEndTimer = Math.max(baseWait, talkDur);
      }
    } else {
      this.roundEndTimer = 1.45;
    }

    // Post-match / post-round sprite-guided story dialogue across all bouts!
    const loser = playerWonRound ? this.p2 : this.p1;
    const postLines = getStoryPostMatchLines(
      this.p1Def.id,
      this.p2Def.id,
      playerWonRound,
      this.run.fightIndex + this.currentRound
    );
    winner.commentTxt.setText(postLines.winnerLine);
    winner.commentDelay = 0;
    winner.commentTimer = seriesConcluded ? 4.4 : 1.5;
    if (seriesConcluded) {
      loser.commentTxt.setText(postLines.loserLine);
      loser.commentDelay = 0.25;
      loser.commentTimer = 3.2;
    }

    this.refreshHudBars();
  }

  private advanceAfterRound(): void {
    // Series decided (Win OR Loss) -> NO rematches, NO continues! Immediately progress to the next stage & fighter!
    if (this.p1RoundsWon >= this.roundsToWin || this.p2RoundsWon >= this.roundsToWin) {
      const nextFight = this.run.fightIndex + 1;
      if (nextFight >= this.totalFights) {
        this.scene.start('EndingComicScene', {
          run: {
            ...this.run,
            fightIndex: this.totalFights,
            finalChallengerId: this.p2Def.id,
          },
        });
        return;
      }
      this.scene.start('FightScene', {
        run: { ...this.run, fightIndex: nextFight },
      });
      return;
    }

    // Next round in same series
    this.currentRound++;
    this.resetRoundEntities();
    this.roundWinnerIsPlayer = null;
    this.roundPhase = 'fighting';
    this.showBanner(`ROUND ${this.currentRound} • FIGHT!`, '#fde047', 1.0);
  }

  private resetRoundEntities(): void {
    this.openingTime = 0.9;
    this.gingaClock = 0;
    this.cyberSparks = [];
    const resetOne = (f: FighterEntity, startX: number, facing: 1 | -1) => {
      f.x = startX;
      f.y = 0;
      f.vx = 0;
      f.vy = 0;
      f.actualVx = 0;
      f.facing = facing;
      f.hp = 100;
      f.displayHp = 100;
      f.state = 'idle';
      f.stateTimer = 0;
      f.walkCycle = 0;
      f.lastWalkStepInt = 0;
      f.kickComboStep = 0;
      f.kickStepDuration = KICK_STEP_DURATION;
      f.kickStepHasHit = false;
      f.kickHitsLanded = 0;
      f.kickComboDamage = 0;
      
      f.kickCooldown = 0;
      f.feintTimer = f.feintCooldown = f.counterWindow = f.weightShift = 0;
      f.role = false;
      f.activeKickCombo = null;
      
      
      
      
      
      
      
      
      f.flashTimer = 0;
      f.knockdownTime = 0;
      f.hollyAttackElapsedMs = 0;
      f.hollyAttackFacing = facing;
      f.hollyStrikeConsumed = [false, false, false];
      f.hollyLastStepIdx = -1;
      f.hollyCrouchLevel = 0;
      f.hollyLandTimer = 0;
      
      
      f.hollyHitDuration = 0.3;
      f.ivoryChainQueued = false;
      f.ivoryChainCount = 0;
      f.ivoryComboWindowTimer = 0;
      f.ankharaAttackPhase = 'launch';
      f.ankharaPhaseElapsedMs = 0;
      f.ankharaAttackFacing = facing;
      f.ankharaSpinCount = 0;
      f.ankharaSpinHitConsumed = false;
      f.ankharaChainQueued = false;
      f.ankharaHitVariant = 0;
      f.ankharaCrouchLevel = 0;
      f.rubyKickElapsedMs = 0;
      f.rubyKickFacing = facing;
      f.rubyStrikeConsumed = [false, false, false];
      f.rubyLastStepIdx = -1;
      f.amberKickElapsedMs = 0;
      f.amberKickFacing = facing;
      f.amberKickAnchorX = startX;
      f.amberStrikeConsumed = [false, false, false];
      f.amberLastStepIdx = -1;
      f.amberChainQueued = false;
      f.amberComboWindowTimer = 0;
      f.hollyBreathSprite?.setVisible(false);
      f.hollySnowSprite?.setVisible(false);
      f.sprite
        .setVisible(true)
        .setTexture(f.def.key, 0)
        .clearTint()
        .setTintMode(Phaser.TintModes.MULTIPLY)
        .setAngle(0);
    };
    resetOne(this.p1, P1_START_X, 1);
    resetOne(this.p2, P2_START_X, -1);
    this.iceShards = [];
    this.rubyGlitter = [];
    this.iceOverlayGfx?.clear();
    
    this.hazard.phase = 'idle';
    this.hazard.timer = this.stageDef.hazardIntervalMs * 0.7 / 1000;
  }

  private getFighterScale(): number {
    // Each fighter's opaque body height is ~212px inside the 256x256 frame.
    // Target ~47% of stage height so rooms feel spacious and grounded on the center circular rug,
    // capped horizontally so narrow portrait viewports never clip.
    const targetCharH = this.viewH * 0.47;
    return Math.min(targetCharH / 212, (this.viewW * 0.34) / 140);
  }

  private syncHollySprite(
    f: FighterEntity,
    sx: number,
    sy: number,
    baseSpriteScale: number,
    charHPx: number
  ): void {
    // One consistent scale throughout all animations (4% above existing average standing height)
    const hollyScale = baseSpriteScale * HOLLY_SCALE_FACTOR;
    const prefix = getWinterAtlasPrefix(f.def.id);
    const turnKey = `${prefix}_turn`;
    const kickKey = `${prefix}_kick`;
    const fwdKey = `${prefix}_forward`;
    const backKey = `${prefix}_backward`;
    const crouchKey = `${prefix}_crouch`;
    const hitKey = `${prefix}_hit`;

    let texKey = f.def.key; // 'fighter_09' -> holly_guard, 'fighter_13' -> ivory_guard
    let frame = 0;
    let flipX = f.facing === -1;
    let angle = 0;
    let offsetX = 0;
    let offsetY = 0;

    // Hide visual effect sprites by default (strictly outside collision bounds)
    f.hollyBreathSprite?.setVisible(false);
    f.hollySnowSprite?.setVisible(false);

    const hasTex = (k: string) => this.textures.exists(k);

    const isIvoryVictory =
      this.roundPhase === 'round_end' &&
      f.def.id === IVORY_FIGHTER_ID &&
      this.roundWinnerIsPlayer === f.isPlayer &&
      f.state !== 'knockdown' &&
      f.state !== 'hit' &&
      f.state !== 'electrocute' &&
      hasTex('ivory_victory');

    if (isIvoryVictory) {
      // Ivory's confident victory stance: arms crossed, eyes closed, Santa hat tail waving in the wind!
      texKey = 'ivory_victory';
      frame = Math.floor(this.time.now / 210) % 4;
      flipX = f.facing === -1;
    } else if (f.state === 'evade') {
      texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
      frame = 2;
      angle = f.evadeDir * 12;
    } else if (f.state === 'kick' && f.activeKickCombo !== null) {
      const style = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
      const stepDur = Math.max(0.01, f.kickStepDuration);
      const prog = Phaser.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
      const spinA = `${prefix}_spin_a`;
      const useSpin = style.index >= 2 && hasTex(spinA);
      texKey = useSpin ? spinA : hasTex(kickKey) ? kickKey : f.def.key;
      frame = Math.min(3, Math.floor(prog * 4));
      flipX = useSpin ? f.facing === -1 : f.facing === 1;
      const arc = Math.sin(prog * Math.PI);
      offsetX = f.facing * 18 * arc * this.unitScale;
      offsetY = -style.liftPx * 0.45 * arc * this.unitScale;
    } else if (f.state === 'kick') {
      const { step } = this.getWinterAttackStep(f.def.id, f.hollyAttackElapsedMs);
      const resolvedAtlas =
        step.atlas === 'holly_turn'
          ? turnKey
          : step.atlas === 'holly_kick'
            ? kickKey
            : step.atlas === 'fighter_09'
              ? f.def.key
              : step.atlas;
      texKey = hasTex(resolvedAtlas) ? resolvedAtlas : f.def.key;
      frame = step.frame;
      // When opponent is on right (hollyAttackFacing === 1): turn uses flipX=false, kick uses flipX=true (faces left, kicks right)
      // Mirror entire sequence when opponent is on left (hollyAttackFacing === -1)
      flipX = step.invertFlip ? f.hollyAttackFacing === 1 : f.hollyAttackFacing === -1;
      if (step.strikeIndex >= 0) {
        offsetX = f.hollyAttackFacing * 18 * this.unitScale;
      }
    } else if (f.state === 'walk_fwd') {
      if (Math.abs(f.actualVx) < 12) {
        texKey = f.def.key;
        frame = Math.floor(this.time.now / 180) % 4;
      } else {
        texKey = hasTex(fwdKey) ? fwdKey : f.def.key;
        frame = Math.floor(f.walkCycle * 0.5) % 4;
        // Snow trailing behind movement (visual only, out of collision bounds)
        if (f.hollySnowSprite && hasTex('holly_snow')) {
          const snowFrame = Math.floor(f.walkCycle * 0.5) % 4;
          const moveDir = f.actualVx >= 0 ? 1 : -1;
          f.hollySnowSprite
            .setTexture('holly_snow', snowFrame)
            .setOrigin(0.5, 0.78)
            .setFlipX(moveDir === -1)
            .setScale(hollyScale * 0.72)
            .setAlpha(0.86)
            .setPosition(sx - moveDir * 44 * this.unitScale, this.floorScreenY + 2 * this.unitScale)
            .setVisible(true);
        }
      }
    } else if (f.state === 'walk_back') {
      if (Math.abs(f.actualVx) < 12) {
        texKey = f.def.key;
        frame = Math.floor(this.time.now / 180) % 4;
      } else {
        texKey = hasTex(backKey) ? backKey : f.def.key;
        frame = Math.floor(f.walkCycle * 0.5) % 4;
        // Snow trailing behind movement direction
        if (f.hollySnowSprite && hasTex('holly_snow')) {
          const snowFrame = Math.floor(f.walkCycle * 0.5) % 4;
          const moveDir = f.actualVx >= 0 ? 1 : -1;
          f.hollySnowSprite
            .setTexture('holly_snow', snowFrame)
            .setOrigin(0.5, 0.78)
            .setFlipX(moveDir === -1)
            .setScale(hollyScale * 0.72)
            .setAlpha(0.86)
            .setPosition(sx - moveDir * 44 * this.unitScale, this.floorScreenY + 2 * this.unitScale)
            .setVisible(true);
        }
      }
    } else if (f.state === 'crouch') {
      // Crouch 0-3 and hold low at 3
      texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
      frame = Math.min(3, Math.floor(f.hollyCrouchLevel));
    } else if (f.state === 'jump') {
      // Knee bend -> jump 0, 1, 2, 1, 3 on the existing jump arc
      const arcProg = Phaser.Math.Clamp((f.vy - JUMP_VEL) / (-2 * JUMP_VEL), 0, 0.999);
      const jumpPhase = [0, 1, 2, 1, 3][Math.min(4, Math.floor(arcProg * 5))];
      if (jumpPhase === 0) {
        texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
        frame = 1;
      } else if (jumpPhase === 1) {
        texKey = hasTex(fwdKey) ? fwdKey : f.def.key;
        frame = 0;
      } else if (jumpPhase === 2) {
        texKey = hasTex(fwdKey) ? fwdKey : f.def.key;
        frame = 1;
      } else {
        texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
        frame = 2;
      }
    } else if (f.state === 'hit') {
      // Play hit 0-3 on damaging hit (spits red blood drawn in sprites; never replaced with frost)
      texKey = hasTex(hitKey) ? hitKey : f.def.key;
      const dur = Math.max(0.05, f.hollyHitDuration);
      const prog = Phaser.Math.Clamp((dur - f.stateTimer) / dur, 0, 0.999);
      frame = Math.min(3, Math.floor(prog * 4));
      if (f.stateTimer > dur * 0.5) {
        offsetX = -f.facing * 6 * this.unitScale;
      }
    } else if (f.state === 'electrocute') {
      const xrayKey = `${prefix}_xray`;
      const strobe = Math.floor(this.time.now / 55) % 2;
      if (hasTex(xrayKey)) {
        texKey = xrayKey;
        frame = strobe;
      } else {
        texKey = hasTex(hitKey) ? hitKey : f.def.key;
        frame = strobe === 0 ? 1 : 2;
      }
      offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
    } else if (f.state === 'knockdown') {
      // Genuine 4-stage articulated collapse/fall sequence on the stage floor (both Holly & Ivory!)
      const fallKey = `${prefix}_fall`;
      if (hasTex(fallKey)) {
        texKey = fallKey;
        angle = 0;
        offsetY = 0;
        if (f.knockdownTime < 0.15) {
          frame = 0;
        } else if (f.knockdownTime < 0.31) {
          frame = 1;
        } else if (f.knockdownTime < 0.52) {
          frame = 2;
        } else {
          frame = 3;
        }
      } else {
        texKey = hasTex(crouchKey) ? crouchKey : f.def.key;
        frame = 3;
        angle = 0;
      }
    } else {
      // Idle: check landing transition (crouch 2, 1), crouch reverse rise (2, 1, 0), or guard 0-3 + breath 0-3!
      if (f.hollyLandTimer > 0 && hasTex(crouchKey)) {
        texKey = crouchKey;
        frame = f.hollyLandTimer > 0.06 ? 2 : 1;
      } else if (f.hollyCrouchLevel > 0.15 && hasTex(crouchKey)) {
        texKey = crouchKey;
        frame = Math.min(2, Math.floor(f.hollyCrouchLevel));
      } else {
        // Loop guard 0-3 with planted boots + cold vapor breath 0-3!
        texKey = f.def.key;
        frame = Math.floor(this.time.now / 180) % 4;
        if (f.hollyBreathSprite && hasTex('holly_breath')) {
          // Periodic cold vapor exhale cycle (1.35s exhale every 2.4s)
          const breathCycle = ((this.time.now + (f.isPlayer ? 0 : 900)) % 2400) / 1000;
          if (breathCycle < 1.35) {
            const bFrame = Math.min(3, Math.floor((breathCycle / 1.35) * 4));
            const bAlpha = breathCycle < 0.2 ? breathCycle / 0.2 : breathCycle > 1.0 ? (1.35 - breathCycle) / 0.35 : 0.82;
            f.hollyBreathSprite
              .setTexture('holly_breath', bFrame)
              .setOrigin(f.facing === 1 ? 0.18 : 0.82, 0.52)
              .setFlipX(f.facing === -1)
              .setScale(hollyScale * 0.42)
              .setAlpha(Phaser.Math.Clamp(bAlpha, 0, 0.85))
              .setPosition(
                sx + f.facing * 18 * this.unitScale,
                sy - charHPx * 0.83
              )
              .setVisible(true);
          }
        }
      }
    }

    if (f.sprite.texture.key !== texKey) {
      f.sprite.setTexture(texKey, frame);
    } else {
      f.sprite.setFrame(frame);
    }

    f.sprite
      .setOrigin(HOLLY_ORIGIN_X, HOLLY_ORIGIN_Y)
      .setFlipX(flipX)
      .setScale(hollyScale, hollyScale) // Strictly one consistent scale throughout!
      .setAngle(angle)
      .setPosition(sx + offsetX, sy + offsetY);

    if (f.state === 'electrocute') {
      // Clear tint so the white-on-navy / black-on-cyan X-ray skeleton pops at 100% contrast!
      f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    } else if (f.flashTimer > 0) {
      f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
    } else {
      f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }
  }

  private syncAnkharaSprite(
    f: FighterEntity,
    sx: number,
    sy: number,
    baseSpriteScale: number
  ): void {
    const ankharaScale = baseSpriteScale * ANKHARA_SCALE_FACTOR;
    const hasTex = (k: string) => this.textures.exists(k);

    let texKey = f.def.key; // 'fighter_14' -> ankhara_guard (0: guard, 1: crouch1, 2: crouch2, 3: low crouch)
    let frame = 0;
    let flipX = f.facing === -1;
    let angle = 0;
    let offsetX = 0;
    let offsetY = 0;
    let scaleYMult = 1;

    if ((f.state === 'walk_fwd' || f.state === 'walk_back') && Math.abs(f.actualVx) >= 12) {
      const walkAnimKey = f.state === 'walk_fwd' ? 'ankhara_walk_fwd' : 'ankhara_walk_back';
      const metaKey = `${walkAnimKey}__anims`;
      const meta = this.cache.json.get(metaKey) as
        | { origin?: [number, number]; cycleSeconds?: number; strideHeights?: number }
        | undefined;
      if (!this.anims.exists(walkAnimKey) && meta) {
        this.anims.fromJSON(meta as Phaser.Types.Animations.JSONAnimations);
      }
      if (this.anims.exists(walkAnimKey)) {
        const originX = meta?.origin?.[0] ?? 0.5;
        const originY = meta?.origin?.[1] ?? 0.9922;
        const cycleSeconds = meta?.cycleSeconds ?? (f.state === 'walk_fwd' ? 1.4 : 1.1);
        const strideHeights = meta?.strideHeights ?? 0.72;
        const onScreenHeight = 212 * baseSpriteScale;
        const speedPx = Math.abs(f.actualVx) * (this.viewW / ARENA_W);
        const gaitRate = Phaser.Math.Clamp(
          (speedPx * cycleSeconds) / (strideHeights * Math.max(1, onScreenHeight)),
          0.55,
          2.2
        );

        if (f.sprite.anims.currentAnim?.key !== walkAnimKey || !f.sprite.anims.isPlaying) {
          f.sprite.play(walkAnimKey, true);
        }
        f.sprite.anims.timeScale = gaitRate;
        const walkScale = ankharaScale * 0.91;
        f.sprite
          .setOrigin(originX, originY)
          .setFlipX(flipX)
          .setScale(walkScale, walkScale)
          .setAngle(0)
          .setPosition(sx, sy);

        if (f.flashTimer > 0) {
          f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
        } else {
          f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
        return;
      }
    }

    // Stop any active walk loop before switching to static/atlas poses
    if (f.sprite.anims.isPlaying) {
      f.sprite.anims.stop();
    }
    f.sprite.anims.timeScale = 1;

    if (f.state === 'evade') {
      texKey = hasTex('ankhara_move') ? 'ankhara_move' : f.def.key;
      frame = 2;
      angle = f.evadeDir * 14;
    } else if (f.state === 'kick' && f.activeKickCombo !== null) {
      const style = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
      const stepDur = Math.max(0.01, f.kickStepDuration);
      const prog = Phaser.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
      texKey = hasTex('ankhara_kick') ? 'ankhara_kick' : f.def.key;
      frame = (f.kickComboStep + Math.floor(prog * 4)) % 4;
      const arc = Math.sin(prog * Math.PI);
      offsetX = f.facing * 20 * arc * this.unitScale;
      offsetY = -style.liftPx * 0.5 * arc * this.unitScale;
    } else if (f.state === 'kick') {
      flipX = f.ankharaAttackFacing === -1;
      if (f.ankharaAttackPhase === 'launch') {
        texKey = hasTex('ankhara_move') ? 'ankhara_move' : f.def.key;
        const p = Phaser.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_LAUNCH_MS, 0, 0.999);
        // Lunge (0) -> Heroic Leap (1) -> Inverted Handstand Windup (3)
        frame = p < 0.3 ? 0 : p < 0.65 ? 1 : 3;
      } else if (f.ankharaAttackPhase === 'spin') {
        // Upside-down inverted handstand split kick floating at opponent's eye level!
        texKey = hasTex('ankhara_kick') ? 'ankhara_kick' : f.def.key;
        const p = Phaser.Math.Clamp(f.ankharaPhaseElapsedMs / ANKHARA_SPIN_MS, 0, 0.999);
        frame = Math.min(3, Math.floor(p * 4));
      } else {
        // Mid-air tuck descent back to the marble floor
        texKey = hasTex('ankhara_move') ? 'ankhara_move' : f.def.key;
        frame = 2;
      }
    } else if (f.state === 'walk_fwd') {
      if (Math.abs(f.actualVx) < 12) {
        texKey = f.def.key;
        frame = 0;
      } else {
        // Fallback if walk pack is unavailable
        const step = Math.floor(f.walkCycle * 0.5) % 4;
        if (step === 1 || step === 3) {
          texKey = hasTex('ankhara_move') ? 'ankhara_move' : f.def.key;
          frame = 0;
        } else {
          texKey = f.def.key;
          frame = step === 0 ? 0 : 1;
        }
      }
    } else if (f.state === 'walk_back') {
      if (Math.abs(f.actualVx) < 12) {
        texKey = f.def.key;
        frame = 0;
      } else {
        const step = Math.floor(f.walkCycle * 0.5) % 4;
        texKey = f.def.key;
        frame = step === 1 || step === 3 ? 1 : 0;
      }
    } else if (f.state === 'crouch') {
      texKey = f.def.key;
      frame = Math.min(3, Math.max(1, Math.floor(f.ankharaCrouchLevel)));
    } else if (f.state === 'jump') {
      texKey = hasTex('ankhara_move') ? 'ankhara_move' : f.def.key;
      if (f.vy < -140) {
        frame = 1; // Heroic soaring leap
      } else if (f.vy < 180) {
        frame = 2; // Mid-air tuck
      } else {
        frame = 1;
      }
    } else if (f.state === 'hit') {
      // 6-frame hit recoil atlas: row 0 (0..2) upper-body snap, row 1 (3..5) gut crunch
      texKey = hasTex('ankhara_hit') ? 'ankhara_hit' : f.def.key;
      const dur = Math.max(0.05, f.hollyHitDuration);
      const prog = Phaser.Math.Clamp((dur - f.stateTimer) / dur, 0, 0.999);
      const base = f.ankharaHitVariant === 0 ? 0 : 3;
      frame = base + Math.min(2, Math.floor(prog * 3));
      if (f.stateTimer > dur * 0.5) {
        offsetX = -f.facing * 7 * this.unitScale;
      }
    } else if (f.state === 'electrocute') {
      const strobe = Math.floor(this.time.now / 55) % 2;
      if (hasTex('ankhara_xray')) {
        texKey = 'ankhara_xray';
        frame = strobe;
      } else {
        texKey = hasTex('ankhara_hit') ? 'ankhara_hit' : f.def.key;
        frame = strobe === 0 ? 1 : 4;
      }
      offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
    } else if (f.state === 'knockdown') {
      // 4-stage articulated collapse/knockdown sequence on the stage floor!
      texKey = hasTex('ankhara_fall') ? 'ankhara_fall' : f.def.key;
      if (f.knockdownTime < 0.16) {
        frame = 0;
      } else if (f.knockdownTime < 0.34) {
        frame = 1;
      } else if (f.knockdownTime < 0.54) {
        frame = 2;
      } else {
        frame = 3;
      }
    } else {
      // Idle: smooth reverse rise from crouch or grounded standing guard (no cardboard stretching!)
      texKey = f.def.key;
      if (f.ankharaCrouchLevel > 0.2) {
        frame = Math.min(2, Math.floor(f.ankharaCrouchLevel));
      } else {
        frame = 0;
      }
    }

    if (f.sprite.texture.key !== texKey) {
      f.sprite.setTexture(texKey, frame);
    } else {
      f.sprite.setFrame(frame);
    }

    f.sprite
      .setOrigin(ANKHARA_ORIGIN_X, ANKHARA_ORIGIN_Y)
      .setFlipX(flipX)
      .setScale(ankharaScale, ankharaScale * scaleYMult)
      .setAngle(angle)
      .setPosition(sx + offsetX, sy + offsetY);

    if (f.state === 'electrocute') {
      f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    } else if (f.flashTimer > 0) {
      f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
    } else if (f.state === 'evade') {
      f.sprite.setTint(0x7dd3fc).setTintMode(Phaser.TintModes.MULTIPLY);
    } else {
      f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }
  }

  private syncCustomMoveSprite(
    f: FighterEntity,
    sx: number,
    sy: number,
    baseSpriteScale: number
  ): void {
    const isKei = isKeisha(f.def.id);
    const moveScale = isKei ? baseSpriteScale * KEISHA_SCALE_FACTOR : baseSpriteScale;
    const walkScale = isKei ? baseSpriteScale * KEISHA_WALK_SCALE : baseSpriteScale;
    let origX = isKei ? KEISHA_ORIGIN_X : COMBO_ORIGIN_X;
    let origY = isKei ? KEISHA_ORIGIN_Y : COMBO_ORIGIN_Y;
    let activeScale = moveScale;
    const sigKick = getSignatureKickConfig(f.def.id);
    const walkCfg = getWalkAtlasConfig(f.def.id);
    const kickKey = sigKick?.textureKey ?? '';
    const hasKick = this.textures.exists(kickKey);
    let texKey = f.def.key;
    let frame = 0;
    let flipX = f.facing === -1;
    let angle = 0;
    let offsetX = 0;
    let offsetY = 0;

    if (f.state === 'idle') {
      frame = Math.sin(f.breathePhase) > 0.2 ? 11 : 0;
    } else if (f.state === 'walk_fwd') {
      if (Math.abs(f.actualVx) < 12) {
        frame = Math.sin(f.breathePhase) > 0.2 ? 11 : 0;
      } else if (walkCfg && this.textures.exists(walkCfg.fwdKey)) {
        texKey = walkCfg.fwdKey;
        frame = walkCfg.fwdRowOffset + (Math.floor(f.walkCycle * 0.5) % walkCfg.fwdFrames);
        origX = WALK_ORIGIN_X;
        origY = WALK_ORIGIN_Y;
        activeScale = walkScale;
      } else {
        const seq = [1, 2, 0, 11];
        frame = seq[Math.floor(f.walkCycle * 0.65) % seq.length];
      }
    } else if (f.state === 'walk_back') {
      if (Math.abs(f.actualVx) < 12) {
        frame = Math.sin(f.breathePhase) > 0.2 ? 11 : 0;
      } else if (walkCfg && this.textures.exists(walkCfg.backKey)) {
        texKey = walkCfg.backKey;
        frame = walkCfg.backRowOffset + (Math.floor(f.walkCycle * 0.5) % walkCfg.backFrames);
        origX = WALK_ORIGIN_X;
        origY = WALK_ORIGIN_Y;
        activeScale = walkScale;
      } else {
        const seq = [11, 0, 2, 1];
        frame = seq[Math.floor(f.walkCycle * 0.65) % seq.length];
      }
    } else if (f.state === 'crouch') {
      frame = 5;
    } else if (f.state === 'jump') {
      frame = f.vy > 220 ? 7 : 6;
    } else if (f.state === 'evade') {
      frame = 10;
      angle = f.evadeDir * 10;
    } else if (f.state === 'kick') {
      if (f.activeKickCombo !== null && hasKick) {
        const style = getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep);
        const stepDur = Math.max(0.01, f.kickStepDuration);
        const prog = Phaser.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
        const comboFrameTables: Record<number, readonly [readonly number[], readonly number[], readonly number[]]> = {
          0: [[1, 2, 3], [4, 5, 6], [6, 7, 11]],
          1: [[2, 3, 8], [3, 4, 9], [7, 8, 11]],
          2: [[3, 5, 6], [5, 6, 7], [6, 7, 8]],
          3: [[0, 4, 5], [5, 6, 7], [6, 7, 9]],
        };
        const stepFrames = (comboFrameTables[style.index] ?? comboFrameTables[0])[Math.min(2, f.kickComboStep)];
        texKey = kickKey;
        frame = stepFrames[Math.min(stepFrames.length - 1, Math.floor(prog * stepFrames.length))];
        const arc = Math.sin(prog * Math.PI);
        offsetX = f.facing * 14 * arc * this.unitScale;
        offsetY = -style.liftPx * 0.35 * arc * this.unitScale;
      } else if (hasKick) {
        texKey = kickKey;
        if (sigKick) {
          const { step } = getSignatureKickStep(sigKick, f.sigKickElapsedMs);
          frame = step.frame;
          if (step.strikeIndex >= 0) {
            offsetX = f.facing * 10 * this.unitScale;
          }
        }
      }
    } else if (f.state === 'hit') {
      frame = 8;
      const shake = f.stateTimer > 0.16 ? Math.sin(this.time.now * 0.08) * 5 * this.unitScale : 0;
      offsetX = -f.facing * 10 * this.unitScale + shake;
    } else if (f.state === 'electrocute') {
      frame = 8;
      const strobe = Math.floor(this.time.now / 52) % 2;
      offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
    } else if (f.state === 'knockdown') {
      frame = f.knockdownTime < 0.18 ? 8 : 9;
    }

    if (f.sprite.texture.key !== texKey) {
      f.sprite.setTexture(texKey, frame);
    } else {
      f.sprite.setFrame(frame);
    }

    f.sprite
      .setOrigin(origX, origY)
      .setFlipX(flipX)
      .setScale(activeScale, activeScale)
      .setAngle(angle)
      .setPosition(sx + offsetX, sy + offsetY)
      .setAlpha(f.state === 'evade' ? 0.72 : 1);

    if (f.state === 'evade') {
      f.sprite.setTint(0x7dd3fc).setTintMode(Phaser.TintModes.MULTIPLY);
    } else if (f.state === 'electrocute') {
      const strobe = Math.floor(this.time.now / 52) % 2;
      f.sprite.setTint(strobe === 0 ? 0x67e8f9 : 0xe0f2fe).setTintMode(Phaser.TintModes.MULTIPLY);
    } else if (f.flashTimer > 0) {
      f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
    } else {
      f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }
  }

  private syncFighterDodgeSprite(
    f: FighterEntity,
    dodgeKey: string,
    sx: number,
    sy: number,
    baseSpriteScale: number
  ): void {
    // Hide auxiliary winter FX and stop any active walk animation loop
    f.hollyBreathSprite?.setVisible(false);
    f.hollySnowSprite?.setVisible(false);
    if (f.sprite.anims.isPlaying) {
      f.sprite.anims.stop();
    }
    f.sprite.anims.timeScale = 1;

    // 4-frame Capoeira esquiva / slip-dodge cadence:
    // 0: quick anticipation dip -> 1: deep low esquiva -> 2: low slip-glide recovery -> 3: spring back up
    const prog = Phaser.Math.Clamp((EVADE_DURATION - f.stateTimer) / EVADE_DURATION, 0, 0.999);
    const frame = prog < 0.16 ? 0 : prog < 0.56 ? 1 : prog < 0.84 ? 2 : 3;
    const dodgeScale = isKeisha(f.def.id) ? baseSpriteScale * KEISHA_DODGE_SCALE : baseSpriteScale;

    if (f.sprite.texture.key !== dodgeKey) {
      f.sprite.setTexture(dodgeKey, frame);
    } else {
      f.sprite.setFrame(frame);
    }

    f.sprite
      .setOrigin(DODGE_ORIGIN_X, DODGE_ORIGIN_Y)
      .setFlipX(f.facing === -1)
      .setScale(dodgeScale, dodgeScale)
      .setAngle(0)
      .setAlpha(0.9)
      .setPosition(sx, sy);

    if (f.flashTimer > 0) {
      f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
    } else {
      f.sprite.setTint(0xe0f2fe).setTintMode(Phaser.TintModes.MULTIPLY);
    }
  }

  private syncFighterComboSprite(
    f: FighterEntity,
    comboKey: string,
    sx: number,
    sy: number,
    baseSpriteScale: number
  ): void {
    // Hide auxiliary winter FX and stop any active walk animation loop
    f.hollyBreathSprite?.setVisible(false);
    f.hollySnowSprite?.setVisible(false);
    if (f.sprite.anims.isPlaying) {
      f.sprite.anims.stop();
    }
    f.sprite.anims.timeScale = 1;

    const style = getFighterComboStyle(f.def.id, f.activeKickCombo ?? 0, f.kickComboStep);
    const row = Phaser.Math.Clamp(style.rowByStep?.[f.kickComboStep] ?? style.index, 0, 3);
    const stepDur = Math.max(0.01, f.kickStepDuration);
    const prog = Phaser.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);

    // Each row has 4 distinct frames: 0 = windup/chamber, 1 = launch/swing, 2 = full-extension strike, 3 = recovery.
    // Hit 1 chambers and snaps, Hit 2 chains rapidly through peak extension, Hit 3 drives full-power impact + recovery!
    const stepSeqs: readonly (readonly number[])[] = [
      [0, 1, 2, 1],
      [1, 2, 2, 1],
      [0, 1, 2, 2, 3],
    ];
    const seq = stepSeqs[Math.min(2, f.kickComboStep)];
    const col = seq[Math.min(seq.length - 1, Math.floor(prog * seq.length))];
    const frame = row * 4 + col;

    const arc = Math.sin(prog * Math.PI);
    const lungePx = style.index === 2 ? 18 : style.index === 3 ? 16 : style.index === 1 ? 14 : 12;
    const liftPx = style.lowSweep ? 0 : style.index === 3 ? 18 : style.index === 0 ? 12 : 6;
    const offsetX = f.facing * lungePx * arc * this.unitScale;
    const offsetY = -liftPx * arc * this.unitScale;
    const comboScale = isKeisha(f.def.id) ? baseSpriteScale * KEISHA_COMBO_SCALE : baseSpriteScale;

    if (f.sprite.texture.key !== comboKey) {
      f.sprite.setTexture(comboKey, frame);
    } else {
      f.sprite.setFrame(frame);
    }

    f.sprite
      .setOrigin(COMBO_ORIGIN_X, COMBO_ORIGIN_Y)
      .setFlipX(f.facing === -1)
      .setScale(comboScale, comboScale)
      .setAngle(0)
      .setAlpha(1)
      .setPosition(sx + offsetX, sy + offsetY);

    if (f.flashTimer > 0) {
      f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
    } else {
      f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }
  }

  private lowGameFrame(f: FighterEntity): number {
    if (this.openingTime > 0) return 5;
    if (f.state === 'evade' && f.role) {
      const fraction = 1 - f.stateTimer / EVADE_DURATION;
      return Phaser.Math.Clamp(Math.floor(fraction * 6), 0, 5);
    }
    if (f.state === 'crouch') return f.feintTimer > 0 ? 5 : 0;
    return f.weightShift > 0 && (f.state === 'walk_fwd' || f.state === 'walk_back') ? 5 : -1;
  }

  private syncFighterSprites(): void {
    const baseSpriteScale = this.getFighterScale();
    const charHPx = 212 * baseSpriteScale;
    const shadowUnit = baseSpriteScale / 1.8;

    for (const f of [this.p1, this.p2]) {
      const sx = this.toScreenX(f.x);
      const sy = this.toScreenY(f.y);
      const baseKey = f.def.key;
      const actionsKey = `${f.def.key}_actions`;
      const walkKey = `${f.def.key}_walk`;

      const heightRatio = Phaser.Math.Clamp(1 + f.y / 360, 0.45, 1);
      const isLowComboSweep =
        f.state === 'kick' && f.activeKickCombo !== null && getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep).lowSweep;
      const shadowScaleX =
        f.state === 'knockdown' && f.knockdownTime >= 0.45
          ? 1.55
          : isLowComboSweep
            ? 1.32
            : f.state === 'crouch' || f.state === 'evade'
              ? 1.14
              : 1.0;
      f.shadow
        .setPosition(sx, this.floorScreenY + 4)
        .setScale(shadowUnit * heightRatio * shadowScaleX, shadowUnit * 0.85 * heightRatio);

      f.sprite.setVisible(true).setAlpha(1);

      const dodgeCfg = f.state === 'evade' ? getDodgeAtlasConfig(f.def.id) : null;
      const comboCfg =
        f.state === 'kick' && f.activeKickCombo !== null
          ? getComboAtlasConfig(f.def.id)
          : null;
      const lowFrame = this.lowGameFrame(f);
      const lowSheet = 'angola_' + f.def.id;
      if (lowFrame >= 0 && this.textures.exists(lowSheet)) {
        f.hollyBreathSprite?.setVisible(false);
        f.hollySnowSprite?.setVisible(false);
        if (f.sprite.anims.isPlaying) f.sprite.anims.stop();
        f.sprite.anims.timeScale = 1;
        f.sprite.setTexture(lowSheet, lowFrame).setOrigin(0.5, 240 / 256)
          .setScale(baseSpriteScale).setFlipX(f.facing === -1)
          .setPosition(sx, sy).setAngle(0).clearTint();
      } else if (
        this.roundPhase === 'fighting' && f.state === 'idle' && f.y >= 0 &&
        this.textures.exists('ginga_' + f.def.id)
      ) {
        // Draw authored footwork frames at a fixed floor anchor. Only the
        // pose changes during ginga, so the body and collision position stay put.
        f.hollyBreathSprite?.setVisible(false);
        f.hollySnowSprite?.setVisible(false);
        if (f.sprite.anims.isPlaying) f.sprite.anims.stop();
        f.sprite.anims.timeScale = 1;
        const gingaFrame = Math.floor(this.gingaClock / 0.39) % 4;
        f.sprite.setTexture('ginga_' + f.def.id, gingaFrame)
          .setOrigin(0.5, 240 / 256).setScale(baseSpriteScale)
          .setFlipX(f.facing === -1).setPosition(sx, sy).setAngle(0);
        if (f.flashTimer > 0) {
          f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
        } else {
          f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      } else if (dodgeCfg && this.textures.exists(dodgeCfg.textureKey)) {
        this.syncFighterDodgeSprite(f, dodgeCfg.textureKey, sx, sy, baseSpriteScale);
      } else if (comboCfg && this.textures.exists(comboCfg.textureKey)) {
        this.syncFighterComboSprite(f, comboCfg.textureKey, sx, sy, baseSpriteScale);
      } else if (isKeisha(f.def.id) || isCustomMoveFighter(f.def.id)) {
        this.syncCustomMoveSprite(f, sx, sy, baseSpriteScale);
      } else if (isAnkhara(f.def.id)) {
        this.syncAnkharaSprite(f, sx, sy, baseSpriteScale);
      } else if (isWinterTwin(f.def.id)) {
        this.syncHollySprite(f, sx, sy, baseSpriteScale, charHPx);
      } else if (
        f.state === 'kick' &&
        f.activeKickCombo === null &&
        isAmber(f.def.id) &&
        this.textures.exists('fighter_08_cartwheel')
      ) {
        const { step } = this.getAmberCartwheelStep(f.amberKickElapsedMs);
        const cartwheelScale = this.getAmberCartwheelScale();
        const dir = f.amberKickFacing;
        const logicalPerPxX = this.getAmberLogicalPerPxX();
        const effectiveAnchorX = f.x - dir * step.offsetPx * logicalPerPxX;
        const anchorSx = this.toScreenX(effectiveAnchorX);
        const drawSx =
          anchorSx + dir * (AMBER_CARTWHEEL_CELL_W * 0.5 - AMBER_CARTWHEEL_ANCHOR_X) * cartwheelScale;
        if (f.sprite.texture.key !== 'fighter_08_cartwheel') {
          f.sprite.setTexture('fighter_08_cartwheel', step.frame);
        } else {
          f.sprite.setFrame(step.frame);
        }
        f.sprite
          .setOrigin(0.5, AMBER_CARTWHEEL_FLOOR_Y / AMBER_CARTWHEEL_CELL_H)
          .setFlipX(dir === -1)
          .setScale(cartwheelScale, cartwheelScale)
          .setAngle(0)
          .setAlpha(1)
          .setPosition(drawSx, this.floorScreenY);
        if (f.flashTimer > 0) {
          f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
        } else {
          f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      } else {
        let texKey = baseKey;
        let frame = 0;
        let angle = 0;
        let offsetY = 0;
        let offsetX = 0;

        if (f.state === 'idle') {
          texKey = baseKey;
          const inhale = Math.sin(f.breathePhase) > 0.15;
          const blinking = f.blinkDuration > 0;
          frame = inhale ? (blinking ? 13 : 12) : blinking ? 11 : 0;
        } else if (f.state === 'walk_fwd') {
          if (Math.abs(f.actualVx) < 12) {
            texKey = baseKey;
            const inhale = Math.sin(f.breathePhase) > 0.15;
            const blinking = f.blinkDuration > 0;
            frame = inhale ? (blinking ? 13 : 12) : blinking ? 11 : 0;
          } else if (this.textures.exists(walkKey)) {
            texKey = walkKey;
            frame = Math.floor(f.walkCycle) % 8;
          } else {
            texKey = actionsKey;
            frame = Math.floor(f.walkCycle * 0.5) % 4;
          }
        } else if (f.state === 'walk_back') {
          const walkCfg = getWalkAtlasConfig(f.def.id);
          if (Math.abs(f.actualVx) < 12) {
            texKey = baseKey;
            const inhale = Math.sin(f.breathePhase) > 0.15;
            const blinking = f.blinkDuration > 0;
            frame = inhale ? (blinking ? 13 : 12) : blinking ? 11 : 0;
          } else if (walkCfg && this.textures.exists(walkCfg.backKey)) {
            texKey = walkCfg.backKey;
            frame = walkCfg.backRowOffset + (Math.floor(f.walkCycle * 0.5) % walkCfg.backFrames);
          } else if (this.textures.exists(walkKey)) {
            texKey = walkKey;
            frame = 7 - (Math.floor(f.walkCycle) % 8);
          } else {
            texKey = actionsKey;
            const backSeq = [3, 2, 1, 0];
            frame = backSeq[Math.floor(f.walkCycle * 0.5) % 4];
          }
        } else if (f.state === 'crouch') {
          texKey = actionsKey;
          frame = 12;
        } else if (f.state === 'evade') {
          texKey = actionsKey;
          frame = 5;
          angle = f.evadeDir * 14;
        } else if (f.state === 'jump') {
          texKey = actionsKey;
          frame = f.vy < -140 ? 4 : f.vy < 180 ? 5 : 4;
        } else if (f.state === 'kick') {
          const stepDur = Math.max(0.01, f.kickStepDuration);
          const progress = Phaser.Math.Clamp((stepDur - f.stateTimer) / stepDur, 0, 0.999);
          const comboStyle =
            f.activeKickCombo !== null ? getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep) : null;
          if (comboStyle) {
            texKey = f.def.key;
            frame = Math.floor(progress * 9);
            if (progress >= 0.22 && progress <= 0.84) {
              const strikeArc = Math.sin(((progress - 0.22) / 0.62) * Math.PI);
              offsetX = f.facing * (20 + comboStyle.index * 4) * strikeArc * this.unitScale;
              offsetY = -comboStyle.liftPx * strikeArc * this.unitScale;
            }
          } else if (isRuby(f.def.id) && this.textures.exists('fighter_06_kick')) {
            texKey = 'fighter_06_kick';
            const { step } = this.getRubyKickStep(f.rubyKickElapsedMs);
            frame = step.frame;
            if (step.frame >= 4 && step.frame <= 11) {
              offsetX = f.facing * 8 * this.unitScale;
            }
          } else {
            const sigKick = getSignatureKickConfig(f.def.id);
            if (sigKick && this.textures.exists(sigKick.textureKey)) {
              texKey = sigKick.textureKey;
              const { step } = getSignatureKickStep(sigKick, f.sigKickElapsedMs);
              frame = step.frame;
              if (step.strikeIndex >= 0) {
                offsetX = f.facing * 8 * this.unitScale;
              }
            } else {
              texKey = f.def.key;
              frame = Math.floor(progress * 9);
              if (progress >= 0.24 && progress <= 0.84) {
                const strikeArc = Math.sin(((progress - 0.24) / 0.6) * Math.PI);
                offsetX = f.facing * 24 * strikeArc * this.unitScale;
                offsetY = -44 * strikeArc * this.unitScale;
              }
            }
          }
        } else if (f.state === 'hit') {
          texKey = actionsKey;
          frame = 7;
          const shake = f.stateTimer > 0.16 ? Math.sin(this.time.now * 0.08) * 5 * this.unitScale : 0;
          offsetX = -f.facing * 10 * this.unitScale + shake;
        } else if (f.state === 'electrocute') {
          texKey = baseKey;
          const strobe = Math.floor(this.time.now / 52) % 2;
          frame = strobe === 0 ? 9 : 10;
          offsetX = (strobe === 0 ? -6 : 6) * this.unitScale;
        } else if (f.state === 'knockdown') {
          texKey = actionsKey;
          if (f.knockdownTime < 0.16) frame = 8;
          else if (f.knockdownTime < 0.34) frame = 9;
          else if (f.knockdownTime < 0.56) frame = 10;
          else frame = 11;
        }

        if (f.sprite.texture.key !== texKey) {
          f.sprite.setTexture(texKey, frame);
        } else {
          f.sprite.setFrame(frame);
        }

        const activeSigKick =
          f.state === 'kick' && f.activeKickCombo === null ? getSignatureKickConfig(f.def.id) : null;
        const originX =
          activeSigKick && texKey === activeSigKick.textureKey ? activeSigKick.originX : 0.5;
        const originY =
          activeSigKick && texKey === activeSigKick.textureKey ? activeSigKick.originY : 0.968;

        f.sprite
          .setOrigin(originX, originY)
          .setFlipX(f.facing === -1)
          .setScale(baseSpriteScale, baseSpriteScale)
          .setAngle(angle)
          .setAlpha(f.state === 'evade' ? 0.72 : 1)
          .setPosition(sx + offsetX, sy + offsetY);

        if (f.state === 'evade') {
          f.sprite.setTint(0x7dd3fc).setTintMode(Phaser.TintModes.MULTIPLY);
        } else if (f.flashTimer > 0 && f.state !== 'electrocute') {
          f.sprite.setTint(0xff6b6b).setTintMode(Phaser.TintModes.MULTIPLY);
        } else {
          f.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      }

      if (f.state === 'kick' && (f.commentTimer <= 0 || f.commentDelay > 0)) {
        const comboStyle =
          f.activeKickCombo !== null ? getFighterComboStyle(f.def.id, f.activeKickCombo, f.kickComboStep) : null;
        if (comboStyle) {
          f.styleBadge
            .setVisible(true)
            .setText(`${comboStyle.name}!`)
            .setColor(comboStyle.hex)
            .setPosition(sx, Math.max(108, sy - charHPx - 16));
        } else {
          f.styleBadge
            .setVisible(true)
            .setText(f.def.kickName)
            .setColor(f.def.accentHex)
            .setPosition(sx, Math.max(108, sy - charHPx - 16));
        }
      } else {
        f.styleBadge.setVisible(false);
      }

      // 1960s Comic Book speech balloon cleanly above fighter
      f.commentGfx.clear();
      if (
        f.commentDelay <= 0 &&
        f.commentTimer > 0 &&
        (this.roundPhase === 'fighting' || this.roundPhase === 'round_end')
      ) {
        const fadeAlpha = Phaser.Math.Clamp(f.commentTimer / 0.45, 0, 1);
        const compact = this.viewH < 500 || this.viewW < 860;
        f.commentTxt
          .setFontSize(compact ? 9.5 : 11.5)
          .setWordWrapWidth(compact ? 175 : 235)
          .setAlpha(fadeAlpha)
          .setVisible(true);

        const padX = compact ? 10 : 14;
        const padY = compact ? 6 : 8;
        const bw = f.commentTxt.width + padX * 2;
        const bh = f.commentTxt.height + padY * 2;

        const visualH = f.state === 'crouch' ? charHPx * 0.72 : charHPx;
        const minTop = Math.max(this.viewH * 0.275, compact ? 114 : 184) + bh / 2;
        const targetY = Math.max(minTop, sy - visualH - bh / 2 - 12);
        const sideOffset = (f.isPlayer ? -115 : 115) * this.unitScale;
        const minX = f.isPlayer ? bw / 2 + 12 : Math.max(bw / 2 + 12, this.viewW * 0.51 + bw / 2);
        const maxX = f.isPlayer ? Math.min(this.viewW - bw / 2 - 12, this.viewW * 0.49 - bw / 2) : this.viewW - bw / 2 - 12;
        const clampedX = minX <= maxX
          ? Phaser.Math.Clamp(sx + sideOffset, minX, maxX)
          : Phaser.Math.Clamp(sx, bw / 2 + 12, this.viewW - bw / 2 - 12);

        f.commentTxt.setPosition(clampedX, targetY);

        // Hard black comic offset drop shadow
        f.commentGfx.fillStyle(0x090611, 0.88 * fadeAlpha);
        f.commentGfx.fillRoundedRect(clampedX - bw / 2 + 4, targetY - bh / 2 + 4, bw, bh, 12);

        // Crisp cream-white 1960s comic speech balloon with thick black ink border
        f.commentGfx.fillStyle(0xfffbeb, 0.98 * fadeAlpha);
        f.commentGfx.lineStyle(3, 0x090611, fadeAlpha);
        f.commentGfx.fillRoundedRect(clampedX - bw / 2, targetY - bh / 2, bw, bh, 12);
        f.commentGfx.strokeRoundedRect(clampedX - bw / 2, targetY - bh / 2, bw, bh, 12);

        // Crisp inked comic speech tail
        const tailX = Phaser.Math.Clamp(sx, clampedX - bw / 2 + 16, clampedX + bw / 2 - 16);
        f.commentGfx.fillStyle(0xfffbeb, 0.98 * fadeAlpha);
        f.commentGfx.fillTriangle(
          tailX - 7,
          targetY + bh / 2 - 2,
          tailX + 7,
          targetY + bh / 2 - 2,
          tailX,
          targetY + bh / 2 + 10
        );
        f.commentGfx.lineBetween(tailX - 7, targetY + bh / 2, tailX, targetY + bh / 2 + 10);
        f.commentGfx.lineBetween(tailX + 7, targetY + bh / 2, tailX, targetY + bh / 2 + 10);
      } else {
        f.commentTxt.setVisible(false);
      }
    }
  }

  private updateAndDrawIceAndShockEffects(dt: number): void {
    const g = this.iceOverlayGfx;
    if (!g) return;
    g.clear();

    const u = Math.max(0.55, this.unitScale);
    const charHPx = 212 * this.getFighterScale();

    for (const f of [this.p1, this.p2]) {
      const sx = this.toScreenX(f.x);
      const sy = this.toScreenY(f.y);
      const bodyH = isWinterTwin(f.def.id) ? charHPx * 1.04 : charHPx;

      if (f.state === 'electrocute') {
        // Crackling high-voltage electric arcs around the shocked fighter's X-ray skeleton!
        const strobe = Math.floor(this.time.now / 55) % 2;
        const arcCol = strobe === 0 ? 0x38bdf8 : 0xfde047;
        for (let b = 0; b < 3; b++) {
          const side = b === 0 ? -1 : b === 1 ? 1 : 0;
          const startX = sx + side * bodyH * 0.24 + Phaser.Math.FloatBetween(-12, 12) * u;
          const startY = sy - bodyH * (0.95 - b * 0.1);
          const endY = sy - bodyH * 0.08;
          g.lineStyle((b === 2 ? 3.2 : 2.2) * u, b === 2 ? 0xffffff : arcCol, 0.92);
          g.beginPath();
          g.moveTo(startX, startY);
          const segs = 5;
          for (let s = 1; s <= segs; s++) {
            const frac = s / segs;
            const bx =
              sx +
              side * bodyH * (0.28 - frac * 0.08) +
              Phaser.Math.FloatBetween(-18, 18) * u;
            const by = Phaser.Math.Linear(startY, endY, frac);
            g.lineTo(bx, by);
          }
          g.strokePath();
        }
      }
    }

    // Simulate & render flying comic ice crystal shards
    for (let i = this.iceShards.length - 1; i >= 0; i--) {
      const sh = this.iceShards[i];
      sh.life -= dt;
      if (sh.life <= 0) {
        this.iceShards.splice(i, 1);
        continue;
      }
      sh.vy += 680 * u * dt;
      sh.x += sh.vx * dt;
      sh.y += sh.vy * dt;
      sh.angle += sh.vAngle * dt;
      const alpha = Phaser.Math.Clamp(sh.life / Math.max(0.01, sh.maxLife * 0.65), 0, 1);
      const ca = Math.cos(sh.angle);
      const sa = Math.sin(sh.angle);
      const s = sh.size;
      const p1x = sh.x + ca * s;
      const p1y = sh.y + sa * s;
      const p2x = sh.x - sa * s * 0.55;
      const p2y = sh.y + ca * s * 0.55;
      const p3x = sh.x - ca * s * 0.85;
      const p3y = sh.y - sa * s * 0.85;
      const p4x = sh.x + sa * s * 0.45;
      const p4y = sh.y - ca * s * 0.45;

      g.fillStyle(sh.color, alpha * 0.92);
      g.lineStyle(1.8 * u, 0x090611, alpha * 0.95);
      g.beginPath();
      g.moveTo(p1x, p1y);
      g.lineTo(p2x, p2y);
      g.lineTo(p3x, p3y);
      g.lineTo(p4x, p4y);
      g.closePath();
      g.fillPath();
      g.strokePath();
    }

    // Simulate & render Ruby's faint glittery kick-start sparkles
    for (let i = this.rubyGlitter.length - 1; i >= 0; i--) {
      const p = this.rubyGlitter[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.rubyGlitter.splice(i, 1);
        continue;
      }
      const drag = Math.pow(0.18, dt);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const ageFrac = 1 - p.life / p.maxLife;
      const fade =
        ageFrac < 0.16
          ? ageFrac / 0.16
          : Math.pow(Math.max(0, 1 - (ageFrac - 0.16) / 0.84), 1.35);
      const twinkle = 0.55 + 0.45 * Math.sin(p.twinklePhase + ageFrac * p.twinkleSpeed);
      const alpha = p.maxAlpha * fade * twinkle;
      if (alpha <= 0.015) continue;

      const sx = this.toScreenX(p.x);
      const sy = this.toScreenY(p.y);
      const r = p.size * u;

      if (p.isStar) {
        // Delicate 4-point glitter star with soft faint halo
        g.fillStyle(p.color, alpha * 0.28);
        g.fillCircle(sx, sy, r * 0.95);
        g.lineStyle(1.25 * u, p.color, alpha);
        g.lineBetween(sx - r, sy, sx + r, sy);
        g.lineBetween(sx, sy - r, sx, sy + r);
        g.fillStyle(0xffffff, Math.min(0.65, alpha * 1.15));
        g.fillCircle(sx, sy, Math.max(1.1, r * 0.28));
      } else {
        // Tiny faint shimmer mote
        g.fillStyle(p.color, alpha * 0.85);
        g.fillCircle(sx, sy, Math.max(1.2, r * 0.52));
      }
    }

    // Simulate & render subtle signature kick FX (Jade emerald crescent, Crimson speed lines, Frost sparkles, Teal wind rings)
    for (let i = this.sigKickFx.length - 1; i >= 0; i--) {
      const p = this.sigKickFx[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.sigKickFx.splice(i, 1);
        continue;
      }
      const drag = Math.pow(0.22, dt);
      p.vx *= drag;
      p.vy *= drag;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.angle += p.vAngle * dt;

      const ageFrac = 1 - p.life / p.maxLife;
      const fade = ageFrac < 0.15 ? ageFrac / 0.15 : Math.pow(Math.max(0, 1 - (ageFrac - 0.15) / 0.85), 1.25);
      const alpha = p.maxAlpha * fade;
      if (alpha <= 0.015) continue;

      const sx = this.toScreenX(p.x);
      const sy = this.toScreenY(p.y);
      const s = p.size * u;

      if (p.kind === 'emerald_crescent') {
        // Subtle glowing emerald crescent arc trail
        g.lineStyle(2.6 * u, p.color, alpha * 0.9);
        g.beginPath();
        g.arc(sx, sy, s, p.angle - 0.65, p.angle + 0.65, false);
        g.strokePath();
        g.lineStyle(1.1 * u, 0xffffff, alpha * 0.65);
        g.beginPath();
        g.arc(sx, sy, s * 0.94, p.angle - 0.45, p.angle + 0.45, false);
        g.strokePath();
      } else if (p.kind === 'crimson_tornado') {
        // Sharp crimson comic speed lines trailing horizontally
        const len = s * (1.2 + ageFrac * 0.5);
        g.lineStyle(2.4 * u, p.color, alpha * 0.92);
        g.lineBetween(sx - p.facing * len, sy, sx + p.facing * len * 0.35, sy - 2 * u);
        g.lineStyle(1.1 * u, 0xfef08a, alpha * 0.65);
        g.lineBetween(sx - p.facing * len * 0.6, sy, sx + p.facing * len * 0.2, sy - 1 * u);
      } else if (p.kind === 'frost_glacial') {
        // Crisp 4-point frost diamond sparkle
        g.fillStyle(p.color, alpha * 0.35);
        g.fillCircle(sx, sy, s * 0.85);
        g.lineStyle(1.5 * u, p.color, alpha);
        g.lineBetween(sx - s, sy, sx + s, sy);
        g.lineBetween(sx, sy - s, sx, sy + s);
        g.fillStyle(0xffffff, Math.min(0.85, alpha * 1.2));
        g.fillCircle(sx, sy, Math.max(1.2, s * 0.3));
      } else if (p.kind === 'teal_cyclone') {
        // Subtle expanding teal wind ring ellipse around the 360-degree spin
        const rx = s * (0.85 + ageFrac * 0.55);
        const ry = rx * 0.28;
        g.lineStyle(2.0 * u, p.color, alpha * 0.85);
        g.strokeEllipse(sx, sy, rx * 2, ry * 2);
      }
    }

    for (let i = this.cyberSparks.length - 1; i >= 0; i--) {
      const sp = this.cyberSparks[i];
      sp.life -= dt;
      if (sp.life <= 0) {
        this.cyberSparks.splice(i, 1);
        continue;
      }
      sp.vy += 980 * dt;
      sp.x += sp.vx * dt;
      sp.y += sp.vy * dt;
      if (sp.y > 0) {
        sp.y = 0;
        sp.vy *= -0.35;
        sp.vx *= 0.72;
      }
      const alpha = Phaser.Math.Clamp(sp.life / sp.maxLife, 0, 1);
      const sx = this.toScreenX(sp.x);
      const sy = this.toScreenY(sp.y);
      const speed = Math.hypot(sp.vx, sp.vy) || 1;
      const dx = (sp.vx / speed) * sp.len * u;
      const dy = (sp.vy / speed) * sp.len * u;
      g.lineStyle(2.4 * u, sp.color, 0.92 * alpha);
      g.lineBetween(sx, sy, sx - dx, sy - dy);
      g.fillStyle(0xffffff, 0.9 * alpha);
      g.fillRect(sx - 1.5 * u, sy - 1.5 * u, 3 * u, 3 * u);
    }
  }

  private spawnRubyKickGlitter(f: FighterEntity, count: number, isLaunchBurst: boolean): void {
    const palette = [0xffffff, 0xfecdd3, 0xfda4af, 0xfef3c7];
    const dir = f.rubyKickFacing;
    for (let i = 0; i < count; i++) {
      if (this.rubyGlitter.length >= 44) {
        this.rubyGlitter.shift();
      }
      const spreadX = isLaunchBurst
        ? Phaser.Math.FloatBetween(-36, 48) * dir
        : Phaser.Math.FloatBetween(-42, 44) + dir * 10;
      const offsetY = isLaunchBurst
        ? Phaser.Math.FloatBetween(-210, -48)
        : Phaser.Math.FloatBetween(-185, -18);
      const maxLife = isLaunchBurst
        ? Phaser.Math.FloatBetween(0.24, 0.42)
        : Phaser.Math.FloatBetween(0.28, 0.5);
      const isStar = i % 2 === 0;
      this.rubyGlitter.push({
        x: f.x + spreadX,
        y: f.y + offsetY,
        vx: dir * Phaser.Math.FloatBetween(-12, 34) + Phaser.Math.FloatBetween(-22, 22),
        vy: Phaser.Math.FloatBetween(-95, -28),
        size: isStar ? Phaser.Math.FloatBetween(3.6, 6.2) : Phaser.Math.FloatBetween(2.2, 4.0),
        life: maxLife,
        maxLife,
        maxAlpha: isStar ? Phaser.Math.FloatBetween(0.28, 0.46) : Phaser.Math.FloatBetween(0.2, 0.36),
        twinklePhase: Phaser.Math.FloatBetween(0, Math.PI * 2),
        twinkleSpeed: Phaser.Math.FloatBetween(11, 18),
        color: palette[i % palette.length],
        isStar,
      });
    }
  }

  private spawnSignatureKickFx(
    f: FighterEntity,
    cfg: SignatureKickConfig,
    isStrikeBurst: boolean
  ): void {
    const dir = f.sigKickFacing;
    const count =
      cfg.fxKind === 'teal_cyclone'
        ? isStrikeBurst
          ? 2
          : 1
        : cfg.fxKind === 'emerald_crescent'
          ? isStrikeBurst
            ? 2
            : 1
          : isStrikeBurst
            ? 5
            : 3;

    for (let i = 0; i < count; i++) {
      if (this.sigKickFx.length >= 48) {
        this.sigKickFx.shift();
      }
      const color = cfg.fxColors[i % cfg.fxColors.length];
      if (cfg.fxKind === 'emerald_crescent') {
        this.sigKickFx.push({
          kind: cfg.fxKind,
          x: f.x + dir * Phaser.Math.FloatBetween(18, 44),
          y: f.y - Phaser.Math.FloatBetween(115, 168),
          vx: dir * Phaser.Math.FloatBetween(18, 45),
          vy: Phaser.Math.FloatBetween(-25, 35),
          facing: dir,
          size: Phaser.Math.FloatBetween(38, 56),
          angle: dir === 1 ? Phaser.Math.FloatBetween(-1.2, -0.2) : Phaser.Math.FloatBetween(2.1, 3.3),
          vAngle: dir * 2.2,
          life: 0.24,
          maxLife: 0.24,
          maxAlpha: 0.46,
          color,
        });
      } else if (cfg.fxKind === 'crimson_tornado') {
        this.sigKickFx.push({
          kind: cfg.fxKind,
          x: f.x + dir * Phaser.Math.FloatBetween(-28, 48),
          y: f.y - Phaser.Math.FloatBetween(68, 175),
          vx: -dir * Phaser.Math.FloatBetween(70, 145),
          vy: Phaser.Math.FloatBetween(-18, 18),
          facing: dir,
          size: Phaser.Math.FloatBetween(22, 38),
          angle: 0,
          vAngle: 0,
          life: 0.22,
          maxLife: 0.22,
          maxAlpha: 0.5,
          color,
        });
      } else if (cfg.fxKind === 'frost_glacial') {
        this.sigKickFx.push({
          kind: cfg.fxKind,
          x: f.x + dir * Phaser.Math.FloatBetween(10, 68),
          y: f.y - Phaser.Math.FloatBetween(72, 185),
          vx: dir * Phaser.Math.FloatBetween(20, 75),
          vy: Phaser.Math.FloatBetween(-55, 25),
          facing: dir,
          size: Phaser.Math.FloatBetween(4.2, 7.5),
          angle: 0,
          vAngle: 0,
          life: 0.32,
          maxLife: 0.32,
          maxAlpha: 0.56,
          color,
        });
      } else if (cfg.fxKind === 'teal_cyclone') {
        this.sigKickFx.push({
          kind: cfg.fxKind,
          x: f.x + dir * Phaser.Math.FloatBetween(-6, 22),
          y: f.y - Phaser.Math.FloatBetween(86, 152),
          vx: dir * 18,
          vy: -14,
          facing: dir,
          size: Phaser.Math.FloatBetween(42, 60),
          angle: 0,
          vAngle: 0,
          life: 0.26,
          maxLife: 0.26,
          maxAlpha: 0.42,
          color,
        });
      }
    }
  }

  private drawStageHazard(): void {
    this.hazardGfx.clear();
    const hz = this.hazard;
    if (hz.phase === 'idle') return;

    const sx = this.toScreenX(hz.x);
    const hw = (hz.halfWidth / ARENA_W) * this.viewW;
    const fy = this.floorScreenY;
    const compact = this.viewH < 500 || this.viewW < 860;
    const ceilingY = compact ? 74 : 96;

    if (hz.phase === 'telegraph') {
      const blink = 0.4 + 0.5 * Math.abs(Math.sin(this.time.now * 0.02));
      this.hazardGfx.fillStyle(this.stageDef.hazardColor, blink * 0.45);
      this.hazardGfx.fillEllipse(sx, ceilingY + 6 * this.unitScale, hw * 1.9, 24 * this.unitScale);
      this.hazardGfx.fillStyle(0xffffff, blink * 0.9);
      this.hazardGfx.fillEllipse(sx, ceilingY + 4 * this.unitScale, hw * 0.85, 10 * this.unitScale);

      this.hazardGfx.lineStyle(2 * this.unitScale, this.stageDef.hazardColor, blink * 0.35);
      this.hazardGfx.lineBetween(sx - hw * 0.55, ceilingY + 14 * this.unitScale, sx - hw * 0.55, fy);
      this.hazardGfx.lineBetween(sx + hw * 0.55, ceilingY + 14 * this.unitScale, sx + hw * 0.55, fy);

      for (let i = 0; i < 4; i++) {
        const bx = sx + Phaser.Math.FloatBetween(-hw * 0.65, hw * 0.65);
        const dropLen = Phaser.Math.FloatBetween(38, 86) * this.unitScale;
        this.hazardGfx.lineStyle(2.2 * this.unitScale, i === 0 ? 0xffffff : this.stageDef.hazardColor, blink);
        this.hazardGfx.beginPath();
        this.hazardGfx.moveTo(bx, ceilingY);
        this.hazardGfx.lineTo(bx + Phaser.Math.FloatBetween(-14, 14) * this.unitScale, ceilingY + dropLen * 0.5);
        this.hazardGfx.lineTo(bx + Phaser.Math.FloatBetween(-16, 16) * this.unitScale, ceilingY + dropLen);
        this.hazardGfx.strokePath();
      }
    } else if (hz.phase === 'active') {
      const boltSpan = fy - ceilingY;
      this.hazardGfx.fillStyle(this.stageDef.hazardColor, 0.24);
      this.hazardGfx.fillRect(sx - hw, ceilingY, hw * 2, boltSpan);

      this.hazardGfx.fillStyle(0xffffff, 0.92);
      this.hazardGfx.fillEllipse(sx, ceilingY + 6 * this.unitScale, hw * 1.4, 20 * this.unitScale);

      for (let b = 0; b < 4; b++) {
        const col = b === 0 ? 0xffffff : this.stageDef.hazardColor;
        this.hazardGfx.lineStyle((b === 0 ? 4.5 : 2.6) * this.unitScale, col, 0.96);
        this.hazardGfx.beginPath();
        let curX = sx + Phaser.Math.FloatBetween(-hw * 0.35, hw * 0.35);
        let curY = ceilingY;
        this.hazardGfx.moveTo(curX, curY);
        const segs = 10;
        for (let s = 1; s <= segs; s++) {
          curX = sx + Phaser.Math.FloatBetween(-hw * 0.68, hw * 0.68);
          curY = ceilingY + (boltSpan * s) / segs;
          this.hazardGfx.lineTo(curX, curY);
        }
        this.hazardGfx.strokePath();
      }

      this.hazardGfx.fillStyle(0xffffff, 0.85);
      this.hazardGfx.fillEllipse(sx, fy, hw * 1.25, 14 * this.unitScale);
    }
  }

  private drawImpactBurst(logicalX: number, logicalY: number, color: number, radiusScale = 1): void {
    const sx = this.toScreenX(logicalX);
    const sy = this.toScreenY(logicalY);
    this.fxGfx.clear();
    // 1960s Comic Book Starburst Polygon (black ink outline + vibrant yellow/accent fill)
    const spikes = 10;
    const outerR = 44 * radiusScale * this.unitScale;
    const innerR = 19 * radiusScale * this.unitScale;
    this.fxGfx.fillStyle(color, 0.95);
    this.fxGfx.lineStyle(3.5 * this.unitScale, 0x090611, 1);
    this.fxGfx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2;
      const r = i % 2 === 0 ? outerR : innerR;
      const px = sx + Math.cos(a) * r;
      const py = sy + Math.sin(a) * r;
      if (i === 0) this.fxGfx.moveTo(px, py);
      else this.fxGfx.lineTo(px, py);
    }
    this.fxGfx.closePath();
    this.fxGfx.fillPath();
    this.fxGfx.strokePath();

    if (this.impactClearTimer) {
      this.impactClearTimer.remove(false);
    }
    this.impactClearTimer = this.time.delayedCall(110, () => {
      if (this.fxGfx) this.fxGfx.clear();
      this.impactClearTimer = undefined;
    });
  }

  private syncWindowState(): void {
    if (!window.game) return;
    const p1Combo =
      this.p1.activeKickCombo !== null ? getFighterComboStyle(this.p1.def.id, this.p1.activeKickCombo, this.p1.kickComboStep).name : null;
    window.game.state = {
      screen: 'playing',
      score: this.run.wins * 1000 + this.run.totalKicksLanded * 50,
      lives: Math.max(1, this.roundsToWin - this.p2RoundsWon),
      fightNumber: this.run.fightIndex + 1,
      totalFights: this.totalFights,
      gameMode: 'arcade',
      wins: this.run.wins,
      losses: this.run.losses,
      difficulty: this.run.difficulty,
      player: {
        name: this.p1Def.name,
        hp: this.p1.hp,
        x: Math.round(this.p1.x),
        y: Math.round(this.p1.y),
        state: this.p1.state,
        grounded: this.p1.y >= 0,
        activeCombo: p1Combo,
        evading: this.p1.state === 'evade',
      },
      enemy: {
        name: this.p2Def.name,
        hp: this.p2.hp,
        x: Math.round(this.p2.x),
        y: Math.round(this.p2.y),
        state: this.p2.state,
      },
    };
  }
}
