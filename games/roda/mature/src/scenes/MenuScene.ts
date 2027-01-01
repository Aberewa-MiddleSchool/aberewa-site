import Phaser from 'phaser';
import { audio } from '../audio';
import {
  AMBER_CARTWHEEL_ANCHOR_X,
  AMBER_CARTWHEEL_CELL_H,
  AMBER_CARTWHEEL_CELL_W,
  AMBER_CARTWHEEL_FLOOR_Y,
  AMBER_CARTWHEEL_STAND_H,
  AMBER_CARTWHEEL_TIMELINE,
  AMBER_CARTWHEEL_TOTAL_MS,
  ANKHARA_CELL_SIZE,
  ANKHARA_FIGHTER_ID,
  ANKHARA_ORIGIN_X,
  ANKHARA_ORIGIN_Y,
  ANKHARA_SCALE_FACTOR,
  FIGHTERS,
  getSignatureKickConfig,
  getSignatureKickStep,
  HOLLY_CELL_SIZE,
  HOLLY_FIGHTER_ID,
  HOLLY_ORIGIN_X,
  HOLLY_ORIGIN_Y,
  HOLLY_SCALE_FACTOR,
  isAmber,
  isAnkhara,
  isKeisha,
  isRuby,
  isWinterTwin,
  IVORY_FIGHTER_ID,
  KEISHA_ORIGIN_X,
  KEISHA_ORIGIN_Y,
  KEISHA_SCALE_FACTOR,
  PHANTOM_STORY_INTRO,
  RUBY_KICK_TIMELINE,
  RUBY_KICK_TOTAL_MS,
  SIGNATURE_KICK_LIST,
  TOTAL_FIGHTS,
} from '../data';
import { applyHiDpiCamera, getLogicalSize, getLogicalSizeFromResize } from '../display';
import { inputManager } from '../input';
import { Difficulty, FighterDef, RunProgress, SeriesMode } from '../types';

type FocusSection = 'roster' | 'difficulty' | 'series' | 'start' | 'snowmen';

const SERIES_OPTIONS: Array<{ mode: SeriesMode; label: string }> = [
  { mode: 'auto', label: 'AUTO 3-5-7-9' },
  { mode: 'bo3', label: 'BEST OF 3' },
  { mode: 'bo5', label: 'BEST OF 5' },
  { mode: 'bo7', label: 'BEST OF 7' },
  { mode: 'bo9', label: 'BEST OF 9' },
];

export class MenuScene extends Phaser.Scene {
  private selectedFighterIdx = 0; // 0..9
  private difficulty: Difficulty = 'normal';
  private seriesIdx = 0; // 0..4
  private focusSection: FocusSection = 'roster';
  private starting = false;

  // Display objects
  private bgImg!: Phaser.GameObjects.Image;
  private bgDarken!: Phaser.GameObjects.Rectangle;
  private mistParticles: Array<{ g: Phaser.GameObjects.Arc; vx: number; baseAlpha: number }> = [];
  private skullIcon!: Phaser.GameObjects.Image;
  private skullGlow!: Phaser.GameObjects.Arc;
  private titleText!: Phaser.GameObjects.Text;
  private storyBox!: Phaser.GameObjects.Rectangle;
  private storyText!: Phaser.GameObjects.Text;

  private previewPanel!: Phaser.GameObjects.Rectangle;
  private previewSpotlight!: Phaser.GameObjects.Image;
  private previewFloorShadow!: Phaser.GameObjects.Ellipse;
  private previewSprite!: Phaser.GameObjects.Sprite;
  private previewSpriteBaseY = 0;
  private previewSpriteBaseScale = 1;
  private previewName!: Phaser.GameObjects.Text;
  private previewTitle!: Phaser.GameObjects.Text;
  private previewBio!: Phaser.GameObjects.Text;
  private previewKickTimer = 0.35;

  private rosterSlots: Array<{
    bg: Phaser.GameObjects.Rectangle;
    spotlight: Phaser.GameObjects.Image;
    shadow: Phaser.GameObjects.Ellipse;
    sprite: Phaser.GameObjects.Sprite;
    nameBar: Phaser.GameObjects.Rectangle;
    label: Phaser.GameObjects.Text;
    baseY: number;
    baseScale: number;
    kickTimer: number;
    idx: number;
  }> = [];

  private diffPanel!: Phaser.GameObjects.Rectangle;
  private diffLabel!: Phaser.GameObjects.Text;
  private diffEasyBtn!: Phaser.GameObjects.Rectangle;
  private diffEasyTxt!: Phaser.GameObjects.Text;
  private diffNormalBtn!: Phaser.GameObjects.Rectangle;
  private diffNormalTxt!: Phaser.GameObjects.Text;

  private seriesPanel!: Phaser.GameObjects.Rectangle;
  private seriesLabel!: Phaser.GameObjects.Text;
  private seriesValueTxt!: Phaser.GameObjects.Text;

  private startBtn!: Phaser.GameObjects.Rectangle;
  private startTxt!: Phaser.GameObjects.Text;
  private snowmenBtn!: Phaser.GameObjects.Rectangle;
  private snowmenTxt!: Phaser.GameObjects.Text;
  private controlsBar!: Phaser.GameObjects.Rectangle;
  private controlsTxt!: Phaser.GameObjects.Text;
  private gamepadBadge!: Phaser.GameObjects.Text;

