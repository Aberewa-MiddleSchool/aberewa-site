import Phaser from 'phaser';
import { audio } from '../audio';
import {
  ANKHARA_FIGHTER_ID,
  EndingComicPanelDef,
  getEndingComicPanels,
  getFighterDefById,
  HOLLY_FIGHTER_ID,
  TOTAL_FIGHTS,
} from '../data';
import { applyHiDpiCamera, getLogicalSize, getLogicalSizeFromResize } from '../display';
import { inputManager } from '../input';

import { FighterDef, RunProgress } from '../types';

/**
 * 1960s Comic-Book-Style Epilogue Scene for Dark RODA:
 * Played after conquering Fight 27 to wrap up the Dark RODA / Angola Capoeiristas /
 * Capoeira Roda Mestre Ankhara story with full Xbox and Logitech controller navigation.
 */
export class EndingComicScene extends Phaser.Scene {
  private run!: RunProgress;
  private heroDef!: FighterDef;
  private rivalDef!: FighterDef;
  private panels: EndingComicPanelDef[] = [];
  private panelIdx = 0;
  private transitionLock = false;

  // Display objects
  private bgPaper!: Phaser.GameObjects.Rectangle;
  private headerBar!: Phaser.GameObjects.Rectangle;
  private issueTitleTxt!: Phaser.GameObjects.Text;
  private pageCounterTxt!: Phaser.GameObjects.Text;

  private panelShadow!: Phaser.GameObjects.Rectangle;
  private panelFrame!: Phaser.GameObjects.Rectangle;
  private panelImage!: Phaser.GameObjects.Image;

  private captionGfx!: Phaser.GameObjects.Graphics;
  private captionTxt!: Phaser.GameObjects.Text;

  private speechGfx!: Phaser.GameObjects.Graphics;
  private speechSpeakerTxt!: Phaser.GameObjects.Text;
  private speechBodyTxt!: Phaser.GameObjects.Text;

  private sfxBurstGfx!: Phaser.GameObjects.Graphics;
  private sfxBurstTxt!: Phaser.GameObjects.Text;

  private prevBtn!: Phaser.GameObjects.Rectangle;
  private prevBtnTxt!: Phaser.GameObjects.Text;
  private nextBtn!: Phaser.GameObjects.Rectangle;
  private nextBtnTxt!: Phaser.GameObjects.Text;
  private skipBtn!: Phaser.GameObjects.Rectangle;
  private skipBtnTxt!: Phaser.GameObjects.Text;
  private hintTxt!: Phaser.GameObjects.Text;

