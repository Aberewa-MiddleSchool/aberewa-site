import Phaser from 'phaser';
import type { HolidayTheme } from './holidays';
import { StageDef } from './types';

interface HolidayParticle {
  x: number; // Normalized 0..1 across viewport
  y: number; // Normalized 0..1 across upper hall / stage
  vx: number;
  vy: number;
  size: number;
  color: number;
  phase: number;
  rot: number;
  vRot: number;
  alpha: number;
}

interface HolidayBurst {
  x: number;
  y: number;
  color: number;
  age: number;
  duration: number;
}

interface AnchoredAtlasProp {
  sprite: Phaser.GameObjects.Sprite;
  u: number; // Normalized X on 2048px background image (0..1)
  v: number; // Normalized Y on 1024px background image (0..1)
  scale: number; // Scale multiplier relative to bgScale
  scaleY?: number; // Optional non-uniform Y scale relative to bgScale
  baseAlpha: number;
  pulseAmp?: number;
  pulseFreq?: number;
  phase: number;
  bobAmp?: number; // Subtle vertical hover in bg pixels
  swayAmp?: number; // Subtle horizontal drift in bg pixels
  spinRate?: number; // Optional smooth rotation (rad/s) for gears
}

interface DriftMistSprite {
  sprite: Phaser.GameObjects.Sprite;
  nx: number;
  nyFrac: number;
  speed: number;
  baseScaleX: number;
  baseScaleY: number;
  baseAlpha: number;
  phase: number;
}

interface FloatingWispSprite {
  sprite: Phaser.GameObjects.Sprite;
  u: number;
  v: number;
  scale: number;
  baseAlpha: number;
  phase: number;
  driftX: number;
  driftY: number;
  fallSpeed?: number; // Positive for gently falling snowfall motes
}

/**
 * Photorealistic multi-frame moving sprite-atlas layer for every Hollowfang Castle stage.
 * Anchors dedicated 4x2 (8-frame) animated sprite atlases (blazing hearth fires, wrought-iron
 * wall torches, bronze floor braziers, antique candelabras, rotating brass clockwork gears,
 * crackling arcane/Tesla arcs, rolling volumetric mist, and floating spirit/snow wisps) directly
 * to each stage's architecture so every hall feels genuinely alive.
 */
export class StageAtmosphere {
  private scene: Phaser.Scene;
  private stage: StageDef;

  private anchoredProps: AnchoredAtlasProp[] = [];
  private mistSprites: DriftMistSprite[] = [];
  private wispSprites: FloatingWispSprite[] = [];

  private holiday: HolidayTheme | null = null;
  private holidayGfx: Phaser.GameObjects.Graphics | null = null;
  private holidayParticles: HolidayParticle[] = [];
  private holidayBursts: HolidayBurst[] = [];
  private holidayBurstTimer = 0.6;

  private scrollX = 0;
  private elapsed = 0;

  private viewW = 1280;
  private viewH = 720;
  private floorY = 615;
  private wallBottomY = 590;
  private bgBottomY = 720;
  private bgScale = 0.72;
  private unitScale = 1;

  constructor(scene: Phaser.Scene, stage: StageDef) {
    this.scene = scene;
    this.stage = stage;
    this.holiday = null;

    this.ensureStageAtlasAnims();
    this.createStageAtlasSprites();
    this.initHolidayOverlay();
  }

  private ensureStageAtlasAnims(): void {
    const stageTex = `${this.stage.key}_anim`;
    const stageAnimKey = `${stageTex}_loop`;
    const stageAnimRevKey = `${stageTex}_loop_rev`;
    const stageFpsMap: Record<number, number> = {
      1: 10,
      2: 8,
      3: 8,
      4: 12,
      5: 10,
      6: 10,
      7: 8,
      8: 9,
      9: 7,
      10: 11,
      11: 10,
      12: 11,
      13: 10,
      14: 10,
    };
    const stageFps = stageFpsMap[this.stage.id] ?? 10;

    const specs: Array<{ key: string; tex: string; frameRate: number; reverse?: boolean }> = [
      { key: stageAnimKey, tex: stageTex, frameRate: stageFps },
      { key: stageAnimRevKey, tex: stageTex, frameRate: stageFps, reverse: true },
      { key: 'real_mist_roll', tex: 'atlas_mist_real', frameRate: 4.5 },
      { key: 'real_wisp_drift', tex: 'atlas_wisp_real', frameRate: 6 },
    ];

    for (const s of specs) {
      if (this.scene.textures.exists(s.tex) && !this.scene.anims.exists(s.key)) {
        const frames = this.scene.anims.generateFrameNumbers(s.tex, {
          start: s.reverse ? 7 : 0,
          end: s.reverse ? 0 : 7,
        });
        this.scene.anims.create({
          key: s.key,
          frames,
          frameRate: s.frameRate,
          repeat: -1,
        });
      }
    }
  }

