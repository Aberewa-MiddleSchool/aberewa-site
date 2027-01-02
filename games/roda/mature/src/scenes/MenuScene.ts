import Phaser from 'phaser';
import { audio, BgmTrackKey } from '../audio';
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
  FIGHTER_HOME_STAGE_ID,
  STAGES,
  isCustomMoveFighter,
  isGothicNewFighter,
  isHeather,
  isPrisma,
  isSteampunkFighter,
  isZelia,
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

type FocusSection = 'roster' | 'difficulty' | 'series' | 'start';

const GINGA_PERIOD = 1.56;
const COLUMNS = 4;
const PAGE_SIZE = COLUMNS * 2;

const SERIES_OPTIONS: Array<{ mode: SeriesMode; label: string }> = [
  { mode: 'auto', label: 'AUTO 3-5-7-9' },
  { mode: 'bo3', label: 'BEST OF 3' },
  { mode: 'bo5', label: 'BEST OF 5' },
  { mode: 'bo7', label: 'BEST OF 7' },
  { mode: 'bo9', label: 'BEST OF 9' },
  { mode: 'bo31', label: 'BEST OF 31' },
];

export class MenuScene extends Phaser.Scene {
  private selectedFighterIdx = 0;
  private difficulty: Difficulty = 'normal';
  private seriesIdx = 0;
  private focusSection: FocusSection = 'roster';
  private starting = false;

  // Display objects
  private bgImg!: Phaser.GameObjects.Image;
  private bgDarken!: Phaser.GameObjects.Rectangle;
  private mistParticles: Array<{ g: Phaser.GameObjects.Arc; vx: number; baseAlpha: number }> = [];
  private skullIcon!: Phaser.GameObjects.Image;
  private skullGlow!: Phaser.GameObjects.Arc;
  private titleText!: Phaser.GameObjects.Text;
  private officialTitle!: Phaser.GameObjects.Text;
  private storyBox!: Phaser.GameObjects.Rectangle;
  private storyText!: Phaser.GameObjects.Text;

  private previewPanel!: Phaser.GameObjects.Rectangle;
  private previewSpotlight!: Phaser.GameObjects.Image;
  private previewFloorShadow!: Phaser.GameObjects.Ellipse;
  private previewSprite!: Phaser.GameObjects.Sprite;
  private previewSpriteBaseY = 0;
  private previewSpriteBaseScale = 1;
  private previewName!: Phaser.GameObjects.Text;
  private previewSeal!: Phaser.GameObjects.Graphics;
  private previewPower!: Phaser.GameObjects.Text;
  private previewStage!: Phaser.GameObjects.Text;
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
  private ageBadge!: Phaser.GameObjects.Text;
  private ageNotice!: Phaser.GameObjects.Text;
  private rosterPage!: Phaser.GameObjects.Text;
  private controlsBar!: Phaser.GameObjects.Rectangle;
  private guideBadge!: Phaser.GameObjects.Text;
  private guidePlate!: Phaser.GameObjects.Rectangle;
  private controlsTxt!: Phaser.GameObjects.Text;
  private gamepadBadge!: Phaser.GameObjects.Text;

