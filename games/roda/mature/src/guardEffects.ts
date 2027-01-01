import Phaser from 'phaser';

export interface GuardRenderFighter {
  id: 'p1' | 'p2';
  blocking: boolean;
  blockStyleIdx: number; // -1 or 0..4
  blockImpactTimer: number; // > 0 right after blocking a kick
  facing: 1 | -1;
  screenX: number;
  screenY: number; // foot/floor Y in screen coords
  charHeightPx: number;
  unitScale: number;
  sprite: Phaser.GameObjects.Sprite;
}

type GuardParticleKind =
  | 'iron_spark'
  | 'iron_mist'
  | 'phantom_wisp'
  | 'crimson_bat'
  | 'crimson_rune'
  | 'shadow_smoke'
  | 'shadow_ember'
  | 'moon_mote'
  | 'moon_star';

interface GuardParticle {
  kind: GuardParticleKind;
  front: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: number;
  phase: number;
  spin: number;
  variant: number;
}

interface FighterGuardSlot {
  activeIntensity: number; // 0..1 smooth fade in/out while holding guard
  lastStyleIdx: number;
  holdTime: number;
  spawnAccum: number;
  impactFlash: number; // 0..1 decays after block impact
  ghosts: Phaser.GameObjects.Sprite[];
}

/**
 * Renders distinct, spooky per-guard animations for all 5 style-blocks
 * without using any bubble/circle shield around the fighter:
 *   0 (B):  IRON GUARD    — haunted rattling iron chains & forge sparks
 *   1 (X):  PHANTOM WARD  — ghostly translucent afterimages & emerald wisps
 *   2 (Y):  CRIMSON PARRY — fluttering shadow bats & blood-red runes
 *   3 (LB): SHADOW VEIL   — writhing dark shadow tendrils & smoky violet embers
 *   4 (RB): MOON AEGIS    — eerie gothic crescent moon, lunar star motes & mist
 */
export class GuardEffectSystem {
  private scene: Phaser.Scene;
  private backGfx: Phaser.GameObjects.Graphics;
  private frontGfx: Phaser.GameObjects.Graphics;
  private particles: GuardParticle[] = [];
  private slots: Record<'p1' | 'p2', FighterGuardSlot>;
  private elapsed = 0;

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
    // Back layer sits behind both fighters (fighters are depth 19/20)
    this.backGfx = scene.add.graphics().setDepth(17);
    // Front layer sits in front of fighters, below styleBadge (depth 25)
    this.frontGfx = scene.add.graphics().setDepth(23);