  private addAnchoredProp(opts: {
    tex: string;
    anim: string;
    u: number;
    v: number;
    scale: number;
    scaleY?: number;
    originX?: number;
    originY?: number;
    depth?: number;
    alpha?: number;
    tint?: number;
    additive?: boolean;
    flipX?: boolean;
    startFrame?: number;
    pulseAmp?: number;
    pulseFreq?: number;
    bobAmp?: number;
    swayAmp?: number;
    spinRate?: number;
  }): void {
    if (!this.scene.textures.exists(opts.tex)) return;
    const sp = this.scene.add
      .sprite(0, 0, opts.tex, opts.startFrame ?? 0)
      .setOrigin(opts.originX ?? 0.5, opts.originY ?? 0.9)
      .setDepth(opts.depth ?? 4.8)
      .setAlpha(opts.alpha ?? 0.95);
    if (opts.flipX) sp.setFlipX(true);
    if (opts.tint !== undefined) sp.setTint(opts.tint);
    if (opts.additive) sp.setBlendMode(Phaser.BlendModes.ADD);
    if (this.scene.anims.exists(opts.anim)) {
      sp.play({ key: opts.anim, startFrame: opts.startFrame ?? 0 });
    }
    this.anchoredProps.push({
      sprite: sp,
      u: opts.u,
      v: opts.v,
      scale: opts.scale,
      scaleY: opts.scaleY,
      baseAlpha: opts.alpha ?? 0.95,
      pulseAmp: opts.pulseAmp,
      pulseFreq: opts.pulseFreq,
      phase: (opts.startFrame ?? 0) * 0.9 + opts.u * 5.2,
      bobAmp: opts.bobAmp,
      swayAmp: opts.swayAmp,
      spinRate: opts.spinRate,
    });
  }

  private addMistLayer(tint: number, baseAlpha: number, speedScale = 1): void {
    if (!this.scene.textures.exists('atlas_mist_real')) return;
    const configs = [
      { nx: 0.14, nyFrac: 0.91, speed: 0.016 * speedScale, sx: 1.05, sy: 0.42, alpha: baseAlpha, phase: 0.0 },
      { nx: 0.48, nyFrac: 0.94, speed: -0.013 * speedScale, sx: 1.18, sy: 0.46, alpha: baseAlpha * 0.9, phase: 2.1 },
      { nx: 0.82, nyFrac: 0.92, speed: 0.015 * speedScale, sx: 1.0, sy: 0.4, alpha: baseAlpha * 0.95, phase: 4.0 },
    ];
    for (let i = 0; i < configs.length; i++) {
      const c = configs[i];
      const sp = this.scene.add
        .sprite(0, 0, 'atlas_mist_real', (i * 2) % 8)
        .setOrigin(0.5, 0.82)
        .setDepth(6)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setTint(tint)
        .setAlpha(c.alpha);
      if (this.scene.anims.exists('real_mist_roll')) {
        sp.play({ key: 'real_mist_roll', startFrame: (i * 2) % 8 });
      }
      this.mistSprites.push({
        sprite: sp,
        nx: c.nx,
        nyFrac: c.nyFrac,
        speed: c.speed,
        baseScaleX: c.sx,
        baseScaleY: c.sy,
        baseAlpha: c.alpha,
        phase: c.phase,
      });
    }
  }