  private onResizeBound?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MenuScene' });
  }

  public init(): void {
    this.starting = false;
    this.previewKickTimer = 0.35;
    this.rosterSlots = [];
    this.mistParticles = [];
  }

  public preload(): void {
    if (!this.textures.exists('fighter_06_kick')) {
      this.load.spritesheet('fighter_06_kick', 'assets/sprites/fighter_06_kick.webp', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
    for (const sig of SIGNATURE_KICK_LIST) {
      if (!this.textures.exists(sig.textureKey)) {
        this.load.spritesheet(sig.textureKey, sig.assetPath, {
          frameWidth: sig.cellWidth,
          frameHeight: sig.cellHeight,
        });
      }
    }
    if (!this.textures.exists('fighter_08_cartwheel')) {
      this.load.spritesheet('fighter_08_cartwheel', 'assets/sprites/fighter_08_cartwheel.webp', {
        frameWidth: AMBER_CARTWHEEL_CELL_W,
        frameHeight: AMBER_CARTWHEEL_CELL_H,
      });
    }
    if (!this.textures.exists('ankhara_kick')) {
      this.load.spritesheet('ankhara_kick', 'assets/sprites/ankhara/ankhara_kick.webp', {
        frameWidth: ANKHARA_CELL_SIZE,
        frameHeight: ANKHARA_CELL_SIZE,
      });
    }
    for (const key of ['holly_spin_a', 'holly_spin_b']) {
      if (!this.textures.exists(key)) {
        this.load.spritesheet(key, `assets/sprites/holly/${key}.webp`, {
          frameWidth: HOLLY_CELL_SIZE,
          frameHeight: HOLLY_CELL_SIZE,
        });
      }
    }
    for (const key of ['ivory_spin_a', 'ivory_spin_b']) {
      if (!this.textures.exists(key)) {
        this.load.spritesheet(key, `assets/sprites/ivory/${key}.webp`, {
          frameWidth: HOLLY_CELL_SIZE,
          frameHeight: HOLLY_CELL_SIZE,
        });
      }
    }
  }

  private getOriginFor(fighterId: number): [number, number] {
    if (isWinterTwin(fighterId)) return [HOLLY_ORIGIN_X, HOLLY_ORIGIN_Y];
    if (isAnkhara(fighterId)) return [ANKHARA_ORIGIN_X, ANKHARA_ORIGIN_Y];
    if (isKeisha(fighterId)) return [KEISHA_ORIGIN_X, KEISHA_ORIGIN_Y];
    return [0.5, 0.96875];
  }

  private getScaleFactorFor(fighterId: number): number {
    if (isWinterTwin(fighterId)) return HOLLY_SCALE_FACTOR;
    if (isAnkhara(fighterId)) return ANKHARA_SCALE_FACTOR;
    if (isKeisha(fighterId)) return KEISHA_SCALE_FACTOR;
    return 1;
  }

  private ensureSpotlightTexture(): void {
    if (this.textures.exists('menu_card_spotlight')) return;
    const size = 256;
    const tex = this.textures.createCanvas('menu_card_spotlight', size, size);
    if (!tex) return;
    const ctx = tex.getContext();
    ctx.clearRect(0, 0, size, size);

    const grad = ctx.createRadialGradient(size * 0.5, size * 0.46, size * 0.04, size * 0.5, size * 0.48, size * 0.49);
    grad.addColorStop(0.0, 'rgba(248, 250, 255, 0.58)');
    grad.addColorStop(0.38, 'rgba(210, 222, 248, 0.36)');
    grad.addColorStop(0.72, 'rgba(130, 122, 190, 0.14)');
    grad.addColorStop(1.0, 'rgba(30, 24, 58, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const topGrad = ctx.createLinearGradient(0, 0, 0, size * 0.45);
    topGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.12)');
    topGrad.addColorStop(1.0, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = topGrad;
    ctx.fillRect(0, 0, size, size * 0.45);

    tex.refresh();
  }

  public create(): void {
    inputManager.resetEdges();
    this.ensureSpotlightTexture();
    const initFighter = FIGHTERS[this.selectedFighterIdx];
    audio.setBgmTrack(this, initFighter && isWinterTwin(initFighter.id) ? 'bgm_frosted' : 'bgm');
    inputManager.onFirstGesture(() => audio.unlockAndStartBgm(this));

    if (window.game) {
      window.game.state.screen = 'title';
      window.game.state.player = null;
      window.game.state.enemy = null;
    }

    this.bgImg = this.add.image(0, 0, 'stage_12').setOrigin(0.5);
    this.bgDarken = this.add.rectangle(0, 0, 100, 100, 0x07040e, 0.72);

    applyHiDpiCamera(this);
    const { width: initW, height: initH } = getLogicalSize(this);

    for (let i = 0; i < 18; i++) {
      const mote = this.add.circle(
        Phaser.Math.Between(0, initW),
        Phaser.Math.Between(0, initH),
        Phaser.Math.Between(2, 5),
        i % 2 === 0 ? 0x34d399 : 0xa855f7,
        0.25
      );
      this.mistParticles.push({
        g: mote,
        vx: Phaser.Math.FloatBetween(-18, 18),
        baseAlpha: Phaser.Math.FloatBetween(0.15, 0.38),
      });
    }

    // Header: Skull + Masthead Title
    this.skullGlow = this.add.circle(0, 0, 28, 0x22c55e, 0.35);
    this.skullIcon = this.add.image(0, 0, 'hud_skull').setOrigin(0.5);
    this.titleText = this.add
      .text(0, 0, 'DARK RODA', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '56px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 9,
      })
      .setOrigin(0.5);

    this.storyBox = this.add
      .rectangle(0, 0, 800, 56, 0xfef3c7, 0.96)
      .setStrokeStyle(3, 0x090611, 1);
    this.storyText = this.add
      .text(0, 0, PHANTOM_STORY_INTRO, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11.5px',
        color: '#0f172a',
        align: 'center',
        wordWrap: { width: 760 },
      })
      .setOrigin(0.5);

    // Left: Fighter Preview
    this.previewPanel = this.add
      .rectangle(0, 0, 280, 320, 0x241d42, 0.96)
      .setStrokeStyle(3.5, 0x090611, 1);
    this.previewSpotlight = this.add.image(0, 0, 'menu_card_spotlight').setOrigin(0.5).setAlpha(0.95);
    this.previewFloorShadow = this.add.ellipse(0, 0, 128, 20, 0x090611, 0.48);
    this.previewSprite = this.add.sprite(0, 0, FIGHTERS[this.selectedFighterIdx].key, 0).setOrigin(0.5, 1);
    this.previewName = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '26px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 6,
      })
      .setOrigin(0.5);
    this.previewTitle = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12px',
        color: '#fef3c7',
      })
      .setOrigin(0.5);
    this.previewBio = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '10.5px',
        color: '#e2e8f0',
        align: 'center',
        wordWrap: { width: 250 },
      })
      .setOrigin(0.5);

    // Right: 10-Fighter Balanced 5 x 2 Roster Grid
    for (let i = 0; i < FIGHTERS.length; i++) {
      const f = FIGHTERS[i];
      const bg = this.add
        .rectangle(0, 0, 110, 82, 0x282048, 0.96)
        .setStrokeStyle(2.5, 0x5b4d8a);
      const spotlight = this.add.image(0, 0, 'menu_card_spotlight').setOrigin(0.5).setAlpha(0.82);
      const shadow = this.add.ellipse(0, 0, 68, 12, 0x090611, 0.42);
      const [ox, oy] = this.getOriginFor(f.id);
      const spr = this.add.sprite(0, 0, f.key, 0).setOrigin(ox, oy);
      const nameBar = this.add.rectangle(0, 0, 110, 20, 0x0d091c, 0.88);
      const lbl = this.add
        .text(0, 0, f.name.split(' ')[0], {
          fontFamily: 'Bangers, Georgia, serif',
          fontSize: '15px',
          color: '#f8fafc',
          stroke: '#090611',
          strokeThickness: 3,
        })
        .setOrigin(0.5);


      const initialKickTimer = (i * 0.38) % 1.85;
      this.rosterSlots.push({
        bg,
        spotlight,
        shadow,
        sprite: spr,
        nameBar,
        label: lbl,
        baseY: 0,
        baseScale: 1,
        kickTimer: initialKickTimer,
        idx: i,
      });
    }

    // Difficulty Selector
    this.diffPanel = this.add
      .rectangle(0, 0, 220, 56, 0x161028, 0.94)
      .setStrokeStyle(3, 0x090611);
    this.diffLabel = this.add
      .text(0, 0, 'DIFFICULTY', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '10.5px',
        color: '#fef3c7',
      })
      .setOrigin(0.5);
    this.diffEasyBtn = this.add
      .rectangle(0, 0, 86, 28, 0x1e293b)
      .setStrokeStyle(2, 0x090611);
    this.diffEasyTxt = this.add
      .text(0, 0, 'EASY', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12px',
        color: '#ffffff',
      })
      .setOrigin(0.5);
    this.diffNormalBtn = this.add
      .rectangle(0, 0, 92, 28, 0x1e293b)
      .setStrokeStyle(2, 0x090611);
    this.diffNormalTxt = this.add
      .text(0, 0, 'NORMAL', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12px',
        color: '#ffffff',
      })
      .setOrigin(0.5);


    // Series Mode Selector
    this.seriesPanel = this.add
      .rectangle(0, 0, 220, 56, 0x161028, 0.94)
      .setStrokeStyle(3, 0x090611);
    this.seriesLabel = this.add
      .text(0, 0, `${TOTAL_FIGHTS} FIGHTS SERIES`, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '10.5px',
        color: '#fef3c7',
      })
      .setOrigin(0.5);
    this.seriesValueTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '18px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 3,
      })
      .setOrigin(0.5);

    // Primary Start CTA (27-Fight Arcade Journey)
    this.startBtn = this.add
      .rectangle(0, 0, 260, 56, 0xfacc15)
      .setStrokeStyle(3.5, 0x090611);
    this.startTxt = this.add
      .text(0, 0, `ENTER CASTLE (${TOTAL_FIGHTS})`, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '21px',
        color: '#090611',
      })
      .setOrigin(0.5);


    // Optional Endless Snowmen Mode CTA
    this.snowmenBtn = this.add
      .rectangle(0, 0, 240, 56, 0x0284c7)
      .setStrokeStyle(3.5, 0x090611);
    this.snowmenTxt = this.add
      .text(0, 0, 'ENDLESS SNOWMEN', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '19px',
        color: '#e0f2fe',
        stroke: '#090611',
        strokeThickness: 4,
      })
      .setOrigin(0.5);


    // Bottom Controls Bar
    this.controlsBar = this.add.rectangle(0, 0, 1000, 30, 0x090611, 0.92);
    this.controlsTxt = this.add
      .text(
        0,
        0,
        'D-PAD / LEFT STICK   SELECT     DOWN   MATCH OPTIONS     A / START   CONFIRM',
        {
          fontFamily: 'ChakraPetch, sans-serif',
          fontSize: '10.5px',
          color: '#fef3c7',
          align: 'center',
        }
      )
      .setOrigin(0.5);

    this.gamepadBadge = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11px',
        color: '#4ade80',
      })
      .setOrigin(1, 0.5);

    this.layout(initW, initH);
    this.refreshVisuals();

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

  private layout(w: number, h: number): void {
    const compact = h < 500 || w < 860;
    const scaleBg = Math.max(w / 2048, h / 1024);
    this.bgImg.setPosition(w / 2, h / 2).setScale(scaleBg);
    this.bgDarken.setPosition(w / 2, h / 2).setSize(w, h);

    // Header
    const headerY = compact ? 22 : 34;
    const titleSize = compact ? 28 : Math.min(50, Math.round(w * 0.04));
    this.titleText.setFontSize(titleSize).setPosition(Math.round(w / 2 + 20), headerY);
    const skullScale = compact ? 0.15 : 0.22;
    const skullX = Math.round(w / 2 - this.titleText.width / 2 - (compact ? 14 : 22));
    this.skullIcon.setPosition(skullX, headerY).setScale(skullScale);
    this.skullGlow.setPosition(skullX, headerY).setRadius(compact ? 15 : 24);

    // Story Ribbon
    const storyY = compact ? 52 : 78;
    const storyW = Math.min(w - 28, 1080);
    const storyH = compact ? 30 : 38;
    this.storyBox.setPosition(Math.round(w / 2), storyY).setSize(storyW, storyH);
    this.storyText
      .setPosition(Math.round(w / 2), storyY)
      .setFontSize(compact ? 9 : 11)
      .setWordWrapWidth(storyW - 22);

    const topBand = storyY + storyH / 2 + (compact ? 6 : 10);
    const bottomReserve = compact ? 78 : 100;
    const availH = Math.max(180, h - topBand - bottomReserve);
    const contentW = Math.min(w - 24, 1180);
    const leftEdge = (w - contentW) / 2;

    // Left preview panel (~28% width)
    const prevW = Math.max(180, Math.min(315, contentW * 0.28));
    const prevX = Math.round(leftEdge + prevW / 2);
    const prevY = Math.round(topBand + availH / 2);
    this.previewPanel.setPosition(prevX, prevY).setSize(prevW, availH);

    const prevStageCenterY = Math.round(prevY - availH * 0.12);
    this.previewSpotlight
      .setPosition(prevX, prevStageCenterY)
      .setDisplaySize(prevW * 0.96, availH * 0.72);

    const sprScale = Math.min((availH * 0.82) / 256, (prevW * 0.96) / 256);
    const selFighter = FIGHTERS[this.selectedFighterIdx];
    const selId = selFighter ? selFighter.id : 1;
    const previewScale = sprScale * this.getScaleFactorFor(selId);
    const [pox, poy] = this.getOriginFor(selId);
    this.previewSpriteBaseScale = previewScale;
    this.previewSpriteBaseY = Math.round(prevY + availH * 0.205);
    this.previewFloorShadow
      .setPosition(prevX, this.previewSpriteBaseY - 2)
      .setSize(Math.round(prevW * 0.44), compact ? 12 : 18);
    this.previewSprite
      .setOrigin(pox, poy)
      .setPosition(prevX, this.previewSpriteBaseY)
      .setScale(previewScale);
    this.previewName.setPosition(prevX, Math.round(prevY + availH * 0.265)).setFontSize(compact ? 18 : 25);
    this.previewTitle.setPosition(prevX, Math.round(prevY + availH * 0.34)).setFontSize(compact ? 9.5 : 12);
    this.previewBio
      .setPosition(prevX, Math.round(prevY + availH * 0.43))
      .setFontSize(compact ? 8.5 : 10.5)
      .setWordWrapWidth(prevW - 20)
      .setVisible(!compact);

    // Right roster grid (10 fighters: balanced 5 x 2 centered grid)
    const gridGap = compact ? 6 : 9;
    const gridLeft = leftEdge + prevW + (compact ? 10 : 16);
    const gridW = contentW - prevW - (compact ? 10 : 16);
    const cols = 5;
    const rows = Math.ceil(this.rosterSlots.length / cols);
    const cellW = (gridW - gridGap * (cols - 1)) / cols;
    const cellH = (availH - gridGap * (rows - 1)) / rows;
    const nameBarH = compact ? 16 : 21;
    const slotSprScale = Math.min(((cellH - nameBarH) * 1.03) / 256, (cellW * 0.9) / 256);

    for (let i = 0; i < this.rosterSlots.length; i++) {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const itemsInRow = Math.min(cols, this.rosterSlots.length - row * cols);
      const rowW = itemsInRow * cellW + (itemsInRow - 1) * gridGap;
      const rowOffsetX = (gridW - rowW) / 2;
      const cx = Math.round(gridLeft + rowOffsetX + col * (cellW + gridGap) + cellW / 2);
      const cy = Math.round(topBand + row * (cellH + gridGap) + cellH / 2);
      const slot = this.rosterSlots[i];
      const fId = FIGHTERS[i].id;

      slot.bg.setPosition(cx, cy).setSize(cellW, cellH);
      slot.spotlight
        .setPosition(cx, Math.round(cy - nameBarH * 0.42))
        .setDisplaySize(cellW * 0.96, (cellH - nameBarH) * 1.05);

      const feetY = Math.round(cy + cellH / 2 - nameBarH - 1);
      slot.baseY = feetY;
      const slotScale = slotSprScale * this.getScaleFactorFor(fId);
      const [ox, oy] = this.getOriginFor(fId);
      slot.baseScale = slotScale;
      slot.shadow
        .setPosition(cx, feetY - 1)
        .setSize(Math.round(Math.min(cellW * 0.42, 74)), compact ? 8 : 11);

      slot.sprite
        .setOrigin(ox, oy)
        .setPosition(cx, feetY)
        .setScale(slotScale);

      const barY = Math.round(cy + cellH / 2 - nameBarH / 2 - 1);
      slot.nameBar.setPosition(cx, barY).setSize(Math.max(10, cellW - 4), nameBarH);
      slot.label.setPosition(cx, barY).setFontSize(compact ? 11.5 : 14.5);
    }

    // Bottom action row: Difficulty | Series | ENTER CASTLE (27) | ENDLESS SNOWMEN
    const actionY = h - (compact ? 46 : 62);
    const panelH = compact ? 40 : 50;
    const totalRowW = contentW;
    const rowGap = totalRowW * 0.012;
    const diffW = totalRowW * 0.21;
    const seriesW = totalRowW * 0.21;
    const startW = totalRowW * 0.30;
    const snowW = totalRowW - diffW - seriesW - startW - rowGap * 3;

    const diffX = leftEdge + diffW / 2;
    this.diffPanel.setPosition(diffX, actionY).setSize(diffW, panelH);
    this.diffLabel.setPosition(diffX, actionY - panelH * 0.28).setFontSize(compact ? 7.5 : 9);
    const subBtnW = Math.max(40, diffW * 0.44);
    const subBtnH = compact ? 18 : 23;
    this.diffEasyBtn.setPosition(diffX - subBtnW * 0.54, actionY + panelH * 0.14).setSize(subBtnW, subBtnH);
    this.diffEasyTxt.setPosition(diffX - subBtnW * 0.54, actionY + panelH * 0.14).setFontSize(compact ? 8.5 : 10.5);
    this.diffNormalBtn.setPosition(diffX + subBtnW * 0.54, actionY + panelH * 0.14).setSize(subBtnW, subBtnH);
    this.diffNormalTxt.setPosition(diffX + subBtnW * 0.54, actionY + panelH * 0.14).setFontSize(compact ? 8.5 : 10.5);

    const seriesX = leftEdge + diffW + rowGap + seriesW / 2;
    this.seriesPanel.setPosition(seriesX, actionY).setSize(seriesW, panelH);
    this.seriesLabel.setPosition(seriesX, actionY - panelH * 0.26).setFontSize(compact ? 7.5 : 9);
    this.seriesValueTxt.setPosition(seriesX, actionY + panelH * 0.15).setFontSize(compact ? 10.5 : 14);

    const startX = leftEdge + diffW + rowGap + seriesW + rowGap + startW / 2;
    this.startBtn.setPosition(startX, actionY).setSize(startW, panelH);
    this.startTxt.setPosition(startX, actionY).setFontSize(compact ? 13 : 19);

    const snowX = leftEdge + diffW + rowGap + seriesW + rowGap + startW + rowGap + snowW / 2;
    this.snowmenBtn.setPosition(snowX, actionY).setSize(snowW, panelH);
    this.snowmenTxt.setPosition(snowX, actionY).setFontSize(compact ? 12 : 17);

    // Controls strip at very bottom
    const barH = compact ? 22 : 26;
    this.controlsBar.setPosition(w / 2, h - barH / 2).setSize(w, barH);
    this.controlsTxt
      .setPosition(w / 2, h - barH / 2)
      .setFontSize(compact ? 8.5 : 10.5)
      .setText(
        'D-PAD / LEFT STICK   SELECT     DOWN   MATCH OPTIONS     A / START   CONFIRM'
      );
    this.gamepadBadge.setPosition(w - 14, headerY);
  }

  private refreshVisuals(): void {
    const f = FIGHTERS[this.selectedFighterIdx];
    const { width: viewW, height: viewH } = getLogicalSize(this);
    const compact = viewH < 500 || viewW < 860;
    const storyY = compact ? 52 : 78;
    const storyH = compact ? 30 : 38;
    const topBand = storyY + storyH / 2 + (compact ? 6 : 10);
    const bottomReserve = compact ? 78 : 100;
    const availH = Math.max(180, viewH - topBand - bottomReserve);
    const contentW = Math.min(viewW - 24, 1180);
    const prevW = Math.max(180, Math.min(315, contentW * 0.28));
    const sprScale = Math.min((availH * 0.82) / 256, (prevW * 0.96) / 256);

    const previewScale = sprScale * this.getScaleFactorFor(f.id);
    const [pox, poy] = this.getOriginFor(f.id);
    this.previewSpriteBaseScale = previewScale;
    this.previewSprite
      .setTexture(f.key, 0)
      .setOrigin(pox, poy)
      .setScale(previewScale);
    this.previewName.setText(f.name).setColor(f.accentHex);
    this.previewTitle.setText(f.title);
    this.previewBio.setText(f.bio);
    this.previewPanel.setStrokeStyle(3.5, f.accentColor, 1);

    for (const slot of this.rosterSlots) {
      const isSelected = slot.idx === this.selectedFighterIdx;
      const fighter = FIGHTERS[slot.idx];
      if (isSelected) {
        slot.bg.setFillStyle(0x3a2c6b, 0.98);
        slot.bg.setStrokeStyle(
          this.focusSection === 'roster' ? 4 : 3,
          this.focusSection === 'roster' ? 0xfde047 : fighter.accentColor
        );
        slot.spotlight.setAlpha(1.0);
        slot.nameBar.setFillStyle(0x160f2e, 0.94);
        slot.label.setColor('#fde047');
      } else {
        slot.bg.setFillStyle(0x282048, 0.95);
        slot.bg.setStrokeStyle(2, 0x5b4d8a);
        slot.spotlight.setAlpha(0.82);
        slot.nameBar.setFillStyle(0x0d091c, 0.88);
        slot.label.setColor('#f8fafc');
      }
    }

    this.diffPanel.setStrokeStyle(
      this.focusSection === 'difficulty' ? 3.5 : 2.5,
      this.focusSection === 'difficulty' ? 0xfde047 : 0x090611
    );
    this.diffEasyBtn.setFillStyle(this.difficulty === 'easy' ? 0x16a34a : 0x1e293b);
    this.diffEasyBtn.setStrokeStyle(2, this.difficulty === 'easy' ? 0xfde047 : 0x090611);
    this.diffNormalBtn.setFillStyle(this.difficulty === 'normal' ? 0xdc2626 : 0x1e293b);
    this.diffNormalBtn.setStrokeStyle(2, this.difficulty === 'normal' ? 0xfde047 : 0x090611);

    this.seriesPanel.setStrokeStyle(
      this.focusSection === 'series' ? 3.5 : 2.5,
      this.focusSection === 'series' ? 0xfde047 : 0x090611
    );
    this.seriesLabel.setText(`${TOTAL_FIGHTS} FIGHTS SERIES`);
    this.seriesValueTxt.setText(`< ${SERIES_OPTIONS[this.seriesIdx].label} >`);

    this.startTxt.setText(`ENTER CASTLE (${TOTAL_FIGHTS})`);
    this.startBtn.setFillStyle(this.focusSection === 'start' ? 0xfef08a : 0xfacc15);
    this.startBtn.setStrokeStyle(this.focusSection === 'start' ? 4 : 3, 0x090611);

    this.snowmenBtn.setFillStyle(this.focusSection === 'snowmen' ? 0x0ea5e9 : 0x0284c7);
    this.snowmenBtn.setStrokeStyle(
      this.focusSection === 'snowmen' ? 4 : 3,
      this.focusSection === 'snowmen' ? 0xfde047 : 0x090611
    );
  }

  private getPreviewKickTiming(fighterId: number, isSlot: boolean): { guardSec: number; kickSec: number } {
    if (isRuby(fighterId)) {
      return { guardSec: isSlot ? 0.75 : 0.65, kickSec: RUBY_KICK_TOTAL_MS / 1000 };
    }
    const sigKick = getSignatureKickConfig(fighterId);
    if (sigKick) {
      return { guardSec: isSlot ? 0.72 : 0.62, kickSec: sigKick.totalMs / 1000 };
    }
    if (isAmber(fighterId)) {
      return { guardSec: isSlot ? 0.65 : 0.55, kickSec: AMBER_CARTWHEEL_TOTAL_MS / 1000 };
    }
    return { guardSec: isSlot ? 0.85 : 0.7, kickSec: isSlot ? 1.0 : 0.95 };
  }

  private getRubyTimelineStep(elapsedMs: number) {
    let acc = 0;
    for (let i = 0; i < RUBY_KICK_TIMELINE.length; i++) {
      acc += RUBY_KICK_TIMELINE[i].durationMs;
      if (elapsedMs < acc) return RUBY_KICK_TIMELINE[i];
    }
    return RUBY_KICK_TIMELINE[RUBY_KICK_TIMELINE.length - 1];
  }

  private getAmberTimelineStep(elapsedMs: number) {
    let acc = 0;
    for (let i = 0; i < AMBER_CARTWHEEL_TIMELINE.length; i++) {
      acc += AMBER_CARTWHEEL_TIMELINE[i].durationMs;
      if (elapsedMs < acc) return AMBER_CARTWHEEL_TIMELINE[i];
    }
    return AMBER_CARTWHEEL_TIMELINE[AMBER_CARTWHEEL_TIMELINE.length - 1];
  }

  private animateFighterKick(
    sprite: Phaser.GameObjects.Sprite,
    fighter: FighterDef,
    cycleTimer: number,
    baseY: number,
    baseScale: number,
    liftPx: number,
    realTimeMs: number,
    guardSec: number,
    kickSec: number
  ): void {
    const setTexFrame = (key: string, frame: number) => {
      if (sprite.texture.key !== key) {
        sprite.setTexture(key, frame);
      } else if (sprite.frame.name !== String(frame)) {
        sprite.setFrame(frame);
      }
    };

    const sigKick = getSignatureKickConfig(fighter.id);

    if (cycleTimer < guardSec) {
      sprite.y = baseY;
      if (
        sprite.texture.key === 'fighter_08_cartwheel' ||
        (sigKick && sprite.texture.key === sigKick.textureKey)
      ) {
        const [ox, oy] = this.getOriginFor(fighter.id);
        sprite.setOrigin(ox, oy).setScale(baseScale);
      }
      if (isWinterTwin(fighter.id)) {
        const guardFrame = Math.floor(realTimeMs / 180) % 4;
        setTexFrame(fighter.key, guardFrame);
      } else if (isAnkhara(fighter.id)) {
        setTexFrame(fighter.key, 0);
      } else if (isKeisha(fighter.id)) {
        const gingaFrame = Math.sin(realTimeMs * 0.0045) > 0.2 ? 11 : 0;
        setTexFrame(fighter.key, gingaFrame);
      } else {
        const inhale = Math.sin(realTimeMs * 0.0045 + fighter.id) > 0.15;
        const blinking = ((realTimeMs + fighter.id * 370) % 2900) < 130;
        const idleFrame = inhale ? (blinking ? 13 : 12) : blinking ? 11 : 0;
        setTexFrame(fighter.key, idleFrame);
      }
      return;
    }

    const kickElapsedMs = Math.max(0, (cycleTimer - guardSec) * 1000);
    const prog = Phaser.Math.Clamp((cycleTimer - guardSec) / kickSec, 0, 0.999);

    if (isWinterTwin(fighter.id)) {
      const prefix = fighter.id === IVORY_FIGHTER_ID ? 'ivory' : 'holly';
      const spinA = `${prefix}_spin_a`;
      const spinB = `${prefix}_spin_b`;
      if (this.textures.exists(spinA) && this.textures.exists(spinB)) {
        const seq: Array<[string, number]> = [
          [spinA, 0],
          [spinA, 1],
          [spinA, 2],
          [spinA, 3],
          [spinB, 1],
          [spinB, 2],
          [spinB, 3],
          [spinB, 0],
        ];
        const idx = Math.floor(prog * seq.length) % seq.length;
        const [texKey, frame] = seq[idx];
        setTexFrame(texKey, frame);
        sprite.y = Math.round(baseY - Math.sin(prog * Math.PI) * liftPx);
      } else {
        setTexFrame(fighter.key, Math.floor(realTimeMs / 160) % 4);
        sprite.y = baseY;
      }
    } else if (isAnkhara(fighter.id)) {
      if (this.textures.exists('ankhara_kick')) {
        const spinFrame = Math.floor(prog * 8) % 4;
        setTexFrame('ankhara_kick', spinFrame);
        sprite.y = baseY;
      } else {
        setTexFrame(fighter.key, 0);
        sprite.y = baseY;
      }
    } else if (isRuby(fighter.id) && this.textures.exists('fighter_06_kick')) {
      const step = this.getRubyTimelineStep(kickElapsedMs);
      setTexFrame('fighter_06_kick', step.frame);
      sprite.y = Math.round(baseY - step.airLift * liftPx);
    } else if (sigKick && this.textures.exists(sigKick.textureKey)) {
      const { step } = getSignatureKickStep(sigKick, kickElapsedMs);
      setTexFrame(sigKick.textureKey, step.frame);
      sprite.setOrigin(sigKick.originX, sigKick.originY).setScale(baseScale);
      sprite.y = Math.round(baseY - step.airLift * liftPx);
    } else if (isAmber(fighter.id) && this.textures.exists('fighter_08_cartwheel')) {
      const step = this.getAmberTimelineStep(kickElapsedMs);
      const cartwheelScale = (212 * baseScale) / AMBER_CARTWHEEL_STAND_H;
      const originX = (AMBER_CARTWHEEL_ANCHOR_X + step.offsetPx) / AMBER_CARTWHEEL_CELL_W;
      const originY = AMBER_CARTWHEEL_FLOOR_Y / AMBER_CARTWHEEL_CELL_H;
      setTexFrame('fighter_08_cartwheel', step.frame);
      sprite.setOrigin(originX, originY).setScale(cartwheelScale);
      sprite.y = baseY;
    } else {
      const stdKickFrames = [1, 2, 3, 4, 5, 5, 6, 6, 7, 8];
      const frame = stdKickFrames[Math.min(stdKickFrames.length - 1, Math.floor(prog * stdKickFrames.length))];
      setTexFrame(fighter.key, frame);
      sprite.y = baseY;
    }
  }

  private launchArcade(): void {
    if (this.starting) return;
    this.starting = true;
    audio.playSfx(this, 'menu_confirm', 0.8);

    const playerId = FIGHTERS[this.selectedFighterIdx].id;
    const run: RunProgress = {
      playerFighterId: playerId,
      gameMode: 'arcade',
      difficulty: this.difficulty,
      seriesMode: SERIES_OPTIONS[this.seriesIdx].mode,
      fightIndex: 0,
      wins: 0,
      losses: 0,
      totalKicksLanded: 0,
      totalBlocks: 0,
      finalChallengerId: playerId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID,
    };

    this.scene.start('FightScene', { run });
  }

  private launchEndlessSnowmen(): void {
    if (this.starting) return;
    this.starting = true;
    audio.playSfx(this, 'menu_confirm', 0.85);

    const selId = FIGHTERS[this.selectedFighterIdx]?.id ?? HOLLY_FIGHTER_ID;
    const playerId = isWinterTwin(selId) || selId === ANKHARA_FIGHTER_ID || isKeisha(selId) ? selId : HOLLY_FIGHTER_ID;
    const run: RunProgress = {
      playerFighterId: playerId,
      gameMode: 'endless_snowmen',
      difficulty: this.difficulty,
      seriesMode: 'auto',
      fightIndex: 0,
      wins: 0,
      losses: 0,
      totalKicksLanded: 0,
      totalBlocks: 0,
    };

    this.scene.start('FightScene', { run });
  }

  public update(_time: number, delta: number): void {
    const dt = delta / 1000;

    const pulse = 0.25 + 0.2 * Math.sin(_time * 0.005);
    this.skullGlow.setAlpha(pulse);

    const { width: viewW, height: viewH } = getLogicalSize(this);
    for (const m of this.mistParticles) {
      m.g.x += m.vx * dt;
      m.g.y -= 10 * dt;
      m.g.setAlpha(m.baseAlpha + 0.1 * Math.sin(_time * 0.003 + m.g.x));
      if (m.g.y < -10) m.g.y = viewH + 10;
      if (m.g.x < -10) m.g.x = viewW + 10;
      if (m.g.x > viewW + 10) m.g.x = -10;
    }

    const sel = FIGHTERS[this.selectedFighterIdx];
    if (sel) {
      const { guardSec: previewGuardSec, kickSec: previewKickSec } = this.getPreviewKickTiming(sel.id, false);
      const previewCycle = previewGuardSec + previewKickSec;
      this.previewKickTimer = (this.previewKickTimer + dt) % previewCycle;
      this.animateFighterKick(
        this.previewSprite,
        sel,
        this.previewKickTimer,
        this.previewSpriteBaseY,
        this.previewSpriteBaseScale,
        12,
        _time,
        previewGuardSec,
        previewKickSec
      );
    }

    for (const slot of this.rosterSlots) {
      const f = FIGHTERS[slot.idx];
      if (!f) continue;
      const { guardSec: slotGuardSec, kickSec: slotKickSec } = this.getPreviewKickTiming(f.id, true);
      const slotCycle = slotGuardSec + slotKickSec;
      slot.kickTimer = (slot.kickTimer + dt) % slotCycle;
      this.animateFighterKick(
        slot.sprite,
        f,
        slot.kickTimer,
        slot.baseY,
        slot.baseScale,
        5,
        _time,
        slotGuardSec,
        slotKickSec
      );
    }

    const inp = inputManager.poll();
    this.gamepadBadge.setText(inp.gamepadConnected ? 'GAMEPAD READY' : '');

    if (this.starting) return;

    let changed = false;
    const prevSelected = this.selectedFighterIdx;
    const gridCols = 5;

    if (this.focusSection === 'roster') {
      if (inp.rightJustPressed) {
        this.selectedFighterIdx = (this.selectedFighterIdx + 1) % FIGHTERS.length;
        changed = true;
      } else if (inp.leftJustPressed) {
        this.selectedFighterIdx = (this.selectedFighterIdx + FIGHTERS.length - 1) % FIGHTERS.length;
        changed = true;
      } else if (inp.downJustPressed) {
        const row = Math.floor(this.selectedFighterIdx / gridCols);
        const lastRow = Math.floor((FIGHTERS.length - 1) / gridCols);
        if (row < lastRow) {
          this.selectedFighterIdx = Math.min(FIGHTERS.length - 1, this.selectedFighterIdx + gridCols);
        } else {
          this.focusSection = 'difficulty';
        }
        changed = true;
      } else if (inp.upJustPressed) {
        if (this.selectedFighterIdx - gridCols >= 0) {
          this.selectedFighterIdx -= gridCols;
          changed = true;
        }
      } else if (inp.confirmJustPressed) {
        audio.unlockAndStartBgm(this);
        this.launchArcade();
        return;
      }
    } else if (this.focusSection === 'difficulty') {
      if (inp.leftJustPressed || inp.rightJustPressed) {
        this.difficulty = this.difficulty === 'easy' ? 'normal' : 'easy';
        changed = true;
      } else if (inp.upJustPressed) {
        this.focusSection = 'roster';
        changed = true;
      } else if (inp.downJustPressed) {
        this.focusSection = 'series';
        changed = true;
      } else if (inp.confirmJustPressed) {
        this.focusSection = 'start';
        changed = true;
      }
    } else if (this.focusSection === 'series') {
      if (inp.rightJustPressed) {
        this.seriesIdx = (this.seriesIdx + 1) % SERIES_OPTIONS.length;
        changed = true;
      } else if (inp.leftJustPressed) {
        this.seriesIdx = (this.seriesIdx + SERIES_OPTIONS.length - 1) % SERIES_OPTIONS.length;
        changed = true;
      } else if (inp.upJustPressed) {
        this.focusSection = 'difficulty';
        changed = true;
      } else if (inp.downJustPressed || inp.confirmJustPressed) {
        this.focusSection = 'start';
        changed = true;
      }
    } else if (this.focusSection === 'start') {
      if (inp.upJustPressed || inp.leftJustPressed) {
        this.focusSection = 'series';
        changed = true;
      } else if (inp.rightJustPressed || inp.downJustPressed) {
        this.focusSection = 'snowmen';
        changed = true;
      } else if (inp.confirmJustPressed) {
        audio.unlockAndStartBgm(this);
        this.launchArcade();
        return;
      }
    } else if (this.focusSection === 'snowmen') {
      if (inp.leftJustPressed || inp.upJustPressed) {
        this.focusSection = 'start';
        changed = true;
      } else if (inp.confirmJustPressed) {
        audio.unlockAndStartBgm(this);
        this.launchEndlessSnowmen();
        return;
      }
    }

    if (changed) {
      if (this.selectedFighterIdx !== prevSelected) {
        this.previewKickTimer = 0.35;
      }
      audio.unlockAndStartBgm(this);
      audio.playSfx(this, 'menu_move', 0.55);
      this.refreshVisuals();
    }
  }
}