    this.slots = {
      p1: this.createSlot(),
      p2: this.createSlot(),
    };
  }

  private createSlot(): FighterGuardSlot {
    const ghosts: Phaser.GameObjects.Sprite[] = [];
    for (let i = 0; i < 2; i++) {
      const g = this.scene.add
        .sprite(0, 0, 'fighter_01', 0)
        .setOrigin(0.5, 0.968)
        .setDepth(18)
        .setVisible(false);
      ghosts.push(g);
    }
    return {
      activeIntensity: 0,
      lastStyleIdx: -1,
      holdTime: 0,
      spawnAccum: 0,
      impactFlash: 0,
      ghosts,
    };
  }

  public reset(): void {
    this.particles = [];
    this.backGfx.clear();
    this.frontGfx.clear();
    for (const key of ['p1', 'p2'] as const) {
      const slot = this.slots[key];
      slot.activeIntensity = 0;
      slot.lastStyleIdx = -1;
      slot.holdTime = 0;
      slot.spawnAccum = 0;
      slot.impactFlash = 0;
      for (const g of slot.ghosts) {
        g.setVisible(false);
      }
    }
  }

  public triggerBlockImpact(
    fighterId: 'p1' | 'p2',
    styleIdx: number,
    screenX: number,
    screenY: number,
    charHeightPx: number,
    facing: 1 | -1,
    unitScale: number,
    isFinalKick: boolean
  ): void {
    const slot = this.slots[fighterId];
    slot.impactFlash = 1.0;
    const u = Math.max(0.55, unitScale);
    const guardX = screenX + facing * 26 * u;
    const guardY = screenY - charHeightPx * 0.56;
    const mult = isFinalKick ? 1.45 : 1.0;

    if (styleIdx === 0) {
      // IRON GUARD: shower of bright steel forge sparks from guard point & boots
      const count = Math.round(12 * mult);
      for (let i = 0; i < count; i++) {
        const ang = (facing === 1 ? -0.9 : Math.PI - 0.9) + (Math.random() - 0.5) * 2.1;
        const spd = (110 + Math.random() * 190) * u;
        this.pushParticle({
          kind: 'iron_spark',
          front: true,
          x: guardX + (Math.random() - 0.5) * 20 * u,
          y: guardY + (Math.random() - 0.5) * 32 * u,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45 * u,
          life: 0.24 + Math.random() * 0.2,
          maxLife: 0.44,
          size: (2.6 + Math.random() * 2.4) * u,
          color: i % 3 === 0 ? 0xffffff : i % 2 === 0 ? 0xe2e8f0 : 0x94a3b8,
          phase: Math.random() * Math.PI * 2,
          spin: 0,
          variant: i % 3,
        });
      }
    } else if (styleIdx === 1) {
      // PHANTOM WARD: burst of glowing ectoplasmic wisps radiating outward
      const count = Math.round(10 * mult);
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = (55 + Math.random() * 125) * u;
        this.pushParticle({
          kind: 'phantom_wisp',
          front: i % 2 === 0,
          x: guardX + (Math.random() - 0.5) * 28 * u,
          y: guardY + (Math.random() - 0.5) * 54 * u,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 50 * u,
          life: 0.36 + Math.random() * 0.28,
          maxLife: 0.64,
          size: (5 + Math.random() * 5) * u,
          color: i % 2 === 0 ? 0x34d399 : 0xa7f3d0,
          phase: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 6,
          variant: i % 2,
        });
      }
    } else if (styleIdx === 2) {
      // CRIMSON PARRY: scattering flock of tiny shadow bats + jagged blood-red runes
      const batCount = Math.round(6 * mult);
      for (let i = 0; i < batCount; i++) {
        const ang = -Math.PI * 0.85 + Math.random() * Math.PI * 0.7;
        const spd = (105 + Math.random() * 145) * u;
        this.pushParticle({
          kind: 'crimson_bat',
          front: true,
          x: guardX + (Math.random() - 0.5) * 22 * u,
          y: guardY + (Math.random() - 0.5) * 40 * u,
          vx: Math.cos(ang) * spd + facing * 50 * u,
          vy: Math.sin(ang) * spd - 40 * u,
          life: 0.45 + Math.random() * 0.25,
          maxLife: 0.7,
          size: (7 + Math.random() * 4.5) * u,
          color: 0xf43f5e,
          phase: Math.random() * Math.PI * 2,
          spin: 0,
          variant: i % 3,
        });
      }
      const runeCount = Math.round(5 * mult);
      for (let i = 0; i < runeCount; i++) {
        this.pushParticle({
          kind: 'crimson_rune',
          front: true,
          x: guardX + (Math.random() - 0.5) * 56 * u,
          y: guardY + (Math.random() - 0.5) * 72 * u,
          vx: facing * (25 + Math.random() * 45) * u,
          vy: -(20 + Math.random() * 35) * u,
          life: 0.34 + Math.random() * 0.2,
          maxLife: 0.54,
          size: (9 + Math.random() * 5) * u,
          color: i % 2 === 0 ? 0xf43f5e : 0xfda4af,
          phase: Math.random() * Math.PI * 2,
          spin: 0,
          variant: i % 4,
        });
      }
    } else if (styleIdx === 3) {
      // SHADOW VEIL: burst of dark void smoke puffs & bright violet cinders
      const count = Math.round(11 * mult);
      for (let i = 0; i < count; i++) {
        const isSmoke = i % 2 === 0;
        const ang = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.4;
        const spd = (isSmoke ? 45 + Math.random() * 75 : 95 + Math.random() * 145) * u;
        this.pushParticle({
          kind: isSmoke ? 'shadow_smoke' : 'shadow_ember',
          front: !isSmoke,
          x: guardX + (Math.random() - 0.5) * 36 * u,
          y: guardY + (Math.random() - 0.5) * 60 * u,
          vx: Math.cos(ang) * spd + facing * 35 * u,
          vy: Math.sin(ang) * spd - 35 * u,
          life: isSmoke ? 0.42 + Math.random() * 0.24 : 0.32 + Math.random() * 0.22,
          maxLife: 0.66,
          size: (isSmoke ? 12 + Math.random() * 9 : 3.2 + Math.random() * 2.4) * u,
          color: isSmoke ? 0x1e0936 : i % 3 === 0 ? 0xe9d5ff : 0xa855f7,
          phase: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 4,
          variant: i % 3,
        });
      }
    } else {
      // MOON AEGIS: shimmering scatter of 4-point lunar stars & pale golden motes
      const count = Math.round(12 * mult);
      for (let i = 0; i < count; i++) {
        const isStar = i % 2 === 0;
        const ang = Math.random() * Math.PI * 2;
        const spd = (55 + Math.random() * 130) * u;
        this.pushParticle({
          kind: isStar ? 'moon_star' : 'moon_mote',
          front: isStar,
          x: guardX + (Math.random() - 0.5) * 32 * u,
          y: guardY + (Math.random() - 0.5) * 64 * u,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 30 * u,
          life: 0.38 + Math.random() * 0.26,
          maxLife: 0.64,
          size: (isStar ? 7.5 + Math.random() * 4.5 : 3.2 + Math.random() * 2.5) * u,
          color: i % 3 === 0 ? 0xfef9c3 : 0xfacc15,
          phase: Math.random() * Math.PI * 2,
          spin: (Math.random() - 0.5) * 5,
          variant: i % 2,
        });
      }
    }
  }

  private pushParticle(p: GuardParticle): void {
    if (this.particles.length >= 160) {
      this.particles.shift();
    }
    this.particles.push(p);
  }

  public update(dt: number, fighters: GuardRenderFighter[]): void {
    this.elapsed += dt;
    this.backGfx.clear();
    this.frontGfx.clear();

    for (const f of fighters) {
      const slot = this.slots[f.id];
      const isBlocking = f.blocking && f.blockStyleIdx >= 0;

      if (isBlocking) {
        if (slot.lastStyleIdx !== f.blockStyleIdx) {
          slot.holdTime = 0;
          slot.spawnAccum = 0.08; // immediate first spawn on guard enter
          slot.lastStyleIdx = f.blockStyleIdx;
        }
        slot.holdTime += dt;
        slot.activeIntensity = Math.min(1, slot.activeIntensity + dt * 9.5);
      } else {
        slot.activeIntensity = Math.max(0, slot.activeIntensity - dt * 7.5);
        if (slot.activeIntensity <= 0.01) {
          slot.lastStyleIdx = -1;
        }
      }

      if (slot.impactFlash > 0) {
        slot.impactFlash = Math.max(0, slot.impactFlash - dt * 4.2);
      }

      const styleIdx = isBlocking ? f.blockStyleIdx : slot.lastStyleIdx;
      const intensity = slot.activeIntensity;

      // Update Phantom Ward ghostly sprite afterimages (hide for all other styles)
      this.updatePhantomGhosts(slot, f, styleIdx === 1 ? intensity : 0);

      if (intensity > 0.02 && styleIdx >= 0) {
        // Continuous ambient spooky particles while holding the guard
        if (isBlocking) {
          this.spawnAmbientParticles(slot, f, styleIdx, dt);
        }

        // Draw bespoke structural spooky animation for each of the 5 guards
        const boost = Math.max(slot.impactFlash, f.blockImpactTimer > 0 ? Math.min(1, f.blockImpactTimer / 0.16) : 0);
        if (styleIdx === 0) {
          this.drawIronGuard(f, intensity, boost);
        } else if (styleIdx === 1) {
          this.drawPhantomWard(f, intensity, boost);
        } else if (styleIdx === 2) {
          this.drawCrimsonParry(f, intensity, boost);
        } else if (styleIdx === 3) {
          this.drawShadowVeil(f, intensity, boost);
        } else if (styleIdx === 4) {
          this.drawMoonAegis(f, intensity, boost);
        }
      }
    }

    // Update & render all active guard particles
    this.updateAndDrawParticles(dt);
  }

  private updatePhantomGhosts(slot: FighterGuardSlot, f: GuardRenderFighter, intensity: number): void {
    if (intensity <= 0.03) {
      for (const g of slot.ghosts) {
        if (g.visible) g.setVisible(false);
      }
      return;
    }

    const t = this.elapsed;
    const u = Math.max(0.55, f.unitScale);
    const boost = slot.impactFlash;
    const texKey = f.sprite.texture.key;
    const frameName = f.sprite.frame.name;

    for (let i = 0; i < slot.ghosts.length; i++) {
      const g = slot.ghosts[i];
      const idx = i + 1; // 1 = closer ghost, 2 = further drifting ghost
      const wave = Math.sin(t * 5.2 + i * 2.1);
      const driftBack = -f.facing * (14 * idx + wave * 7 + boost * 16 * idx) * u;
      const driftUp = -(4 * idx + Math.cos(t * 4.1 + i * 1.6) * 5 + boost * 8) * u;

      if (g.texture.key !== texKey || g.frame.name !== frameName) {
        g.setTexture(texKey, frameName);
      }

      const alpha = intensity * (i === 0 ? 0.36 : 0.21) * (1 + boost * 0.45);
      g.setVisible(true)
        .setPosition(f.sprite.x + driftBack, f.sprite.y + driftUp)
        .setFlipX(f.sprite.flipX)
        .setScale(f.sprite.scaleX * (1 + 0.025 * idx + boost * 0.04), f.sprite.scaleY * (1 + 0.02 * idx))
        .setAngle(f.sprite.angle - f.facing * (2.5 * idx + wave * 2))
        .setTint(i === 0 ? 0x34d399 : 0x6ee7b7)
        .setTintMode(Phaser.TintModes.MULTIPLY)
        .setAlpha(Phaser.Math.Clamp(alpha, 0, 0.58));
    }
  }

  private spawnAmbientParticles(slot: FighterGuardSlot, f: GuardRenderFighter, styleIdx: number, dt: number): void {
    const rate = styleIdx === 2 ? 0.14 : styleIdx === 3 ? 0.085 : 0.095;
    slot.spawnAccum += dt;
    if (slot.spawnAccum < rate) return;
    slot.spawnAccum -= rate;

    const u = Math.max(0.55, f.unitScale);
    const sx = f.screenX;
    const sy = f.screenY;
    const h = f.charHeightPx;

    if (styleIdx === 0) {
      // Iron Guard: popping steel sparks at feet/forearms + low cold mist
      const atFeet = Math.random() < 0.55;
      const px = sx + (Math.random() - 0.5) * 62 * u;
      const py = atFeet ? sy - Math.random() * 20 * u : sy - h * (0.45 + Math.random() * 0.25);
      this.pushParticle({
        kind: Math.random() < 0.72 ? 'iron_spark' : 'iron_mist',
        front: true,
        x: px,
        y: py,
        vx: (Math.random() - 0.5) * 65 * u + f.facing * 18 * u,
        vy: -(45 + Math.random() * 75) * u,
        life: 0.26 + Math.random() * 0.22,
        maxLife: 0.48,
        size: (2.2 + Math.random() * 2.2) * u,
        color: Math.random() < 0.5 ? 0xe2e8f0 : 0x94a3b8,
        phase: Math.random() * Math.PI * 2,
        spin: 0,
        variant: 0,
      });
    } else if (styleIdx === 1) {
      // Phantom Ward: rising ghostly emerald wisps drifting off shoulders/back
      const px = sx - f.facing * (8 + Math.random() * 34) * u + (Math.random() - 0.5) * 24 * u;
      const py = sy - h * (0.18 + Math.random() * 0.68);
      this.pushParticle({
        kind: 'phantom_wisp',
        front: Math.random() < 0.35,
        x: px,
        y: py,
        vx: -f.facing * (18 + Math.random() * 26) * u,
        vy: -(34 + Math.random() * 42) * u,
        life: 0.48 + Math.random() * 0.32,
        maxLife: 0.8,
        size: (4.5 + Math.random() * 4) * u,
        color: Math.random() < 0.55 ? 0x34d399 : 0xa7f3d0,
        phase: Math.random() * Math.PI * 2,
        spin: 0,
        variant: Math.random() < 0.5 ? 0 : 1,
      });
    } else if (styleIdx === 2) {
      // Crimson Parry: flickering blood-red runes + occasional small bat swooping out
      const spawnBat = Math.random() < 0.42;
      const px = sx + (Math.random() - 0.5) * 70 * u;
      const py = sy - h * (0.38 + Math.random() * 0.46);
      this.pushParticle({
        kind: spawnBat ? 'crimson_bat' : 'crimson_rune',
        front: true,
        x: px,
        y: py,
        vx: (spawnBat ? (Math.random() - 0.5) * 80 : f.facing * 12) * u,
        vy: -(24 + Math.random() * 36) * u,
        life: spawnBat ? 0.55 + Math.random() * 0.25 : 0.34 + Math.random() * 0.22,
        maxLife: 0.8,
        size: (spawnBat ? 6.5 + Math.random() * 3.5 : 8 + Math.random() * 4.5) * u,
        color: Math.random() < 0.6 ? 0xf43f5e : 0xfda4af,
        phase: Math.random() * Math.PI * 2,
        spin: 0,
        variant: Math.floor(Math.random() * 4),
      });
    } else if (styleIdx === 3) {
      // Shadow Veil: dark smoky puffs + glowing violet embers curling upward from feet
      const isSmoke = Math.random() < 0.45;
      const px = sx + (Math.random() - 0.5) * 76 * u;
      const py = sy - Math.random() * h * 0.35;
      this.pushParticle({
        kind: isSmoke ? 'shadow_smoke' : 'shadow_ember',
        front: !isSmoke && Math.random() < 0.55,
        x: px,
        y: py,
        vx: (Math.random() - 0.5) * 28 * u,
        vy: -(isSmoke ? 32 + Math.random() * 34 : 52 + Math.random() * 58) * u,
        life: isSmoke ? 0.48 + Math.random() * 0.28 : 0.4 + Math.random() * 0.28,
        maxLife: 0.76,
        size: (isSmoke ? 10 + Math.random() * 8 : 2.6 + Math.random() * 2.2) * u,
        color: isSmoke ? 0x19072e : Math.random() < 0.65 ? 0xa855f7 : 0xe9d5ff,
        phase: Math.random() * Math.PI * 2,
        spin: 0,
        variant: 0,
      });
    } else {
      // Moon Aegis: drifting pale moonlight motes & twinkling 4-point starlight glints
      const isStar = Math.random() < 0.38;
      const px = sx + (Math.random() - 0.5) * 78 * u;
      const py = sy - h * (0.12 + Math.random() * 0.75);
      this.pushParticle({
        kind: isStar ? 'moon_star' : 'moon_mote',
        front: isStar || Math.random() < 0.4,
        x: px,
        y: py,
        vx: (Math.random() - 0.5) * 20 * u,
        vy: -(22 + Math.random() * 34) * u,
        life: 0.5 + Math.random() * 0.32,
        maxLife: 0.82,
        size: (isStar ? 6 + Math.random() * 3.5 : 2.5 + Math.random() * 2.4) * u,
        color: Math.random() < 0.5 ? 0xfacc15 : 0xfef9c3,
        phase: Math.random() * Math.PI * 2,
        spin: 0,
        variant: 0,
      });
    }
  }

  // =========================================================================
  // 0: IRON GUARD — Haunted spectral iron chains rattling from floor & wrists
  // =========================================================================
  private drawIronGuard(f: GuardRenderFighter, intensity: number, boost: number): void {
    const t = this.elapsed;
    const u = Math.max(0.55, f.unitScale);
    const sx = f.screenX;
    const sy = f.screenY;
    const h = f.charHeightPx;

    // 3 haunted iron chains rising from the stone floor beside/behind the stance
    const chainSpecs = [
      { ox: -f.facing * 42 * u, heightFrac: 0.72, phase: 0.0, front: false },
      { ox: f.facing * 36 * u, heightFrac: 0.58, phase: 2.1, front: true },
      { ox: -f.facing * 18 * u, heightFrac: 0.86, phase: 4.0, front: false },
    ];

    for (const c of chainSpecs) {
      const gfx = c.front ? this.frontGfx : this.backGfx;
      const baseX = sx + c.ox;
      const baseY = sy - 2 * u;
      const links = 7;
      const chainH = h * c.heightFrac * (0.75 + 0.25 * intensity);
      const rattleFreq = 13 + boost * 14;
      const rattleAmp = (4.5 + boost * 7.5) * u;

      let px = baseX;
      let py = baseY;
      for (let i = 1; i <= links; i++) {
        const frac = i / links;
        const sway = Math.sin(t * rattleFreq + c.phase + i * 0.9) * rattleAmp * frac;
        const curve = Math.sin(frac * Math.PI) * f.facing * 10 * u * (c.front ? 1 : -1);
        const nx = baseX + sway + curve;
        const ny = baseY - chainH * frac;

        const mx = (px + nx) * 0.5;
        const my = (py + ny) * 0.5;
        const linkW = (i % 2 === 0 ? 7.5 : 5.2) * u;
        const linkH = 10.5 * u;
        const alpha = intensity * (c.front ? 0.88 : 0.68) * (1 - frac * 0.25);

        // Dark iron outline + bright cold steel link
        gfx.lineStyle(3.2 * u, 0x0f172a, alpha);
        gfx.strokeEllipse(mx, my, linkW, linkH);
        gfx.lineStyle(1.7 * u, boost > 0.2 ? 0xffffff : 0xcbd5e1, alpha);
        gfx.strokeEllipse(mx, my, linkW * 0.88, linkH * 0.88);

        px = nx;
        py = ny;
      }

      // Spectral iron shackle glint at the tip of the chain
      const tipGlow = intensity * (0.55 + 0.35 * Math.sin(t * 10 + c.phase) + boost * 0.35);
      gfx.fillStyle(0xe2e8f0, Math.min(1, tipGlow));
      gfx.fillCircle(px, py, (3.2 + boost * 2.5) * u);
    }

    // Ground-level cold iron dust wisps hugging boots (strictly horizontal on floor)
    const mistA = intensity * (0.28 + boost * 0.32);
    this.backGfx.fillStyle(0x94a3b8, mistA);
    this.backGfx.fillEllipse(sx, sy - 3 * u, (118 + boost * 32) * u, 14 * u);
  }

  // =========================================================================
  // 1: PHANTOM WARD — Ghostly afterimages (sprites) + curling spectral tendrils
  // =========================================================================
  private drawPhantomWard(f: GuardRenderFighter, intensity: number, boost: number): void {
    const t = this.elapsed;
    const u = Math.max(0.55, f.unitScale);
    const sx = f.screenX;
    const sy = f.screenY;
    const h = f.charHeightPx;

    // 3 ethereal emerald spirit-ribbons drifting backward off the fighter's silhouette
    for (let i = 0; i < 3; i++) {
      const startY = sy - h * (0.24 + i * 0.25);
      const startX = sx - f.facing * (8 + i * 4) * u;
      const len = (54 + i * 14 + boost * 28) * u;
      const segs = 6;

      this.backGfx.lineStyle((3.6 - i * 0.5 + boost * 2) * u, i === 1 ? 0xa7f3d0 : 0x34d399, intensity * (0.48 + boost * 0.35));
      this.backGfx.beginPath();
      this.backGfx.moveTo(startX, startY);
      for (let s = 1; s <= segs; s++) {
        const frac = s / segs;
        const wx = startX - f.facing * len * frac;
        const wy = startY - frac * 22 * u + Math.sin(t * 7.5 + i * 2.2 - frac * 4.5) * (8 + boost * 6) * u;
        this.backGfx.lineTo(wx, wy);
      }
      this.backGfx.strokePath();
    }

    // Subtle ghostly mist pool at feet
    this.backGfx.fillStyle(0x34d399, intensity * (0.22 + boost * 0.28));
    this.backGfx.fillEllipse(sx - f.facing * 12 * u, sy - 4 * u, (110 + boost * 26) * u, 16 * u);
  }

  // =========================================================================
  // 2: CRIMSON PARRY — Fluttering shadow bats & flickering blood-red sigils
  // =========================================================================
  private drawCrimsonParry(f: GuardRenderFighter, intensity: number, boost: number): void {
    const t = this.elapsed;
    const u = Math.max(0.55, f.unitScale);
    const sx = f.screenX;
    const sy = f.screenY;
    const h = f.charHeightPx;

    // 3 persistent fluttering tiny vampire bats swooping around upper shoulders/back
    for (let i = 0; i < 3; i++) {
      const speed = 3.2 + i * 0.7;
      const ph = t * speed + i * 2.15;
      const bx = sx + Math.sin(ph) * (44 + i * 10 + boost * 16) * u - f.facing * 8 * u;
      const by = sy - h * (0.58 + i * 0.14) + Math.cos(ph * 1.6) * 14 * u;
      const front = Math.cos(ph) > 0;
      const gfx = front ? this.frontGfx : this.backGfx;
      this.drawBatSilhouette(gfx, bx, by, (7.5 + i * 1.1 + boost * 2) * u, t * 22 + i * 2, intensity, 0xf43f5e);
    }

    // Flickering sharp crimson parry-rune mark near the fighter's forward guard hand
    const runePulse = 0.55 + 0.45 * Math.sin(t * 14);
    const rx = sx + f.facing * 32 * u;
    const ry = sy - h * 0.58;
    const rSize = (11 + boost * 7) * u;
    this.drawGothicRune(this.frontGfx, rx, ry, rSize, 0xf43f5e, intensity * (0.65 * runePulse + boost * 0.35), Math.floor(t * 4) % 4);
  }

  // =========================================================================
  // 3: SHADOW VEIL — Writhing dark shadow tendrils rising from floor shadow
  // =========================================================================
  private drawShadowVeil(f: GuardRenderFighter, intensity: number, boost: number): void {
    const t = this.elapsed;
    const u = Math.max(0.55, f.unitScale);
    const sx = f.screenX;
    const sy = f.screenY;
    const h = f.charHeightPx;

    // Dark spreading shadow pool beneath boots
    this.backGfx.fillStyle(0x090414, intensity * 0.72);
    this.backGfx.fillEllipse(sx, sy - 2 * u, (132 + boost * 36) * u, 20 * u);
    this.backGfx.lineStyle(1.8 * u, 0xa855f7, intensity * (0.45 + boost * 0.45));
    this.backGfx.strokeEllipse(sx, sy - 2 * u, (124 + boost * 32) * u, 16 * u);

    // 5 writhing shadow tendrils snaking upward around the crouched stance
    const tendrilOffsets = [-46, -24, 0, 22, 44];
    for (let i = 0; i < tendrilOffsets.length; i++) {
      const front = i === 1 || i === 3;
      const gfx = front ? this.frontGfx : this.backGfx;
      const baseX = sx + tendrilOffsets[i] * u;
      const baseY = sy - 3 * u;
      const maxH = h * (0.42 + (i % 3) * 0.17 + boost * 0.18) * intensity;
      const segs = 7;

      // Outer violet glow stroke + inner deep void-black core
      for (let pass = 0; pass < 2; pass++) {
        const isCore = pass === 1;
        gfx.lineStyle(
          (isCore ? 3.2 : 6.2 + boost * 2.5) * u,
          isCore ? 0x0b0418 : 0xa855f7,
          intensity * (isCore ? 0.92 : 0.42 + boost * 0.4)
        );
        gfx.beginPath();
        gfx.moveTo(baseX, baseY);
        for (let s = 1; s <= segs; s++) {
          const frac = s / segs;
          const curl = Math.sin(t * (5.5 + i * 0.6) + i * 1.4 - frac * 4.2) * (12 + boost * 9) * u * frac;
          const lean = (i < 2 ? -1 : i > 2 ? 1 : f.facing * 0.5) * frac * 14 * u;
          const tx = baseX + curl + lean;
          const ty = baseY - maxH * frac;
          gfx.lineTo(tx, ty);
        }
        gfx.strokePath();
      }
    }
  }

  // =========================================================================
  // 4: MOON AEGIS — Hovering gothic crescent moon, lunar shimmer & spectral mist
  // =========================================================================
  private drawMoonAegis(f: GuardRenderFighter, intensity: number, boost: number): void {
    const t = this.elapsed;
    const u = Math.max(0.55, f.unitScale);
    const sx = f.screenX;
    const sy = f.screenY;
    const h = f.charHeightPx;

    // Hovering gothic crescent moon behind & above the fighter's rear shoulder
    const mx = sx - f.facing * 32 * u;
    const my = sy - h * 0.84 + Math.sin(t * 3.1) * 5 * u;
    const r = (22 + boost * 5) * u;
    const glowAlpha = intensity * (0.2 + 0.08 * Math.sin(t * 4.5) + boost * 0.35);

    // Soft pale moonlight halo strictly around the small crescent itself
    this.backGfx.fillStyle(0xfacc15, glowAlpha * 0.55);
    this.backGfx.fillCircle(mx, my, r * 1.55);

    // Draw crisp crescent polygon (outer arc + inner offset arc)
    const steps = 16;
    const startA = -Math.PI * 0.72;
    const endA = Math.PI * 0.72;
    const dir = f.facing; // horns face toward the opponent
    this.backGfx.fillStyle(boost > 0.25 ? 0xffffff : 0xfef08a, intensity * 0.92);
    this.backGfx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const a = startA + (endA - startA) * (i / steps);
      const px = mx - dir * Math.cos(a) * r;
      const py = my + Math.sin(a) * r;
      if (i === 0) this.backGfx.moveTo(px, py);
      else this.backGfx.lineTo(px, py);
    }
    for (let i = steps; i >= 0; i--) {
      const a = startA + (endA - startA) * (i / steps);
      const px = mx - dir * (Math.cos(a) * r * 0.68 - r * 0.38);
      const py = my + Math.sin(a) * r * 0.82;
      this.backGfx.lineTo(px, py);
    }
    this.backGfx.closePath();
    this.backGfx.fillPath();

    // Flowing silver-gold spectral mist ribbons curling gently near boots & waist
    for (let i = 0; i < 2; i++) {
      const ry = sy - h * (0.14 + i * 0.36);
      const segs = 7;
      const span = (56 + boost * 18) * u;
      this.backGfx.lineStyle((2.8 + boost * 1.5) * u, i === 0 ? 0xfef9c3 : 0xfacc15, intensity * (0.38 + boost * 0.35));
      this.backGfx.beginPath();
      for (let s = 0; s <= segs; s++) {
        const frac = s / segs;
        const px = sx - span + frac * span * 2;
        const py = ry + Math.sin(t * 4.2 + i * 2.5 + frac * Math.PI * 2) * 7 * u;
        if (s === 0) this.backGfx.moveTo(px, py);
        else this.backGfx.lineTo(px, py);
      }
      this.backGfx.strokePath();
    }

    // Crisp lunar crescent slash shimmer in front of guard on block impact
    if (boost > 0.08) {
      const slashX = sx + f.facing * 30 * u;
      const slashY = sy - h * 0.56;
      const sr = (26 + (1 - boost) * 18) * u;
      this.frontGfx.lineStyle(3.2 * u, 0xfef9c3, boost * 0.95);
      this.frontGfx.beginPath();
      this.frontGfx.arc(
        slashX - f.facing * 12 * u,
        slashY,
        sr,
        f.facing === 1 ? -0.95 : Math.PI - 0.95,
        f.facing === 1 ? 0.95 : Math.PI + 0.95,
        false
      );
      this.frontGfx.strokePath();
    }
  }

  // =========================================================================
  // Particle Simulation & Drawing
  // =========================================================================
  private updateAndDrawParticles(dt: number): void {
    const t = this.elapsed;

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      // Per-kind motion
      if (p.kind === 'iron_spark') {
        p.vy += 320 * dt;
      } else if (p.kind === 'phantom_wisp' || p.kind === 'moon_mote') {
        p.x += Math.sin(t * 7 + p.phase) * 26 * dt;
      } else if (p.kind === 'crimson_bat') {
        p.y += Math.sin(t * 18 + p.phase) * 32 * dt;
      } else if (p.kind === 'shadow_smoke') {
        p.vx *= Math.pow(0.25, dt);
        p.size += 12 * dt;
      }

      p.x += p.vx * dt;
      p.y += p.vy * dt;

      const alpha = Phaser.Math.Clamp(p.life / Math.max(0.01, p.maxLife * 0.65), 0, 1);
      const gfx = p.front ? this.frontGfx : this.backGfx;

      if (p.kind === 'iron_spark') {
        gfx.lineStyle(Math.max(1.5, p.size * 0.65), p.color, alpha);
        gfx.lineBetween(p.x, p.y, p.x - p.vx * 0.032, p.y - p.vy * 0.032);
      } else if (p.kind === 'iron_mist') {
        gfx.fillStyle(p.color, alpha * 0.35);
        gfx.fillEllipse(p.x, p.y, p.size * 3.8, p.size * 1.4);
      } else if (p.kind === 'phantom_wisp') {
        // Teardrop ghostly wisp with bright core
        gfx.fillStyle(p.color, alpha * 0.35);
        gfx.fillCircle(p.x, p.y, p.size * 1.55);
        gfx.fillStyle(0xecfdf5, alpha * 0.9);
        gfx.fillCircle(p.x, p.y, p.size * 0.55);
        gfx.fillStyle(p.color, alpha * 0.65);
        gfx.fillTriangle(
          p.x - p.size * 0.6,
          p.y,
          p.x + p.size * 0.6,
          p.y,
          p.x + Math.sin(t * 10 + p.phase) * p.size * 0.5,
          p.y + p.size * 2.1
        );
      } else if (p.kind === 'crimson_bat') {
        this.drawBatSilhouette(gfx, p.x, p.y, p.size, t * 26 + p.phase, alpha, p.color);
      } else if (p.kind === 'crimson_rune') {
        this.drawGothicRune(gfx, p.x, p.y, p.size, p.color, alpha * 0.9, p.variant);
      } else if (p.kind === 'shadow_smoke') {
        gfx.fillStyle(0x0b0318, alpha * 0.52);
        gfx.fillCircle(p.x, p.y, p.size);
        gfx.lineStyle(1.4, 0xa855f7, alpha * 0.32);
        gfx.strokeCircle(p.x, p.y, p.size * 0.85);
      } else if (p.kind === 'shadow_ember') {
        gfx.fillStyle(p.color, alpha * 0.4);
        gfx.fillCircle(p.x, p.y, p.size * 2.0);
        gfx.fillStyle(0xf5d0fe, alpha);
        gfx.fillCircle(p.x, p.y, p.size * 0.85);
      } else if (p.kind === 'moon_mote') {
        gfx.fillStyle(p.color, alpha * 0.38);
        gfx.fillCircle(p.x, p.y, p.size * 2.1);
        gfx.fillStyle(0xffffff, alpha * 0.95);
        gfx.fillCircle(p.x, p.y, p.size * 0.8);
      } else if (p.kind === 'moon_star') {
        // Twinkling 4-point lunar star
        const s = p.size * (0.7 + 0.35 * Math.sin(t * 14 + p.phase));
        gfx.lineStyle(1.8, p.color, alpha * 0.95);
        gfx.lineBetween(p.x - s, p.y, p.x + s, p.y);
        gfx.lineBetween(p.x, p.y - s, p.x, p.y + s);
        gfx.fillStyle(0xffffff, alpha);
        gfx.fillCircle(p.x, p.y, s * 0.28);
      }
    }
  }

  private drawBatSilhouette(
    gfx: Phaser.GameObjects.Graphics,
    x: number,
    y: number,
    size: number,
    flapPhase: number,
    alpha: number,
    rimColor: number
  ): void {
    const wingY = Math.sin(flapPhase) * size * 0.65;
    // Crimson rim glow behind tiny bat wings
    gfx.lineStyle(Math.max(2, size * 0.32), rimColor, alpha * 0.72);
    gfx.beginPath();
    gfx.moveTo(x - size * 1.15, y + wingY);
    gfx.lineTo(x - size * 0.45, y - size * 0.35);
    gfx.lineTo(x, y + size * 0.1);
    gfx.lineTo(x + size * 0.45, y - size * 0.35);
    gfx.lineTo(x + size * 1.15, y + wingY);
    gfx.strokePath();

    // Dark shadow bat core
    gfx.lineStyle(Math.max(1.4, size * 0.18), 0x140308, alpha * 0.95);
    gfx.beginPath();
    gfx.moveTo(x - size, y + wingY);
    gfx.lineTo(x - size * 0.4, y - size * 0.25);
    gfx.lineTo(x, y + size * 0.08);
    gfx.lineTo(x + size * 0.4, y - size * 0.25);
    gfx.lineTo(x + size, y + wingY);
    gfx.strokePath();
  }

  private drawGothicRune(
    gfx: Phaser.GameObjects.Graphics,
    x: number,
    y: number,
    size: number,
    color: number,
    alpha: number,
    variant: number
  ): void {
    const s = size * 0.55;
    gfx.lineStyle(Math.max(1.8, size * 0.2), color, alpha);
    if (variant === 0) {
      // Fang/spear rune
      gfx.lineBetween(x, y - s, x, y + s);
      gfx.lineBetween(x - s * 0.65, y - s * 0.25, x, y - s);
      gfx.lineBetween(x + s * 0.65, y - s * 0.25, x, y - s);
      gfx.lineBetween(x - s * 0.5, y + s * 0.35, x + s * 0.5, y + s * 0.35);
    } else if (variant === 1) {
      // Crossed dagger sigil
      gfx.lineBetween(x - s * 0.65, y - s * 0.7, x + s * 0.65, y + s * 0.7);
      gfx.lineBetween(x + s * 0.65, y - s * 0.7, x - s * 0.65, y + s * 0.7);
      gfx.lineBetween(x, y - s, x, y + s);
    } else if (variant === 2) {
      // Jagged lightning-claw rune
      gfx.beginPath();
      gfx.moveTo(x - s * 0.5, y - s);
      gfx.lineTo(x + s * 0.45, y - s * 0.15);
      gfx.lineTo(x - s * 0.45, y + s * 0.2);
      gfx.lineTo(x + s * 0.5, y + s);
      gfx.strokePath();
    } else {
      // Diamond-fang seal
      gfx.beginPath();
      gfx.moveTo(x, y - s);
      gfx.lineTo(x + s * 0.65, y);
      gfx.lineTo(x, y + s);
      gfx.lineTo(x - s * 0.65, y);
      gfx.closePath();
      gfx.strokePath();
    }
  }

  public destroy(): void {
    this.backGfx.destroy();
    this.frontGfx.destroy();
    for (const key of ['p1', 'p2'] as const) {
      for (const g of this.slots[key].ghosts) {
        g.destroy();
      }
      this.slots[key].ghosts = [];
    }
    this.particles = [];
  }
}