  private addWisps(
    tint: number,
    spots: Array<{ u: number; v: number; scale: number; alpha: number; fallSpeed?: number }>
  ): void {
    if (!this.scene.textures.exists('atlas_wisp_real')) return;
    for (let i = 0; i < spots.length; i++) {
      const s = spots[i];
      const sp = this.scene.add
        .sprite(0, 0, 'atlas_wisp_real', (i * 2) % 8)
        .setOrigin(0.5, 0.5)
        .setDepth(5.6)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setTint(tint)
        .setAlpha(s.alpha);
      if (this.scene.anims.exists('real_wisp_drift')) {
        sp.play({ key: 'real_wisp_drift', startFrame: (i * 2) % 8 });
      }
      this.wispSprites.push({
        sprite: sp,
        u: s.u,
        v: s.v,
        scale: s.scale,
        baseAlpha: s.alpha,
        phase: i * 1.7 + s.u * 4.3,
        driftX: 22 + (i % 3) * 10,
        driftY: 14 + (i % 2) * 8,
        fallSpeed: s.fallSpeed,
      });
    }
  }

  private createStageAtlasSprites(): void {
    const id = this.stage.id;
    const tex = `${this.stage.key}_anim`;
    const anim = `${tex}_loop`;
    const animRev = `${tex}_loop_rev`;

    switch (id) {
      case 1: {
        // PUMPKIN FOYER: dedicated stage_01_anim — flaming carved jack-o'-lantern pedestals flanking the hall
        this.addAnchoredProp({ tex, anim, u: 0.14, v: 0.835, scale: 0.56, originY: 0.94, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.86, v: 0.835, scale: 0.56, originY: 0.94, flipX: true, startFrame: 4 });
        this.addWisps(0xfdba74, [
          { u: 0.34, v: 0.44, scale: 0.4, alpha: 0.46 },
          { u: 0.66, v: 0.44, scale: 0.4, alpha: 0.46 },
        ]);
        this.addMistLayer(0xfb923c, 0.2);
        break;
      }

      case 2: {
        // PORTRAIT GALLERY: dedicated stage_02_anim — gilded emerald spectral wall sconces
        this.addAnchoredProp({ tex, anim, u: 0.15, v: 0.54, scale: 0.52, originY: 0.72, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.85, v: 0.54, scale: 0.52, originY: 0.72, flipX: true, startFrame: 4 });
        this.addAnchoredProp({ tex, anim, u: 0.38, v: 0.5, scale: 0.38, originY: 0.72, startFrame: 2 });
        this.addAnchoredProp({ tex, anim, u: 0.62, v: 0.5, scale: 0.38, originY: 0.72, flipX: true, startFrame: 6 });
        this.addWisps(0x34d399, [
          { u: 0.3, v: 0.42, scale: 0.44, alpha: 0.5 },
          { u: 0.7, v: 0.42, scale: 0.44, alpha: 0.5 },
        ]);
        this.addMistLayer(0x34d399, 0.22);
        break;
      }

      case 3: {
        // CURSED LIBRARY: dedicated stage_03_anim — hovering enchanted grimoires with fluttering pages & golden runes
        this.addAnchoredProp({ tex, anim, u: 0.22, v: 0.46, scale: 0.48, originY: 0.5, bobAmp: 10, swayAmp: 5, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.78, v: 0.46, scale: 0.48, originY: 0.5, flipX: true, bobAmp: 10, swayAmp: 5, startFrame: 4 });
        this.addAnchoredProp({ tex, anim, u: 0.5, v: 0.34, scale: 0.42, originY: 0.5, bobAmp: 8, startFrame: 2 });
        this.addWisps(0xfde68a, [
          { u: 0.32, v: 0.38, scale: 0.42, alpha: 0.46 },
          { u: 0.68, v: 0.38, scale: 0.42, alpha: 0.46 },
        ]);
        this.addMistLayer(0xfbbf24, 0.18);
        break;
      }

      case 4: {
        // ALCHEMY CORRIDOR: dedicated stage_04_anim — bubbling lime-elixir brass Tesla coil reactors with crackling arcs
        this.addAnchoredProp({ tex, anim, u: 0.14, v: 0.83, scale: 0.64, originY: 0.94, pulseAmp: 0.08, pulseFreq: 6.0, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.86, v: 0.83, scale: 0.64, originY: 0.94, flipX: true, pulseAmp: 0.08, pulseFreq: 6.4, startFrame: 4 });
        this.addWisps(0x67e8f9, [
          { u: 0.26, v: 0.46, scale: 0.42, alpha: 0.48 },
          { u: 0.74, v: 0.46, scale: 0.42, alpha: 0.48 },
        ]);
        this.addMistLayer(0x34d399, 0.24);
        break;
      }

      case 5: {
        // SHADOW ARMORY: dedicated stage_05_anim — haunted knight-helm braziers blazing with steel-blue moonlight fire
        this.addAnchoredProp({ tex, anim, u: 0.16, v: 0.83, scale: 0.56, originY: 0.94, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.84, v: 0.83, scale: 0.56, originY: 0.94, flipX: true, startFrame: 4 });
        this.addWisps(0x93c5fd, [
          { u: 0.32, v: 0.38, scale: 0.42, alpha: 0.42 },
          { u: 0.68, v: 0.38, scale: 0.42, alpha: 0.42 },
        ]);
        this.addMistLayer(0x60a5fa, 0.22);
        break;
      }

      case 6: {
        // IRON CELLBLOCK: dedicated stage_06_anim — swaying hanging dungeon cage lanterns with roaring orange fire
        this.addAnchoredProp({ tex, anim, u: 0.18, v: 0.46, scale: 0.56, originY: 0.42, swayAmp: 7, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.82, v: 0.46, scale: 0.56, originY: 0.42, flipX: true, swayAmp: 7, startFrame: 4 });
        this.addWisps(0xfb923c, [
          { u: 0.34, v: 0.46, scale: 0.4, alpha: 0.44 },
          { u: 0.66, v: 0.46, scale: 0.4, alpha: 0.44 },
        ]);
        this.addMistLayer(0xfdba74, 0.2);
        break;
      }

      case 7: {
        // PIPE ORGAN HALL: dedicated stage_07_anim — gothic cathedral floor candelabras with violet spectral flames
        this.addAnchoredProp({ tex, anim, u: 0.16, v: 0.835, scale: 0.62, originY: 0.94, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.84, v: 0.835, scale: 0.62, originY: 0.94, flipX: true, startFrame: 4 });
        this.addWisps(0xe879f9, [
          { u: 0.38, v: 0.34, scale: 0.46, alpha: 0.5 },
          { u: 0.62, v: 0.34, scale: 0.46, alpha: 0.5 },
        ]);
        this.addMistLayer(0xc084fc, 0.24);
        break;
      }

      case 8: {
        // CLOCKWORK TOWER: dedicated stage_08_anim — interlocking brass clockwork gear assemblies turning on the walls
        this.addAnchoredProp({ tex, anim, u: 0.14, v: 0.44, scale: 0.66, originY: 0.5, depth: 3.6, alpha: 0.92, spinRate: 0.28, startFrame: 0 });
        this.addAnchoredProp({ tex, anim: animRev, u: 0.27, v: 0.59, scale: 0.46, originY: 0.5, depth: 3.7, alpha: 0.94, spinRate: -0.42, startFrame: 3 });
        this.addAnchoredProp({ tex, anim: animRev, u: 0.86, v: 0.44, scale: 0.66, originY: 0.5, depth: 3.6, alpha: 0.92, spinRate: -0.28, startFrame: 2 });
        this.addAnchoredProp({ tex, anim, u: 0.73, v: 0.59, scale: 0.46, originY: 0.5, depth: 3.7, alpha: 0.94, spinRate: 0.42, startFrame: 5 });
        this.addWisps(0xfbbf24, [
          { u: 0.32, v: 0.36, scale: 0.4, alpha: 0.44 },
          { u: 0.68, v: 0.36, scale: 0.4, alpha: 0.44 },
        ]);
        this.addMistLayer(0xf59e0b, 0.2);
        break;
      }

      case 9: {
        // CURSED BRIAR VAULT: dedicated stage_09_anim — swaying bioluminescent thorny briar clusters & glowing teal spores
        this.addAnchoredProp({ tex, anim, u: 0.16, v: 0.835, scale: 0.62, originY: 0.95, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.84, v: 0.835, scale: 0.62, originY: 0.95, flipX: true, startFrame: 4 });
        this.addWisps(0x5eead4, [
          { u: 0.28, v: 0.44, scale: 0.44, alpha: 0.54 },
          { u: 0.5, v: 0.38, scale: 0.46, alpha: 0.46 },
          { u: 0.72, v: 0.44, scale: 0.44, alpha: 0.54 },
        ]);
        this.addMistLayer(0x2dd4bf, 0.25);
        break;
      }

      case 10: {
        // SPECTRAL BANQUET: dedicated stage_10_anim — roaring ghostly cyan-blue hearth fire centered in the banquet fireplace
        this.addAnchoredProp({
          tex,
          anim,
          u: 0.5,
          v: 0.765,
          scale: 0.54,
          originY: 0.92,
          depth: 4.5,
          alpha: 0.96,
          pulseAmp: 0.06,
          pulseFreq: 7.5,
          startFrame: 0,
        });
        this.addWisps(0x7dd3fc, [
          { u: 0.22, v: 0.42, scale: 0.46, alpha: 0.5 },
          { u: 0.78, v: 0.42, scale: 0.46, alpha: 0.5 },
        ]);
        this.addMistLayer(0x38bdf8, 0.25);
        break;
      }

      case 11: {
        // BONE CATACOMB: dedicated stage_11_anim — bone-carved skull brazier pedestals burning with emerald necromantic fire
        this.addAnchoredProp({ tex, anim, u: 0.15, v: 0.835, scale: 0.6, originY: 0.95, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.85, v: 0.835, scale: 0.6, originY: 0.95, flipX: true, startFrame: 4 });
        this.addWisps(0x4ade80, [
          { u: 0.3, v: 0.44, scale: 0.44, alpha: 0.5 },
          { u: 0.7, v: 0.44, scale: 0.44, alpha: 0.5 },
        ]);
        this.addMistLayer(0x4ade80, 0.26);
        break;
      }

      case 12: {
        // CURSED THRONE HALL: dedicated stage_12_anim — towering royal gothic skull braziers with twin crimson & emerald flames
        this.addAnchoredProp({ tex, anim, u: 0.21, v: 0.83, scale: 0.62, originY: 0.95, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.79, v: 0.83, scale: 0.62, originY: 0.95, flipX: true, startFrame: 4 });
        this.addWisps(0xf43f5e, [{ u: 0.38, v: 0.38, scale: 0.46, alpha: 0.46 }]);
        this.addWisps(0x34d399, [{ u: 0.62, v: 0.38, scale: 0.46, alpha: 0.46 }]);
        this.addMistLayer(0x34d399, 0.22);
        break;
      }

      case 13: {
        // FROSTED BALLROOM: dedicated stage_13_anim — grand iced gothic hearth blazing with warm golden flames & frost sparkles
        this.addAnchoredProp({
          tex,
          anim,
          u: 0.5,
          v: 0.76,
          scale: 0.58,
          originY: 0.94,
          depth: 4.5,
          alpha: 0.96,
          startFrame: 0,
        });
        this.addWisps(0xe0f2fe, [
          { u: 0.16, v: 0.28, scale: 0.52, alpha: 0.62, fallSpeed: 0.045 },
          { u: 0.36, v: 0.22, scale: 0.48, alpha: 0.54, fallSpeed: 0.038 },
          { u: 0.64, v: 0.24, scale: 0.48, alpha: 0.54, fallSpeed: 0.042 },
          { u: 0.84, v: 0.28, scale: 0.52, alpha: 0.62, fallSpeed: 0.048 },
        ]);
        this.addMistLayer(0xbae6fd, 0.24, 0.85);
        break;
      }

      case 15: {
        // KEISHA'S LIVING ROOM · TOLEDO, OHIO: warm golden autumn sunset dust motes drifting through the window light
        this.addWisps(0xfde047, [
          { u: 0.24, v: 0.36, scale: 0.34, alpha: 0.28 },
          { u: 0.5, v: 0.32, scale: 0.38, alpha: 0.32 },
          { u: 0.76, v: 0.38, scale: 0.34, alpha: 0.26 },
        ]);
        break;
      }

      case 14: {
        // EGYPTIAN TEMPLE HALL: dedicated stage_14_anim — golden scarab lotus-bowl braziers with emerald-gold sacred flames
        this.addAnchoredProp({ tex, anim, u: 0.21, v: 0.785, scale: 0.54, originY: 0.94, startFrame: 0 });
        this.addAnchoredProp({ tex, anim, u: 0.79, v: 0.785, scale: 0.54, originY: 0.94, flipX: true, startFrame: 4 });
        this.addWisps(0xfde68a, [
          { u: 0.24, v: 0.38, scale: 0.44, alpha: 0.5 },
          { u: 0.76, v: 0.38, scale: 0.44, alpha: 0.5 },
        ]);
        this.addMistLayer(0x2dd4bf, 0.26);
        break;
      }

      default: {
        // Stages 16..26 (steampunk, gothic, and mansion wings): tinted ambient wisps & rolling floor mist
        const accent = this.stage.accentColor ?? 0x34d399;
        this.addWisps(accent, [
          { u: 0.22, v: 0.36, scale: 0.4, alpha: 0.38 },
          { u: 0.5, v: 0.3, scale: 0.42, alpha: 0.34 },
          { u: 0.78, v: 0.36, scale: 0.4, alpha: 0.38 },
        ]);
        if (id !== 22) {
          this.addMistLayer(accent, 0.2);
        }
        break;
      }
    }
  }

