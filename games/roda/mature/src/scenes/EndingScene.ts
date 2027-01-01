import Phaser from 'phaser';
import { audio } from '../audio';
import {
  ANKHARA_FIGHTER_ID,
  ANKHARA_ORIGIN_X,
  ANKHARA_ORIGIN_Y,
  ANKHARA_SCALE_FACTOR,
  FIGHTERS,
  getEndingDialogue,
  getFighterDefById,
  HOLLY_CELL_SIZE,
  HOLLY_FIGHTER_ID,
  HOLLY_ORIGIN_X,
  HOLLY_ORIGIN_Y,
  HOLLY_SCALE_FACTOR,
  isAnkhara,
  isKeisha,
  isWinterTwin,
  IVORY_FIGHTER_ID,
  KEISHA_ORIGIN_X,
  KEISHA_ORIGIN_Y,
  KEISHA_SCALE_FACTOR,
  TOTAL_FIGHTS,
} from '../data';
import { applyHiDpiCamera, getLogicalSize, getLogicalSizeFromResize } from '../display';
import { inputManager } from '../input';
import { FighterDef, RunProgress } from '../types';

/**
 * Sprite-centered, sprite-guided ending for Dark RODA:
 * The champion conquers the castle halls, answers Capoeira Roda Mestre Ankhara's final test,
 * and shatters the curse as dawn breaks while the other fighters celebrate.
 */
export class EndingScene extends Phaser.Scene {
  private run!: RunProgress;
  private heroDef!: FighterDef;
  private rivalDef!: FighterDef;

  private bgImg!: Phaser.GameObjects.Image;
  private moodOverlay!: Phaser.GameObjects.Rectangle;
  private skullEmblem!: Phaser.GameObjects.Image;
  private heroSprite!: Phaser.GameObjects.Sprite;
  private rivalSprite!: Phaser.GameObjects.Sprite;
  private heroShadow!: Phaser.GameObjects.Ellipse;
  private rivalShadow!: Phaser.GameObjects.Ellipse;
  private allySprites: Phaser.GameObjects.Sprite[] = [];
  private allyDefs: FighterDef[] = [];

  private rivalBubbleGfx!: Phaser.GameObjects.Graphics;
  private rivalBubbleName!: Phaser.GameObjects.Text;
  private rivalBubbleTxt!: Phaser.GameObjects.Text;
  private heroBubbleGfx!: Phaser.GameObjects.Graphics;
  private heroBubbleName!: Phaser.GameObjects.Text;
  private heroBubbleTxt!: Phaser.GameObjects.Text;