  private onResizeBound?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MenuScene' });
  }

  public init(): void {
    this.starting = false;
    this.focusSection = 'roster';
    this.selectedFighterIdx = Math.min(this.selectedFighterIdx, FIGHTERS.length - 1);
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

  private getBgmTrackForFighter(fighterId: number): BgmTrackKey {
    if (isWinterTwin(fighterId)) return 'bgm_frosted';
    if (isHeather(fighterId)) return 'bgm_heather';
    if (isPrisma(fighterId)) return 'bgm_prisma';
    if (isZelia(fighterId)) return 'bgm_zelia';
    if (isSteampunkFighter(fighterId)) return 'bgm_steampunk';
    if (isGothicNewFighter(fighterId)) return 'bgm_gothic';
    return 'bgm';
  }

  public create(): void {
    inputManager.resetEdges();
    this.ensureSpotlightTexture();
    audio.setBgmTrack(this, this.getBgmTrackForFighter(FIGHTERS[this.selectedFighterIdx].id));
    this.events.on('resume', inputManager.resetEdges, inputManager);
    inputManager.onFirstGesture(() => audio.unlockAndStartBgm(this));

    if (window.game) {
      window.game.state.screen = 'title';
      window.game.state.player = null;
      window.game.state.enemy = null;
    }

    this.bgImg = this.add.image(0, 0, 'stage_12').setOrigin(0.5);
    this.bgDarken = this.add.rectangle(0, 0, 100, 100, 0x07040e, 0.61);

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

    this.officialTitle = this.add.text(0, 0, 'THE OFFICIAL RODA GAME', {
      fontFamily: 'ChakraPetch, sans-serif', color: '#f3dfb0',
    }).setOrigin(0.5);

    this.storyBox = this.add
      .rectangle(0, 0, 800, 56, 0x120d1e, 0.95)
      .setStrokeStyle(3, 0x090611, 1);
    this.storyText = this.add
      .text(0, 0, PHANTOM_STORY_INTRO, {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11.5px',
        color: '#f7dfb2',
        align: 'center',
        wordWrap: { width: 760 },
      })
      .setOrigin(0.5);

    // Left: Fighter Preview
    this.previewPanel = this.add
      .rectangle(0, 0, 280, 320, 0x171027, 0.93)
      .setStrokeStyle(3.5, 0x090611, 1);
    this.previewSpotlight = this.add.image(0, 0, 'menu_card_spotlight').setOrigin(0.5).setAlpha(0.95);
    this.previewSeal = this.add.graphics();
    this.previewFloorShadow = this.add.ellipse(0, 0, 128, 20, 0x090611, 0.48);
    this.previewSprite = this.add.sprite(0, 0, FIGHTERS[this.selectedFighterIdx].key, 0).setOrigin(0.5, 1);
    this.previewStage = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif', color: '#ffdfa0',
    }).setOrigin(0.5);
    this.previewPower = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif', color: '#ffe074',
    }).setOrigin(0.5);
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

    // Keep the same card size when new fighters spill onto another page.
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
        .text(0, 0, f.name, {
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
      .text(0, 0, 'ROUNDS PER BOUT', {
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

    // The entire roster enters the same castle story.
    this.startBtn = this.add
      .rectangle(0, 0, 260, 56, 0xfacc15)
      .setStrokeStyle(3.5, 0x090611);
    this.startTxt = this.add
      .text(0, 0, `ENTER THE CASTLE   •   ${TOTAL_FIGHTS} FIGHTS`, {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '21px',
        color: '#090611',
      })
      .setOrigin(0.5);


    this.ageBadge = this.add.text(0, 0, '17+', {
      fontFamily: 'Bangers, Georgia, serif',
      color: '#ffd55a',
      stroke: '#230914',
      strokeThickness: 3,
    }).setOrigin(0, 0.5);
    this.ageNotice = this.add.text(0, 0, 'BLOODY VIOLENCE\nOCCULT HORROR', {
      fontFamily: 'ChakraPetch, sans-serif',
      color: '#ffddcd',
    }).setOrigin(0, 0.5);
    this.rosterPage = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif',
      color: '#fde047',
    }).setOrigin(1, 0.5);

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

    this.guidePlate = this.add.rectangle(0, 0, 100, 32, 0x3a2960)
      .setStrokeStyle(1.5, 0xab8beb);
    this.guideBadge = this.add.text(0, 0, 'X    RODA GUIDE', {
      fontFamily: 'ChakraPetch, sans-serif', color: '#fff4cf',
    }).setOrigin(0.5);
    this.gamepadBadge = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '11px',
        color: '#4ade80',
      })
      .setOrigin(1, 0.5);

    this.layout(initW, initH);

    this.onResizeBound = (size: Phaser.Structs.Size) => {
      applyHiDpiCamera(this);
      const { width, height } = getLogicalSizeFromResize(size);
      this.layout(width, height);
    };
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      this.events.off('resume', inputManager.resetEdges, inputManager);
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

    const unit = Phaser.Math.Clamp(Math.min(w / 1280, h / 720), 0.44, 1.7);
    const contentW = Math.min(w - 32 * unit, 1390 * unit);
    const leftEdge = (w - contentW) / 2;
    const headerY = 31 * unit;
    this.titleText.setFontSize(41 * unit).setPosition(Math.round(w / 2 + 23 * unit), 23 * unit);
    this.officialTitle.setFontSize(Math.max(9, 13 * unit)).setPosition(this.titleText.x, 50 * unit);
    const skullX = Math.round(this.titleText.x - Math.max(this.titleText.width, this.officialTitle.width) / 2 - 31 * unit);
    this.skullIcon.setPosition(skullX, headerY).setScale(0.19 * unit);
    this.skullGlow.setPosition(skullX, headerY).setRadius(23 * unit);

    this.ageBadge.setPosition(leftEdge, headerY).setFontSize(33 * unit);
    this.ageNotice.setPosition(this.ageBadge.x + this.ageBadge.width + 8 * unit, headerY)
      .setFontSize(Math.max(8, 13 * unit));
    this.rosterPage.setPosition(w - leftEdge, headerY + 10 * unit)
      .setFontSize(Math.max(10, 16 * unit));
    this.gamepadBadge.setPosition(w - leftEdge, headerY - 10 * unit)
      .setFontSize(Math.max(9, 14 * unit));

    const storyY = 83 * unit;
    const storyH = 40 * unit;
    this.storyBox.setPosition(Math.round(w / 2), storyY).setSize(contentW, storyH)
      .setStrokeStyle(1.5 * unit, 0x9c7336);
    this.storyText.setPosition(Math.round(w / 2), storyY).setFontSize(Math.max(10, 15 * unit))
      .setWordWrapWidth(contentW - 26 * unit);
    this.storyText.setScale(Math.min(1, (storyH - 4 * unit) / this.storyText.height));

    const topBand = storyY + storyH / 2 + 13 * unit;
    const availH = h - topBand - 130 * unit;
    const prevW = Math.round(contentW * 0.335);
    const prevX = Math.round(leftEdge + prevW / 2);
    const prevY = Math.round(topBand + availH / 2);
    this.previewPanel.setPosition(prevX, prevY).setSize(prevW, availH);
    const portraitH = availH - 164 * unit;
    this.previewSpotlight.setPosition(prevX, topBand + portraitH * 0.52)
      .setDisplaySize(prevW, portraitH * 1.04);
    this.previewStage.setPosition(prevX, topBand + 17 * unit)
      .setFontSize(Math.max(10, 14 * unit));
    this.previewSpriteBaseY = Math.round(topBand + portraitH - 10 * unit);
    this.previewFloorShadow.setPosition(prevX, this.previewSpriteBaseY - 2 * unit)
      .setSize(Math.round(prevW * 0.42), 16 * unit);
    this.previewSprite.setPosition(prevX, this.previewSpriteBaseY);
    this.previewName.setPosition(prevX, topBand + portraitH + 18 * unit).setFontSize(34 * unit);
    this.previewTitle.setPosition(prevX, topBand + portraitH + 51 * unit)
      .setFontSize(Math.max(10, 15 * unit));
    this.previewBio.setPosition(prevX, topBand + portraitH + 97 * unit)
      .setFontSize(Math.max(10, 14 * unit)).setWordWrapWidth(prevW - 28 * unit);
    this.previewPower.setPosition(prevX, topBand + availH - 20 * unit)
      .setFontSize(Math.max(10, 15 * unit));

    // Position cards relative to their own page, including a partial last row.
    const gridGap = Math.round(10 * unit);
    const gridLeft = leftEdge + prevW + 16 * unit;
    const gridW = contentW - prevW - 16 * unit;
    const cols = COLUMNS;
    const rows = Math.ceil(Math.min(PAGE_SIZE, this.rosterSlots.length) / cols);
    const cellW = (gridW - gridGap * (cols - 1)) / cols;
    const cellH = (availH - gridGap * (rows - 1)) / rows;
    const nameBarH = 30 * unit;
    const slotSprScale = Math.min((cellH - nameBarH - 10 * unit) / 248, (cellW * 0.94) / 256);

    for (let i = 0; i < this.rosterSlots.length; i++) {
      const localIdx = i % PAGE_SIZE;
      const col = localIdx % cols;
      const row = Math.floor(localIdx / cols);
      const pageCount = Math.min(PAGE_SIZE, this.rosterSlots.length - i + localIdx);
      const itemsInRow = Math.min(cols, pageCount - row * cols);
      const rowOffsetY = pageCount <= cols && rows > 1 ? (cellH + gridGap) / 2 : 0;
      const rowW = itemsInRow * cellW + (itemsInRow - 1) * gridGap;
      const rowOffsetX = (gridW - rowW) / 2;
      const cx = Math.round(gridLeft + rowOffsetX + col * (cellW + gridGap) + cellW / 2);
      const cy = Math.round(topBand + rowOffsetY + row * (cellH + gridGap) + cellH / 2);
      const slot = this.rosterSlots[i];
      const fId = FIGHTERS[i].id;

      slot.bg.setPosition(cx, cy).setSize(cellW, cellH);
      slot.spotlight
        .setPosition(cx, Math.round(cy - nameBarH * 0.42))
        .setDisplaySize(cellW * 0.96, (cellH - nameBarH) * 1.05);

      const feetY = Math.round(cy + cellH / 2 - nameBarH - 2 * unit);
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
      slot.label.setPosition(cx, barY).setFontSize(Math.max(11, 19 * unit));
      slot.label.setScale(Math.min(1, Math.max(1, cellW - 10) / slot.label.width));
    }

    const actionY = h - 86 * unit;
    const panelH = 58 * unit;
    const rowGap = contentW * 0.012;
    const diffW = contentW * 0.28;
    const seriesW = contentW * 0.28;
    const startW = contentW - diffW - seriesW - rowGap * 2;

    const diffX = leftEdge + diffW / 2;
    this.diffPanel.setPosition(diffX, actionY).setSize(diffW, panelH);
    this.diffLabel.setPosition(diffX, actionY - panelH * 0.28).setFontSize(Math.max(9, 13 * unit));
    const subBtnW = Math.max(40, diffW * 0.44);
    const subBtnH = 27 * unit;
    this.diffEasyBtn.setPosition(diffX - subBtnW * 0.54, actionY + panelH * 0.14).setSize(subBtnW, subBtnH);
    this.diffEasyTxt.setPosition(diffX - subBtnW * 0.54, actionY + panelH * 0.14).setFontSize(Math.max(9, 14 * unit));
    this.diffNormalBtn.setPosition(diffX + subBtnW * 0.54, actionY + panelH * 0.14).setSize(subBtnW, subBtnH);
    this.diffNormalTxt.setPosition(diffX + subBtnW * 0.54, actionY + panelH * 0.14).setFontSize(Math.max(9, 14 * unit));

    const seriesX = leftEdge + diffW + rowGap + seriesW / 2;
    this.seriesPanel.setPosition(seriesX, actionY).setSize(seriesW, panelH);
    this.seriesLabel.setPosition(seriesX, actionY - panelH * 0.26).setFontSize(Math.max(9, 13 * unit));
    this.seriesValueTxt.setPosition(seriesX, actionY + panelH * 0.15).setFontSize(Math.max(12, 21 * unit));

    const startX = leftEdge + diffW + rowGap + seriesW + rowGap + startW / 2;
    this.startBtn.setPosition(startX, actionY).setSize(startW, panelH);
    this.startTxt.setPosition(startX, actionY).setFontSize(Math.max(14, 24 * unit));

    this.startTxt.setScale(Math.min(1, (startW - 20) / this.startTxt.width));

    const barY = h - 24 * unit;
    const guideW = 206 * unit;
    this.controlsBar.setPosition(w / 2, barY).setSize(w, 48 * unit);
    this.guidePlate.setPosition(w - leftEdge - guideW / 2, barY).setSize(guideW, 34 * unit);
    this.guideBadge.setPosition(this.guidePlate.x, barY).setFontSize(Math.max(10, 16 * unit));
    this.controlsTxt.setPosition(w / 2 - guideW / 2, barY).setFontSize(Math.max(10, 15 * unit));
    this.refreshVisuals();
  }

  private refreshVisuals(): void {
    const f = FIGHTERS[this.selectedFighterIdx];
    const { width, height } = getLogicalSize(this);
    const unit = Phaser.Math.Clamp(Math.min(width / 1280, height / 720), 0.44, 1.7);
    const prevW = this.previewPanel.width;
    const portraitH = this.previewPanel.height - 164 * unit;
    const sprScale = Math.min((portraitH - 42 * unit) / 248, (prevW * 0.91) / 256);
    audio.setBgmTrack(this, this.getBgmTrackForFighter(f.id));

    const [pox, poy] = this.getOriginFor(f.id);
    this.previewSpriteBaseScale = sprScale * this.getScaleFactorFor(f.id);
    this.previewSprite.setTexture(f.key, 0).setOrigin(pox, poy).setScale(this.previewSpriteBaseScale);
    this.previewName.setText(f.name).setColor('#ffe37a');
    this.previewTitle.setText(f.title);
    this.previewBio.setText(f.bio);
    this.previewPower.setText('A    •    ' + f.kickName);
    const stage = STAGES.find(s => s.id === FIGHTER_HOME_STAGE_ID[f.id]);
    this.previewStage.setText(stage ? stage.name.toUpperCase() : 'DARK RODA');
    for (const label of [this.previewName, this.previewStage, this.previewTitle, this.previewPower]) {
      label.setScale(Math.min(1, (prevW - 16 * unit) / label.width));
    }
    this.previewBio.setScale(Math.min(1, 59 * unit / this.previewBio.height));
    this.previewPanel.setStrokeStyle(2.5 * unit, f.accentColor);
    this.previewSpotlight.setTint(f.accentColor).setAlpha(0.76);
    const seal = this.previewSeal;
    const px = this.previewPanel.x;
    const py = this.previewSpriteBaseY;
    const bottom = this.previewPanel.y + this.previewPanel.height / 2;
    seal.clear().lineStyle(1.6 * unit, f.accentColor, 0.83);
    seal.strokeEllipse(px, py - 3 * unit, prevW * 0.76, 29 * unit);
    seal.lineStyle(1 * unit, 0xffdf83, 0.52).strokeEllipse(px, py - 3 * unit, prevW * 0.68, 22 * unit);
    seal.lineBetween(px - prevW * 0.42, bottom - 39 * unit, px + prevW * 0.42, bottom - 39 * unit);

    const page = Math.floor(this.selectedFighterIdx / PAGE_SIZE);
    const pages = Math.ceil(FIGHTERS.length / PAGE_SIZE);
    this.rosterPage.setText(pages > 1 ? `LB    ‹    PAGE ${page + 1} / ${pages}    ›    RB` : '');
    this.controlsTxt.setText(this.focusSection === 'roster'
      ? 'D-PAD / STICK    SELECT       LB / RB    PAGES       DOWN    OPTIONS       A / START    BEGIN'
      : 'LEFT / RIGHT    CHANGE       UP / DOWN    OPTIONS       B    ROSTER       A / START    CONFIRM');
    this.controlsTxt.setScale(Math.min(1, (width - 266 * unit) / this.controlsTxt.width));
    for (const slot of this.rosterSlots) {
      const visible = Math.floor(slot.idx / PAGE_SIZE) === page;
      for (const part of [slot.bg, slot.spotlight, slot.shadow, slot.sprite, slot.nameBar, slot.label]) {
        part.setVisible(visible);
      }
      if (!visible) continue;
      const isSelected = slot.idx === this.selectedFighterIdx;
      const fighter = FIGHTERS[slot.idx];
      if (isSelected) {
        slot.bg.setFillStyle(0x322444, 0.98);
        slot.bg.setStrokeStyle(
          this.focusSection === 'roster' ? 4 : 3,
          this.focusSection === 'roster' ? 0xfde047 : fighter.accentColor
        );
        slot.spotlight.setAlpha(1.0);
        slot.nameBar.setFillStyle(0xffd544, 1);
        slot.label.setColor('#1b1026').setStroke('#ffdf6c', 1);
      } else {
        slot.bg.setFillStyle(0x19132c, 0.89);
        slot.bg.setStrokeStyle(2, 0x5b4d8a);
        slot.spotlight.setAlpha(0.82);
        slot.nameBar.setFillStyle(0x0d091c, 0.88);
        slot.label.setColor('#fff2d1').setStroke('#090611', 3);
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
    this.seriesLabel.setText('ROUNDS PER BOUT');
    this.seriesValueTxt.setText(`< ${SERIES_OPTIONS[this.seriesIdx].label} >`);

    this.startTxt.setText(`ENTER THE CASTLE   •   ${TOTAL_FIGHTS} FIGHTS`);
    this.startBtn.setFillStyle(this.focusSection === 'start' ? 0xfef08a : 0xfacc15);
    this.startBtn.setStrokeStyle(this.focusSection === 'start' ? 4 : 3, this.focusSection === 'start' ? 0xffffff : 0x090611);

  }

  private getPreviewKickTiming(fighterId: number, isSlot: boolean): { guardSec: number; kickSec: number } {
    // Each idle section completes its four weight transfers before a power preview.
    const guardSec = GINGA_PERIOD;
    if (isRuby(fighterId)) return { guardSec, kickSec: RUBY_KICK_TOTAL_MS / 1000 };
    const sigKick = getSignatureKickConfig(fighterId);
    if (sigKick) return { guardSec, kickSec: sigKick.totalMs / 1000 };
    if (isAmber(fighterId)) return { guardSec, kickSec: AMBER_CARTWHEEL_TOTAL_MS / 1000 };
    return { guardSec, kickSec: isSlot ? 1.0 : 0.95 };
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

    const gingaKey = 'ginga_' + fighter.id;
    if (cycleTimer < guardSec) {
      sprite.y = baseY;
      if (this.textures.exists(gingaKey)) {
        const frame = Math.floor(cycleTimer * 4 / GINGA_PERIOD) % 4;
        const scale = baseScale / this.getScaleFactorFor(fighter.id) * (212 / 188);
        setTexFrame(gingaKey, frame);
        sprite.setOrigin(0.5, 240 / 256).setScale(scale);
        return;
      }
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
      } else if (isKeisha(fighter.id) || isCustomMoveFighter(fighter.id)) {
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

    if (sprite.texture.key === gingaKey) {
      const [ox, oy] = this.getOriginFor(fighter.id);
      sprite.setOrigin(ox, oy).setScale(baseScale);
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
      if (!slot.bg.visible) continue;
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
    this.gamepadBadge.setText(inp.gamepadConnected ? FIGHTERS.length + ' FIGHTERS' : '');

    if (this.starting) return;

    if (inp.comboJustPressed === 1 && inp.gamepadConnected) {
      inputManager.resetEdges();
      this.scene.launch('GuideScene', { fighterId: FIGHTERS[this.selectedFighterIdx].id });
      this.scene.pause();
      return;
    }

    let changed = false;
    const prevSelected = this.selectedFighterIdx;
    const localIdx = prevSelected % PAGE_SIZE;
    const pageStart = prevSelected - localIdx;
    const pageEnd = Math.min(pageStart + PAGE_SIZE, FIGHTERS.length);
    const pages = Math.ceil(FIGHTERS.length / PAGE_SIZE);

    if (this.focusSection !== 'roster' && inp.backJustPressed) {
      this.focusSection = 'roster';
      changed = true;
    } else if (this.focusSection === 'roster') {
      if (pages > 1 && (inp.evadeJustPressed || inp.comboJustPressed === 3)) {
        // LB / RB page directly. Keep the same cell if it exists on the new page.
        const delta = inp.evadeJustPressed ? -1 : 1;
        const page = (pageStart / PAGE_SIZE + delta + pages) % pages;
        this.selectedFighterIdx = Math.min(FIGHTERS.length - 1, page * PAGE_SIZE + localIdx);
        changed = true;
      } else if (inp.rightJustPressed || inp.leftJustPressed) {
        const delta = inp.rightJustPressed ? 1 : -1;
        this.selectedFighterIdx = (prevSelected + delta + FIGHTERS.length) % FIGHTERS.length;
        changed = true;
      } else if (inp.downJustPressed) {
        if (localIdx < COLUMNS && pageEnd > pageStart + COLUMNS) {
          this.selectedFighterIdx = Math.min(pageEnd - 1, prevSelected + COLUMNS);
        } else {
          this.focusSection = 'difficulty';
        }
        changed = true;
      } else if (inp.upJustPressed && localIdx >= COLUMNS) {
        this.selectedFighterIdx -= COLUMNS;
        changed = true;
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
      } else if (inp.confirmJustPressed) {
        audio.unlockAndStartBgm(this);
        this.launchArcade();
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