  public getWallBottomY(): number {
    return this.wallBottomY;
  }

  public setScroll(scrollX: number): void {
    this.scrollX = scrollX;
  }

  public layout(
    w: number,
    h: number,
    floorScreenY: number,
    unitScale: number,
    wallSeamScreenY?: number,
    bgBottomY?: number,
    bgScale?: number
  ): void {
    this.viewW = w;
    this.viewH = h;
    this.floorY = floorScreenY;
    this.unitScale = unitScale;
    this.wallBottomY = Math.round(
      wallSeamScreenY !== undefined
        ? Math.min(wallSeamScreenY, floorScreenY - 26 * unitScale)
        : floorScreenY - 26 * unitScale
    );
    this.bgBottomY = bgBottomY ?? h;
    this.bgScale = bgScale ?? Math.max((w * 1.06) / 2048, h / 1024);
    this.positionAtlasSprites();
  }

  private bgToScreen(u: number, v: number): { x: number; y: number } {
    const bgCenterX = this.viewW * 0.5 - this.scrollX * 0.42;
    const x = bgCenterX + (u - 0.5) * 2048 * this.bgScale;
    const y = this.bgBottomY - (1 - v) * 1024 * this.bgScale;
    return { x, y };
  }

  private positionAtlasSprites(): void {
    const w = this.viewW;
    const h = this.viewH;
    const u = Math.max(0.65, this.unitScale);
    const s = this.bgScale;
    const t = this.elapsed;

    // 1. Background-locked animated sprite atlases (hearth flames, torches, braziers, candelabras, gears, arcane arcs)
    for (const p of this.anchoredProps) {
      const pos = this.bgToScreen(p.u, p.v);
      const sway = p.swayAmp ? Math.sin(t * 1.1 + p.phase) * p.swayAmp * s : 0;
      const bob = p.bobAmp ? Math.cos(t * 1.4 + p.phase) * p.bobAmp * s : 0;
      p.sprite.setPosition(pos.x + sway, pos.y + bob);
      p.sprite.setScale(p.scale * s, (p.scaleY ?? p.scale) * s);
      if (p.pulseAmp && p.pulseFreq) {
        p.sprite.setAlpha(Phaser.Math.Clamp(p.baseAlpha + Math.sin(t * p.pulseFreq + p.phase) * p.pulseAmp, 0.15, 1));
      }
      if (p.spinRate) {
        p.sprite.setRotation(t * p.spinRate + p.phase);
      }
    }

    // 2. Drifting luminous wisps / falling snowfall motes
    for (const wp of this.wispSprites) {
      const pos = this.bgToScreen(wp.u, wp.v);
      const ox = Math.sin(t * 0.75 + wp.phase) * wp.driftX * s;
      const oy = Math.cos(t * 1.05 + wp.phase) * wp.driftY * s;
      wp.sprite.setPosition(pos.x + ox, pos.y + oy).setScale(wp.scale * s);
      wp.sprite.setAlpha(wp.baseAlpha * (0.72 + 0.28 * Math.sin(t * 2.2 + wp.phase)));
    }

    // 3. Drifting volumetric floor mist clouds
    const pxOff = -this.scrollX * 0.5;
    for (const m of this.mistSprites) {
      const mx = m.nx * w + pxOff;
      const my = this.floorY + (m.nyFrac - 0.91) * h + Math.sin(t * 0.85 + m.phase) * 5 * u;
      m.sprite.setPosition(mx, my).setScale(m.baseScaleX * u, m.baseScaleY * u);
      m.sprite.setAlpha(m.baseAlpha * (0.78 + 0.22 * Math.sin(t * 1.2 + m.phase)));
    }
  }