  private dotIndicators: Phaser.GameObjects.Arc[] = [];
  private onResizeBound?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'EndingComicScene' });
  }

  public init(data?: { run?: RunProgress }): void {
    this.run = data?.run
      ? { ...data.run }
      : {
          playerFighterId: 10,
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
    this.panels = getEndingComicPanels(this.heroDef, this.rivalDef);
    this.panelIdx = 0;
    this.transitionLock = false;
    this.dotIndicators = [];
  }

  public preload(): void {
    let queued = 0;
    for (const p of this.panels) {
      if (!this.textures.exists(p.textureKey)) {
        this.load.image(p.textureKey, p.assetPath);
        queued++;
      }
    }
    if (queued > 0) {
      applyHiDpiCamera(this);
      const { width: w, height: h } = getLogicalSize(this);
      const bg = this.add.rectangle(w / 2, h / 2, w, h, 0x090611);
      const txt = this.add
        .text(w / 2, h / 2, 'INKING FINAL ISSUE...', {
          fontFamily: 'Bangers, Georgia, serif',
          fontSize: '38px',
          color: '#fde047',
          stroke: '#090611',
          strokeThickness: 7,
        })
        .setOrigin(0.5);
      this.load.once('complete', () => {
        bg.destroy();
        txt.destroy();
      });
    }
  }

  public create(): void {

    inputManager.init();
    inputManager.resetEdges();
    audio.playSfx(this, 'victory_fanfare', 0.72);

    if (window.game) {
      window.game.state.screen = 'gameover';
      window.game.state.wins = this.run.wins;
      window.game.state.losses = this.run.losses;
    }

    // Vintage 1960s aged newsprint comic page backdrop
    this.bgPaper = this.add.rectangle(0, 0, 1280, 720, 0x161024).setDepth(0);

    // Top comic issue masthead bar
    this.headerBar = this.add.rectangle(0, 0, 1280, 52, 0x090611, 0.96).setDepth(10);
    this.issueTitleTxt = this.add
      .text(0, 0, 'DARK RODA • FINAL ISSUE #27 — EPILOGUE', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '28px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 6,
      })
      .setOrigin(0, 0.5)
      .setDepth(12);
    this.pageCounterTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '14px',
        color: '#fef3c7',
      })
      .setOrigin(1, 0.5)
      .setDepth(12);

    // Comic panel frame + artwork
    this.panelShadow = this.add.rectangle(0, 0, 960, 480, 0x040208, 0.95).setDepth(2);
    this.panelFrame = this.add
      .rectangle(0, 0, 960, 480, 0xfef3c7, 1)
      .setStrokeStyle(6, 0x090611, 1)
      .setDepth(3);

    const firstKey = this.panels[0]?.textureKey ?? 'stage_12';
    this.panelImage = this.add
      .image(0, 0, this.textures.exists(firstKey) ? firstKey : 'stage_12')
      .setOrigin(0.5)
      .setDepth(5);



    // 1960s Yellow Narration Caption Box
    this.captionGfx = this.add.graphics().setDepth(18);
    this.captionTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '13.5px',
        color: '#090611',
        align: 'left',
        wordWrap: { width: 520 },
      })
      .setOrigin(0, 0)
      .setDepth(19);

    // 1960s Inked Speech Balloon
    this.speechGfx = this.add.graphics().setDepth(20);
    this.speechSpeakerTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '16px',
        color: '#090611',
      })
      .setOrigin(0.5)
      .setDepth(21);
    this.speechBodyTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '12.5px',
        color: '#0f172a',
        align: 'center',
        wordWrap: { width: 420 },
      })
      .setOrigin(0.5)
      .setDepth(21);

    // Classic Comic SFX Starburst
    this.sfxBurstGfx = this.add.graphics().setDepth(22);
    this.sfxBurstTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '26px',
        color: '#090611',
        stroke: '#fef08a',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setAngle(-8)
      .setDepth(23);

    // Page dots
    for (let i = 0; i < this.panels.length; i++) {
      const dot = this.add.circle(0, 0, 6, 0x475569).setStrokeStyle(2, 0x090611).setDepth(25);
      this.dotIndicators.push(dot);
    }

    // Navigation buttons (large thumb-friendly targets >= 44px height)
    this.prevBtn = this.add
      .rectangle(0, 0, 150, 44, 0x334155)
      .setStrokeStyle(3, 0x090611)
      .setDepth(24);
    this.prevBtnTxt = this.add
      .text(0, 0, '< PREV', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '20px',
        color: '#f8fafc',
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.nextBtn = this.add
      .rectangle(0, 0, 240, 44, 0xfacc15)
      .setStrokeStyle(3.5, 0x090611)
      .setDepth(24);
    this.nextBtnTxt = this.add
      .text(0, 0, 'NEXT PANEL >', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '21px',
        color: '#090611',
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.skipBtn = this.add
      .rectangle(0, 0, 150, 44, 0x1e293b)
      .setStrokeStyle(3, 0x090611)
      .setDepth(24);
    this.skipBtnTxt = this.add
      .text(0, 0, 'Y   SUMMARY', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '18px',
        color: '#cbd5e1',
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.hintTxt = this.add
      .text(0, 0, '', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '10.5px',
        color: '#cbd5e1',
        align: 'center',
      })
      .setOrigin(0.5)
      .setDepth(25);


    applyHiDpiCamera(this);
    const { width: initW, height: initH } = getLogicalSize(this);
    this.renderPanel(initW, initH);

    this.onResizeBound = (size: Phaser.Structs.Size) => {
      applyHiDpiCamera(this);
      const { width, height } = getLogicalSizeFromResize(size);
      this.renderPanel(width, height);
    };
    this.scale.on('resize', this.onResizeBound);
    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
    });
  }

  private previousPanel(): void {
    if (this.transitionLock || this.panelIdx <= 0) return;
    this.panelIdx--;
    audio.playSfx(this, 'menu_move', 0.65);
    const { width, height } = getLogicalSize(this);
    this.renderPanel(width, height);
  }

  private advancePanel(): void {
    if (this.transitionLock) return;
    if (this.panelIdx < this.panels.length - 1) {
      this.panelIdx++;
      audio.playSfx(this, 'menu_confirm', 0.65);
      const { width, height } = getLogicalSize(this);
      this.renderPanel(width, height);
    } else {
      this.proceedToSummary();
    }
  }

  private proceedToSummary(): void {
    if (this.transitionLock) return;
    this.transitionLock = true;
    audio.playSfx(this, 'menu_confirm', 0.78);
    this.scene.start('EndingScene', { run: this.run });
  }

  private renderPanel(w: number, h: number): void {
    const compact = h < 500 || w < 860;
    const panel = this.panels[this.panelIdx] ?? this.panels[0];
    if (!panel) return;

    this.bgPaper.setPosition(w / 2, h / 2).setSize(w, h);

    // Header
    const headerH = compact ? 38 : 48;
    this.headerBar.setPosition(w / 2, headerH / 2).setSize(w, headerH);
    this.issueTitleTxt
      .setPosition(compact ? 14 : 24, headerH / 2)
      .setFontSize(compact ? 17 : 25)
      .setText(`DARK RODA • FINAL ISSUE #27 — ${panel.chapterTitle}`);
    this.pageCounterTxt
      .setPosition(w - (compact ? 14 : 24), headerH / 2)
      .setFontSize(compact ? 11 : 13.5)
      .setText(`PANEL ${this.panelIdx + 1} / ${this.panels.length}`);

    // Compute large 16:9 comic panel box in center
    const bottomReserve = compact ? 74 : 92;
    const availW = Math.min(w - (compact ? 24 : 56), 1120);
    const availH = Math.max(160, h - headerH - bottomReserve - (compact ? 16 : 26));
    const aspect = 16 / 9;
    let frameW = availW;
    let frameH = frameW / aspect;
    if (frameH > availH) {
      frameH = availH;
      frameW = frameH * aspect;
    }

    const panelCx = Math.round(w / 2);
    const panelCy = Math.round(headerH + (compact ? 10 : 14) + availH / 2);
    const borderPad = compact ? 6 : 10;

    this.panelShadow.setPosition(panelCx + 7, panelCy + 7).setSize(frameW + borderPad * 2, frameH + borderPad * 2);
    this.panelFrame.setPosition(panelCx, panelCy).setSize(frameW + borderPad * 2, frameH + borderPad * 2);

    const texKey = this.textures.exists(panel.textureKey) ? panel.textureKey : 'stage_12';
    this.panelImage.setTexture(texKey).setPosition(panelCx, panelCy).setDisplaySize(frameW, frameH);

    // 1960s Yellow Narration Caption Box (top-left inside panel)
    const capWrapW = Math.min(frameW * 0.56, compact ? 290 : 480);
    this.captionTxt
      .setText(panel.caption)
      .setFontSize(compact ? 10 : 13)
      .setWordWrapWidth(capWrapW);
    const capPadX = compact ? 10 : 14;
    const capPadY = compact ? 6 : 9;
    const capW = this.captionTxt.width + capPadX * 2;
    const capH = this.captionTxt.height + capPadY * 2;
    const capX = Math.round(panelCx - frameW / 2 + (compact ? 10 : 16));
    const capY = Math.round(panelCy - frameH / 2 + (compact ? 10 : 16));

    this.captionTxt.setPosition(capX + capPadX, capY + capPadY);
    this.captionGfx.clear();
    this.captionGfx.fillStyle(0x090611, 0.92);
    this.captionGfx.fillRect(capX + 4, capY + 4, capW, capH);
    this.captionGfx.fillStyle(0xfef08a, 0.98);
    this.captionGfx.lineStyle(3, 0x090611, 1);
    this.captionGfx.fillRect(capX, capY, capW, capH);
    this.captionGfx.strokeRect(capX, capY, capW, capH);

    // 1960s Comic SFX Starburst (top-right inside panel)
    const sfxCx = Math.round(panelCx + frameW / 2 - (compact ? 64 : 96));
    const sfxCy = Math.round(panelCy - frameH / 2 + (compact ? 38 : 54));
    this.sfxBurstTxt
      .setText(panel.sfxWord)
      .setFontSize(compact ? 18 : 26)
      .setPosition(sfxCx, sfxCy);

    this.sfxBurstGfx.clear();
    const spikes = 12;
    const outerRx = Math.max(compact ? 42 : 62, this.sfxBurstTxt.width * 0.68);
    const outerRy = compact ? 24 : 34;
    this.sfxBurstGfx.fillStyle(panel.accentColor, 0.96);
    this.sfxBurstGfx.lineStyle(3, 0x090611, 1);
    this.sfxBurstGfx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const a = (i / (spikes * 2)) * Math.PI * 2;
      const mult = i % 2 === 0 ? 1.0 : 0.72;
      const px = sfxCx + Math.cos(a) * outerRx * mult;
      const py = sfxCy + Math.sin(a) * outerRy * mult;
      if (i === 0) this.sfxBurstGfx.moveTo(px, py);
      else this.sfxBurstGfx.lineTo(px, py);
    }
    this.sfxBurstGfx.closePath();
    this.sfxBurstGfx.fillPath();
    this.sfxBurstGfx.strokePath();

    // 1960s Inked Speech Balloon (bottom-right inside panel)
    const spWrapW = Math.min(frameW * 0.54, compact ? 260 : 440);
    this.speechSpeakerTxt.setText(panel.speaker).setFontSize(compact ? 12 : 15);
    this.speechBodyTxt
      .setText(panel.speech)
      .setFontSize(compact ? 10 : 12.5)
      .setWordWrapWidth(spWrapW);
    const spPadX = compact ? 12 : 16;
    const spPadY = compact ? 7 : 10;
    const nameGap = compact ? 16 : 20;
    const spW = Math.max(this.speechSpeakerTxt.width, this.speechBodyTxt.width) + spPadX * 2;
    const spH = nameGap + this.speechBodyTxt.height + spPadY * 2;
    const spCx = Math.round(panelCx + frameW / 2 - spW / 2 - (compact ? 12 : 18));
    const spCy = Math.round(panelCy + frameH / 2 - spH / 2 - (compact ? 10 : 16));

    this.speechSpeakerTxt.setPosition(spCx, spCy - spH / 2 + spPadY + 6);
    this.speechBodyTxt.setPosition(spCx, spCy + nameGap * 0.45);

    this.speechGfx.clear();
    this.speechGfx.fillStyle(0x090611, 0.9);
    this.speechGfx.fillRoundedRect(spCx - spW / 2 + 4, spCy - spH / 2 + 4, spW, spH, 14);
    this.speechGfx.fillStyle(0xfffbeb, 0.98);
    this.speechGfx.lineStyle(3, 0x090611, 1);
    this.speechGfx.fillRoundedRect(spCx - spW / 2, spCy - spH / 2, spW, spH, 14);
    this.speechGfx.strokeRoundedRect(spCx - spW / 2, spCy - spH / 2, spW, spH, 14);
    this.speechGfx.fillStyle(panel.accentColor, 0.24);
    this.speechGfx.fillRoundedRect(spCx - spW / 2 + 4, spCy - spH / 2 + 3, spW - 8, nameGap + 2, 10);

    // Bottom Navigation Bar
    const navY = h - (compact ? 42 : 52);
    const btnH = compact ? 38 : 44;
    const prevW = compact ? 105 : 140;
    const nextW = compact ? 185 : 245;
    const skipW = compact ? 110 : 145;
    const gap = compact ? 12 : 18;

    this.prevBtn
      .setPosition(w / 2 - nextW / 2 - gap - prevW / 2, navY)
      .setSize(prevW, btnH)
      .setAlpha(this.panelIdx > 0 ? 1 : 0.4);
    this.prevBtnTxt
      .setPosition(this.prevBtn.x, navY)
      .setFontSize(compact ? 15 : 19)
      .setAlpha(this.panelIdx > 0 ? 1 : 0.45);

    const isLast = this.panelIdx >= this.panels.length - 1;
    this.nextBtn
      .setPosition(w / 2, navY)
      .setSize(nextW, btnH)
      .setFillStyle(isLast ? 0x22c55e : 0xfacc15);
    this.nextBtnTxt
      .setPosition(w / 2, navY)
      .setFontSize(compact ? 16 : 20)
      .setText(isLast ? 'ENDING SUMMARY (A)' : 'NEXT PANEL (A) >');

    this.skipBtn
      .setPosition(w / 2 + nextW / 2 + gap + skipW / 2, navY)
      .setSize(skipW, btnH);
    this.skipBtnTxt
      .setPosition(this.skipBtn.x, navY)
      .setFontSize(compact ? 14 : 17);

    // Page dots just above nav buttons
    const dotY = navY - btnH / 2 - (compact ? 10 : 12);
    const dotSpacing = 20;
    const startDotX = w / 2 - ((this.dotIndicators.length - 1) * dotSpacing) / 2;
    for (let i = 0; i < this.dotIndicators.length; i++) {
      this.dotIndicators[i]
        .setPosition(startDotX + i * dotSpacing, dotY)
        .setRadius(i === this.panelIdx ? 6.5 : 4.5)
        .setFillStyle(i === this.panelIdx ? 0xfde047 : 0x475569);
    }

    // Controls hint
    this.hintTxt
      .setPosition(w / 2, h - (compact ? 11 : 14))
      .setFontSize(compact ? 8.5 : 10.5)
      .setText(
        'A / RIGHT   NEXT PAGE      B / LEFT   PREVIOUS PAGE      Y   SUMMARY'
      );
  }

  public update(): void {
    const inp = inputManager.poll();
    if (this.transitionLock || !inp.gamepadConnected) return;
    if (inp.comboJustPressed === 2) { this.proceedToSummary(); return; }
    if (inp.confirmJustPressed || inp.rightJustPressed) {
      this.advancePanel();
    } else if (inp.leftJustPressed) {
      this.previousPanel();
    } else if (inp.backJustPressed) {
      if (this.panelIdx > 0) {
        this.previousPanel();
      }
    }
  }
}