  private titleTxt!: Phaser.GameObjects.Text;
  private summaryTxt!: Phaser.GameObjects.Text;
  private recordTxt!: Phaser.GameObjects.Text;
  private replayBtn!: Phaser.GameObjects.Rectangle;
  private replayTxt!: Phaser.GameObjects.Text;
  private animTimer = 0;
  private onResizeBound?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'EndingScene' });
  }

  public init(data?: { run?: RunProgress }): void {
    this.run = data?.run
      ? { ...data.run }
      : {
          playerFighterId: 1,
          difficulty: 'normal',
          seriesMode: 'auto',
          fightIndex: TOTAL_FIGHTS,
          wins: TOTAL_FIGHTS,
          losses: 0,
          totalKicksLanded: TOTAL_FIGHTS * 10,
          totalBlocks: 0,
          finalChallengerId: ANKHARA_FIGHTER_ID,
        };

    this.heroDef = getFighterDefById(this.run.playerFighterId);
    const defaultRivalId = this.heroDef.id === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID;
    const rivalId =
      this.run.finalChallengerId && this.run.finalChallengerId !== this.heroDef.id
        ? this.run.finalChallengerId
        : defaultRivalId;
    this.rivalDef = getFighterDefById(rivalId);

    this.allySprites = [];
    this.allyDefs = [];
    this.animTimer = 0;
  }

  public preload(): void {
    if (this.heroDef.id === IVORY_FIGHTER_ID && !this.textures.exists('ivory_victory')) {
      this.load.spritesheet('ivory_victory', 'assets/sprites/ivory/ivory_victory.webp', {
        frameWidth: HOLLY_CELL_SIZE,
        frameHeight: HOLLY_CELL_SIZE,
      });
    }
  }

  private getOriginFor(id: number): [number, number] {
    if (isWinterTwin(id)) return [HOLLY_ORIGIN_X, HOLLY_ORIGIN_Y];
    if (isAnkhara(id)) return [ANKHARA_ORIGIN_X, ANKHARA_ORIGIN_Y];
    if (isKeisha(id)) return [KEISHA_ORIGIN_X, KEISHA_ORIGIN_Y];
    return [0.5, 0.968];
  }

  private getScaleMultFor(id: number): number {
    if (isWinterTwin(id)) return HOLLY_SCALE_FACTOR;
    if (isAnkhara(id)) return ANKHARA_SCALE_FACTOR;
    if (isKeisha(id)) return KEISHA_SCALE_FACTOR;
    return 1;
  }

  public create(): void {
    inputManager.resetEdges();
    audio.playSfx(this, 'victory_fanfare', 0.85);

    if (window.game) {
      window.game.state.screen = 'gameover';
      window.game.state.wins = this.run.wins;
      window.game.state.losses = this.run.losses;
    }

    const dialogue = getEndingDialogue(this.heroDef, this.rivalDef, this.run.wins, this.run.losses);

    this.bgImg = this.add.image(0, 0, 'stage_12').setOrigin(0.5).setDepth(0);
    this.moodOverlay = this.add.rectangle(0, 0, 100, 100, 0xfef08a, 0.16).setDepth(2);

    this.skullEmblem = this.add
      .image(0, 0, 'hud_skull')
      .setOrigin(0.5)
      .setAlpha(0.24)
      .setTint(0xfef08a)
      .setDepth(4);

    // Other 8 fighters in the background arc
    const others = FIGHTERS.filter((f) => f.id !== this.heroDef.id && f.id !== this.rivalDef.id);
    const half = Math.floor(others.length / 2);
    for (let i = 0; i < others.length; i++) {
      const [ox, oy] = this.getOriginFor(others[i].id);
      const spr = this.add
        .sprite(0, 0, others[i].key, 0)
        .setOrigin(ox, oy)
        .setFlipX(i >= half)
        .setAlpha(0.95)
        .setDepth(8 + (i % 3));
      this.allySprites.push(spr);
      this.allyDefs.push(others[i]);
    }

    this.heroShadow = this.add.ellipse(0, 0, 150, 30, 0x000000, 0.52).setDepth(18);
    this.rivalShadow = this.add.ellipse(0, 0, 150, 30, 0x000000, 0.52).setDepth(18);

    const [hox, hoy] = this.getOriginFor(this.heroDef.id);
    const [rox, roy] = this.getOriginFor(this.rivalDef.id);
    const heroTex =
      this.heroDef.id === IVORY_FIGHTER_ID && this.textures.exists('ivory_victory')
        ? 'ivory_victory'
        : this.heroDef.key;
    this.heroSprite = this.add
      .sprite(0, 0, heroTex, 0)
      .setOrigin(hox, hoy)
      .setFlipX(false)
      .setDepth(24);

    this.rivalSprite = this.add
      .sprite(0, 0, this.rivalDef.key, 0)
      .setOrigin(rox, roy)
      .setFlipX(true)
      .setDepth(22);

    this.rivalBubbleGfx = this.add.graphics().setDepth(34);
    this.rivalBubbleName = this.add
      .text(0, 0, this.rivalDef.name, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '16px',
        color: '#090611',
      })
      .setOrigin(0.5)
      .setDepth(35);
    this.rivalBubbleTxt = this.add
      .text(0, 0, dialogue.rivalLine, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12px',
        color: '#0f172a',
        align: 'center',
        wordWrap: { width: 320 },
      })
      .setOrigin(0.5)
      .setDepth(35);

    this.heroBubbleGfx = this.add.graphics().setDepth(36);
    this.heroBubbleName = this.add
      .text(0, 0, this.heroDef.name, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '16px',
        color: '#090611',
      })
      .setOrigin(0.5)
      .setDepth(37);
    this.heroBubbleTxt = this.add
      .text(0, 0, dialogue.heroLine, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12px',
        color: '#0f172a',
        align: 'center',
        wordWrap: { width: 320 },
      })
      .setOrigin(0.5)
      .setDepth(37);

    this.titleTxt = this.add
      .text(0, 0, dialogue.title, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '48px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 9,
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(40);

    this.summaryTxt = this.add
      .text(0, 0, dialogue.summary, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12.5px',
        color: '#fef3c7',
        stroke: '#090611',
        strokeThickness: 5,
        align: 'center',
        wordWrap: { width: 860 },
      })
      .setOrigin(0.5)
      .setDepth(40);

    this.recordTxt = this.add
      .text(
        0,
        0,
        `FINAL RECORD — WINS: ${this.run.wins}   LOSSES: ${this.run.losses}   DIFFICULTY: ${this.run.difficulty.toUpperCase()}`,
        {
          fontFamily: 'ChakraPetch, sans-serif',
          fontSize: '15px',
          color: '#fde047',
          stroke: '#090611',
          strokeThickness: 5,
        }
      )
      .setOrigin(0.5)
      .setDepth(40);

    this.replayBtn = this.add
      .rectangle(0, 0, 320, 46, 0xfacc15)
      .setStrokeStyle(3.5, 0x090611)
      .setDepth(40);

    this.replayTxt = this.add
      .text(0, 0, 'PLAY AGAIN! (A)', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '22px',
        color: '#090611',
      })
      .setOrigin(0.5)
      .setDepth(41);


    applyHiDpiCamera(this);
    const { width: initW, height: initH } = getLogicalSize(this);
    this.layout(initW, initH);

    this.onResizeBound = (size: Phaser.Structs.Size) => {
      applyHiDpiCamera(this);
      const { width, height } = getLogicalSizeFromResize(size);
      this.layout(width, height);
    };
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });
  }

  private drawSpeechBubble(
    gfx: Phaser.GameObjects.Graphics,
    nameTxt: Phaser.GameObjects.Text,
    bodyTxt: Phaser.GameObjects.Text,
    cx: number,
    cy: number,
    tailTargetX: number,
    accentColor: number,
    compact: boolean
  ): void {
    gfx.clear();
    const padX = compact ? 11 : 16;
    const padY = compact ? 8 : 10;
    const nameGap = compact ? 16 : 20;
    const bw = Math.max(nameTxt.width, bodyTxt.width) + padX * 2;
    const bh = nameGap + bodyTxt.height + padY * 2;

    nameTxt.setPosition(cx, cy - bh / 2 + padY + 6);
    bodyTxt.setPosition(cx, cy + nameGap * 0.45);

    gfx.fillStyle(0x090611, 0.92);
    gfx.fillRoundedRect(cx - bw / 2 + 4, cy - bh / 2 + 4, bw, bh, 14);

    gfx.fillStyle(0xfffbeb, 1);
    gfx.lineStyle(3, 0x090611, 1);
    gfx.fillRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 14);
    gfx.strokeRoundedRect(cx - bw / 2, cy - bh / 2, bw, bh, 14);

    gfx.fillStyle(accentColor, 0.22);
    gfx.fillRoundedRect(cx - bw / 2 + 4, cy - bh / 2 + 3, bw - 8, nameGap + 2, 10);

    const tailX = Phaser.Math.Clamp(tailTargetX, cx - bw / 2 + 18, cx + bw / 2 - 18);
    gfx.fillStyle(0xfffbeb, 1);
    gfx.fillTriangle(
      tailX - 8,
      cy + bh / 2 - 2,
      tailX + 8,
      cy + bh / 2 - 2,
      tailX,
      cy + bh / 2 + 12
    );
    gfx.lineStyle(3, 0x090611, 1);
    gfx.lineBetween(tailX - 8, cy + bh / 2, tailX, cy + bh / 2 + 12);
    gfx.lineBetween(tailX + 8, cy + bh / 2, tailX, cy + bh / 2 + 12);
  }

  private layout(w: number, h: number): void {
    const unit = Math.min(w / 1280, h / 720);
    const compact = h < 500 || w < 860;

    const bgScale = Math.max(w / 2048, h / 1024);
    this.bgImg.setPosition(w / 2, h / 2).setScale(bgScale);
    this.moodOverlay.setPosition(w / 2, h / 2).setSize(w, h);

    this.titleTxt.setPosition(w / 2, h * 0.085).setFontSize(compact ? 24 : 40);
    this.summaryTxt
      .setPosition(w / 2, h * 0.165)
      .setFontSize(compact ? 9 : 11.5)
      .setWordWrapWidth(Math.min(w - 40, 860));

    const floorY = h * 0.8;
    this.skullEmblem.setPosition(w / 2, floorY - 190 * unit).setScale(0.65 * unit);

    const allyScale = unit * 0.82;
    const span = Math.min(w * 0.88, 1120);
    for (let i = 0; i < this.allySprites.length; i++) {
      const t = this.allySprites.length > 1 ? i / (this.allySprites.length - 1) : 0.5;
      const xOff = (t - 0.5) * span;
      const pushOut = xOff >= 0 ? 78 * unit : -78 * unit;
      const ax = w / 2 + xOff * 0.82 + pushOut;
      const arcY = floorY - Math.abs(t - 0.5) * 26 * unit - 32 * unit;
      const mult = this.allyDefs[i] ? this.getScaleMultFor(this.allyDefs[i].id) : 1;
      this.allySprites[i].setPosition(ax, arcY).setScale(allyScale * mult);
    }

    const heroX = w * 0.38;
    const rivalX = w * 0.62;
    const centerScale = unit * 1.24;

    this.heroShadow.setPosition(heroX, floorY + 4).setScale(unit * 0.9, unit * 0.8);
    this.rivalShadow.setPosition(rivalX, floorY + 4).setScale(unit * 0.9, unit * 0.8);
    this.heroSprite
      .setPosition(heroX, floorY + 4)
      .setScale(centerScale * this.getScaleMultFor(this.heroDef.id));
    this.rivalSprite
      .setPosition(rivalX, floorY + 4)
      .setScale(centerScale * this.getScaleMultFor(this.rivalDef.id));

    const wrapW = compact ? Math.min(185, w * 0.42) : Math.min(340, w * 0.36);
    this.heroBubbleName.setFontSize(compact ? 9 : 11);
    this.heroBubbleTxt.setFontSize(compact ? 9 : 11).setWordWrapWidth(wrapW);
    this.rivalBubbleName.setFontSize(compact ? 9 : 11);
    this.rivalBubbleTxt.setFontSize(compact ? 9 : 11).setWordWrapWidth(wrapW);

    const bubbleY = Math.max(h * 0.285, floorY - 345 * unit);
    const heroBubbleX = Phaser.Math.Clamp(heroX - 40 * unit, wrapW * 0.5 + 16, w * 0.48 - wrapW * 0.5);
    const rivalBubbleX = Phaser.Math.Clamp(rivalX + 40 * unit, w * 0.52 + wrapW * 0.5, w - wrapW * 0.5 - 16);

    this.drawSpeechBubble(
      this.heroBubbleGfx,
      this.heroBubbleName,
      this.heroBubbleTxt,
      heroBubbleX,
      bubbleY,
      heroX,
      this.heroDef.accentColor,
      compact
    );
    this.drawSpeechBubble(
      this.rivalBubbleGfx,
      this.rivalBubbleName,
      this.rivalBubbleTxt,
      rivalBubbleX,
      bubbleY,
      rivalX,
      this.rivalDef.accentColor,
      compact
    );

    this.recordTxt.setPosition(w / 2, h * 0.865).setFontSize(compact ? 11 : 14);
    this.replayBtn.setPosition(w / 2, h * 0.935).setSize(compact ? 240 : 320, compact ? 36 : 46);
    this.replayTxt.setPosition(w / 2, h * 0.935).setFontSize(compact ? 12 : 15);
  }

  public update(time: number, delta: number): void {
    this.animTimer += delta / 1000;

    this.skullEmblem.setAlpha(0.18 + 0.08 * Math.sin(time * 0.004));

    if (isWinterTwin(this.heroDef.id)) {
      this.heroSprite.setFrame(Math.floor(time / 180) % 4);
    } else if (isAnkhara(this.heroDef.id)) {
      const cycle = this.animTimer % 2.8;
      if (cycle > 1.95 && this.textures.exists('ankhara_kick')) {
        const idx = Math.floor(((cycle - 1.95) / 0.85) * 8) % 4;
        if (this.heroSprite.texture.key !== 'ankhara_kick') {
          this.heroSprite.setTexture('ankhara_kick', idx);
        } else {
          this.heroSprite.setFrame(idx);
        }
      } else {
        if (this.heroSprite.texture.key !== this.heroDef.key) {
          this.heroSprite.setTexture(this.heroDef.key, 0);
        }
        this.heroSprite.setFrame(0);
      }
    } else if (isKeisha(this.heroDef.id)) {
      const cycle = this.animTimer % 2.8;
      if (cycle > 1.9 && this.textures.exists('keisha_kick')) {
        const idx = Math.min(11, Math.floor(((cycle - 1.9) / 0.9) * 12));
        if (this.heroSprite.texture.key !== 'keisha_kick') {
          this.heroSprite.setTexture('keisha_kick', idx);
        } else {
          this.heroSprite.setFrame(idx);
        }
      } else {
        if (this.heroSprite.texture.key !== this.heroDef.key) {
          this.heroSprite.setTexture(this.heroDef.key, 0);
        }
        this.heroSprite.setFrame(Math.sin(time * 0.0045) > 0.2 ? 11 : 0);
      }
    } else {
      const cycle = this.animTimer % 2.8;
      if (cycle > 2.05) {
        const idx = Math.min(8, Math.floor(((cycle - 2.05) / 0.75) * 9));
        this.heroSprite.setFrame(idx);
      } else {
        const inhale = Math.sin(time * 0.0045) > 0.15;
        this.heroSprite.setFrame(inhale ? 12 : 0);
      }
    }

    if (isWinterTwin(this.rivalDef.id)) {
      this.rivalSprite.setFrame(Math.floor(time / 220) % 4);
    } else if (isAnkhara(this.rivalDef.id)) {
      this.rivalSprite.setFrame(0);
    } else if (isKeisha(this.rivalDef.id)) {
      this.rivalSprite.setFrame(Math.sin(time * 0.0038 + 1.2) > 0.2 ? 11 : 0);
    } else {
      const rivalInhale = Math.sin(time * 0.0038 + 1.2) > 0.2;
      this.rivalSprite.setFrame(rivalInhale ? 12 : 0);
    }

    for (let i = 0; i < this.allySprites.length; i++) {
      const def = this.allyDefs[i];
      if (def && isWinterTwin(def.id)) {
        this.allySprites[i].setFrame(Math.floor((time + i * 190) / 220) % 4);
      } else if (def && isAnkhara(def.id)) {
        this.allySprites[i].setFrame(0);
      } else if (def && isKeisha(def.id)) {
        this.allySprites[i].setFrame(Math.floor((time + i * 190) / 380) % 2 === 0 ? 0 : 11);
      } else {
        const f = Math.floor((time + i * 190) / 380) % 2 === 0 ? 0 : 2;
        this.allySprites[i].setFrame(f);
      }
    }

    const inp = inputManager.poll();
    if (inp.confirmJustPressed || inp.backJustPressed) {
      audio.playSfx(this, 'menu_confirm', 0.7);
      this.scene.start('MenuScene');
    }
  }
}