  public update(dt: number): void {
    this.elapsed += dt;

    // Drift mist sprites seamlessly across the stage floor
    for (const m of this.mistSprites) {
      m.nx += m.speed * dt;
      if (m.nx > 1.28) m.nx = -0.28;
      if (m.nx < -0.28) m.nx = 1.28;
    }

    // Gently cycle falling snowfall motes (Frosted Ballroom)
    for (const wp of this.wispSprites) {
      if (wp.fallSpeed) {
        wp.v += wp.fallSpeed * dt;
        if (wp.v > 0.84) wp.v = 0.12;
      }
    }

    this.positionAtlasSprites();
    this.updateHolidayOverlay(dt);
  }

  private initHolidayOverlay(): void {
    if (!this.holiday) return;
    this.holidayGfx = this.scene.add.graphics().setDepth(4);
    const palette = this.holiday.palette;
    const isHalloween = this.holiday.id === 'halloween';
    const count = this.holiday.id === 'winter_holidays' ? 34 : 26;

    for (let i = 0; i < count; i++) {
      const color = palette[i % palette.length];
      this.holidayParticles.push({
        x: Math.random(),
        y: Math.random() * 0.82,
        vx: isHalloween
          ? Phaser.Math.FloatBetween(-0.015, 0.015)
          : Phaser.Math.FloatBetween(-0.018, 0.018),
        vy: isHalloween
          ? Phaser.Math.FloatBetween(-0.085, -0.032) // Rising embers
          : Phaser.Math.FloatBetween(0.035, 0.095), // Gently drifting downward
        size: Phaser.Math.FloatBetween(2.6, 5.4),
        color,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        vRot: Phaser.Math.FloatBetween(-2.2, 2.2),
        alpha: Phaser.Math.FloatBetween(0.32, 0.65),
      });
    }
  }

  private updateHolidayOverlay(dt: number): void {
    if (!this.holiday || !this.holidayGfx) return;
    const id = this.holiday.id;
    const isHalloween = id === 'halloween';

    for (const p of this.holidayParticles) {
      p.x += (p.vx + Math.sin(this.elapsed * 1.4 + p.phase) * 0.012) * dt;
      p.y += p.vy * dt;
      p.rot += p.vRot * dt;
      if (p.x < -0.04) p.x = 1.04;
      if (p.x > 1.04) p.x = -0.04;
      if (isHalloween) {
        if (p.y < 0.08) {
          p.y = 0.84;
          p.x = Math.random();
        }
      } else if (p.y > 0.84) {
        p.y = 0.06;
        p.x = Math.random();
      }
    }

    // Distant New Year's firework sparkles high in the rafters
    if (id === 'new_years') {
      this.holidayBurstTimer -= dt;
      if (this.holidayBurstTimer <= 0 && this.holidayBursts.length < 3) {
        const pal = this.holiday.palette;
        this.holidayBursts.push({
          x: Phaser.Math.FloatBetween(0.14, 0.86),
          y: Phaser.Math.FloatBetween(0.18, 0.42),
          color: pal[Math.floor(Math.random() * pal.length)],
          age: 0,
          duration: Phaser.Math.FloatBetween(1.1, 1.6),
        });
        this.holidayBurstTimer = Phaser.Math.FloatBetween(0.85, 1.65);
      }
      for (let i = this.holidayBursts.length - 1; i >= 0; i--) {
        this.holidayBursts[i].age += dt;
        if (this.holidayBursts[i].age >= this.holidayBursts[i].duration) {
          this.holidayBursts.splice(i, 1);
        }
      }
    }

    this.renderHolidayOverlay();
  }

  private renderHolidayOverlay(): void {
    if (!this.holiday || !this.holidayGfx) return;
    const g = this.holidayGfx;
    g.clear();

    const w = this.viewW;
    const h = this.viewH;
    const u = Math.max(0.65, this.unitScale);
    const id = this.holiday.id;
    const t = this.elapsed;

    // 1. Distant New Year's firework starbursts (high background, low alpha so HUD & fighters stay crisp)
    if (id === 'new_years') {
      for (const b of this.holidayBursts) {
        const prog = Phaser.Math.Clamp(b.age / b.duration, 0, 1);
        const fade = Math.sin(prog * Math.PI) * 0.58;
        const bx = b.x * w;
        const by = b.y * h;
        const rad = (16 + prog * 46) * u;
        const rays = 10;
        g.lineStyle(1.8 * u, b.color, fade);
        for (let r = 0; r < rays; r++) {
          const ang = (r / rays) * Math.PI * 2 + prog * 0.35;
          const inner = rad * 0.38;
          g.lineBetween(
            bx + Math.cos(ang) * inner,
            by + Math.sin(ang) * inner,
            bx + Math.cos(ang) * rad,
            by + Math.sin(ang) * rad
          );
          g.fillStyle(0xfef3c7, fade * 0.9);
          g.fillCircle(bx + Math.cos(ang) * rad, by + Math.sin(ang) * rad, 1.8 * u);
        }
      }
    }

    // 2. Distant silhouetted bats gliding high in the hall for Halloween
    if (id === 'halloween') {
      for (let i = 0; i < 4; i++) {
        const bx = (((t * (0.045 + i * 0.012) + i * 0.27) % 1.16) - 0.08) * w;
        const by = (0.2 + i * 0.055 + Math.sin(t * 2.4 + i * 1.7) * 0.025) * h;
        const wing = Math.sin(t * 10 + i * 2.1) * 5 * u;
        const span = (10 + (i % 2) * 3) * u;
        g.lineStyle(2.2 * u, 0x090611, 0.55);
        g.lineBetween(bx - span, by - wing, bx - span * 0.35, by - 2 * u);
        g.lineBetween(bx - span * 0.35, by - 2 * u, bx, by + 1 * u);
        g.lineBetween(bx, by + 1 * u, bx + span * 0.35, by - 2 * u);
        g.lineBetween(bx + span * 0.35, by - 2 * u, bx + span, by - wing);
      }
    }

    // 3. Holiday-themed drifting particles behind fighters
    for (const p of this.holidayParticles) {
      const px = p.x * w;
      const py = p.y * h;
      const s = p.size * u;
      const twinkle = 0.72 + 0.28 * Math.sin(t * 3.1 + p.phase);
      const a = p.alpha * twinkle;

      if (id === 'new_years' || id === 'mardi_gras') {
        if (id === 'mardi_gras' && p.phase > 3.2) {
          // Shimmering Mardi Gras bead trio
          g.fillStyle(p.color, a);
          g.fillCircle(px - s * 0.7, py, s * 0.45);
          g.fillCircle(px, py - s * 0.25, s * 0.52);
          g.fillCircle(px + s * 0.7, py, s * 0.45);
        } else {
          // Tumbling festive confetti rectangle
          const cw = s * (0.6 + 0.6 * Math.abs(Math.cos(p.rot)));
          const ch = s * 0.65;
          g.fillStyle(p.color, a);
          g.fillRect(px - cw * 0.5, py - ch * 0.5, cw, ch);
        }
      } else if (id === 'valentines') {
        // Soft falling rose petal / miniature glowing heart
        g.fillStyle(p.color, a);
        g.fillCircle(px - s * 0.32, py - s * 0.15, s * 0.42);
        g.fillCircle(px + s * 0.32, py - s * 0.15, s * 0.42);
        g.fillTriangle(px - s * 0.72, py - s * 0.05, px + s * 0.72, py - s * 0.05, px, py + s * 0.72);
      } else if (id === 'st_patricks') {
        // 3-leaf emerald shamrock clover
        g.fillStyle(p.color, a);
        g.fillCircle(px, py - s * 0.42, s * 0.42);
        g.fillCircle(px - s * 0.4, py + s * 0.12, s * 0.42);
        g.fillCircle(px + s * 0.4, py + s * 0.12, s * 0.42);
      } else if (id === 'winter_holidays') {
        // Gentle snow flurry & starlight glint
        g.fillStyle(p.color, a);
        g.fillCircle(px, py, s * 0.55);
        g.fillStyle(0xffffff, a * 0.55);
        g.fillCircle(px, py, s * 0.25);
      } else {
        // Halloween glowing pumpkin/emerald embers
        g.fillStyle(p.color, a);
        g.fillCircle(px, py, s * 0.52);
      }
    }
  }

  public destroy(): void {
    for (const p of this.anchoredProps) p.sprite.destroy();
    for (const m of this.mistSprites) m.sprite.destroy();
    for (const w of this.wispSprites) w.sprite.destroy();
    this.holidayGfx?.destroy();
    this.holidayGfx = null;
    this.holidayParticles = [];
    this.holidayBursts = [];
    this.anchoredProps = [];
    this.mistSprites = [];
    this.wispSprites = [];
  }
}
