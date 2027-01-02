import Phaser from 'phaser';
import { audio } from '../audio';
import { applyHiDpiCamera, getLogicalSize } from '../display';
import { inputManager } from '../input';

const ART = 'castle_threshold';
const TRACK = 'threshold';
const INK = 'splash_masthead';
const HAZE = 'splash_haze';

export class SplashScene extends Phaser.Scene {
  private backdrop!: Phaser.GameObjects.Image;
  private foreground!: Phaser.GameObjects.Container;
  private prompt!: Phaser.GameObjects.Text;
  private music?: Phaser.Sound.BaseSound;
  private entering = false;

  constructor() {
    super({ key: 'SplashScene' });
  }

  public preload(): void {
    if (!this.textures.exists(ART)) this.load.image(ART, 'assets/splash.webp');
    // Only use a preloaded title cue. The original game soundtrack begins at the menu.
  }

  public create(): void {
    this.entering = false;
    inputManager.resetEdges();
    if (window.game) window.game.state.screen = 'title';

    // The cover has its own controller prompt. Restore the in-game connection
    // notice on exit so unplugging a controller during play still pauses.
    const gate = document.getElementById('controller');
    gate?.style.setProperty('display', 'none', 'important');
    this.cameras.main.setBackgroundColor('#080710');
    this.backdrop = this.add.image(0, 0, this.textures.exists(ART) ? ART : 'stage_12');

    this.foreground = this.add.container(0, 0);
    this.createAtmosphere();
    this.drawTitle();
    const masthead = this.add.image(315, 301, INK).setScale(0.5);
    const official = this.add.text(315, 69, 'THE OFFICIAL RODA GAME', {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '21px', color: '#fff0bf',
      stroke: '#0e0713', strokeThickness: 5,
    }).setOrigin(0.5).setLetterSpacing(2.2);

    const trim = this.add.graphics();
    trim.lineStyle(2, 0xefbb59, 0.92);
    for (const sign of [-1, 1]) {
      const x = 315 + sign * 187;
      trim.lineBetween(x, 69, x + 41 * sign, 69);
      trim.fillStyle(0xffce59).fillTriangle(x, 64, x, 74, x - sign * 10, 69);
    }
    // Inked ribbon, cut at both ends like a hand-lettered action caption.
    trim.fillStyle(0x05050c, 0.95);
    trim.fillPoints([{x:70,y:534},{x:564,y:521},{x:552,y:593},{x:56,y:606}], true);
    trim.fillStyle(0x8f1526);
    trim.fillPoints([{x:75,y:532},{x:561,y:516},{x:548,y:585},{x:63,y:600}], true);
    trim.fillStyle(0xffcf44);
    trim.fillPoints([{x:71,y:525},{x:558,y:512},{x:540,y:577},{x:61,y:591}], true);
    this.prompt = this.add.text(310, 551, '', {
      fontFamily: 'Bangers, Impact, sans-serif', fontSize: '38px', color: '#180d1e',
    }).setOrigin(0.5).setAngle(-1.6).setLetterSpacing(1.3);
    this.tweens.add({ targets: this.prompt, alpha: 0.76, duration: 840, yoyo: true, repeat: -1, ease: 'Sine.InOut' });

    const rating = this.add.text(155, 651, '17+', {
      fontFamily: 'Bangers, Impact, sans-serif', fontSize: '36px', color: '#fff0c0',
      stroke: '#090611', strokeThickness: 4,
    }).setOrigin(0.5);
    trim.lineStyle(2, 0xffdfa0, 0.85).strokeRect(122, 629, 66, 44);
    const notice = this.add.text(204, 651, 'BLOODY VIOLENCE  •  OCCULT HORROR', {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '16px', color: '#fff0d5',
      stroke: '#090611', strokeThickness: 5,
    }).setOrigin(0, 0.5);
    this.foreground.add([masthead, trim, official, this.prompt, rating, notice]);

    this.layout();
    this.scale.on('resize', this.layout, this);
    this.events.once('shutdown', () => {
      this.entering = true;
      this.stopTrack();
      gate?.style.removeProperty('display');
      this.scale.off('resize', this.layout, this);
    });

    this.startTrack();
    inputManager.onFirstGesture(() => {
      if (this.entering) return;
      const context = (this.sound as Phaser.Sound.WebAudioSoundManager).context;
      if (context?.state === 'suspended') void context.resume().catch(() => {});
      this.startTrack();
    });
  }

  private startTrack(): void {
    if (this.entering || audio.muted || this.music?.isPlaying || !this.cache.audio.exists(TRACK)) return;
    this.music ??= this.sound.add(TRACK, { loop: true, volume: 0.34 });
    this.music.play();
  }

  private stopTrack(): void {
    this.music?.stop();
    this.music?.destroy();
    this.music = undefined;
  }

  private layout(): void {
    applyHiDpiCamera(this);
    const { width, height } = getLogicalSize(this);
    const scale = Math.min(width / 1280, height / 720);
    this.foreground.setPosition((width - 1280 * scale) / 2, (height - 720 * scale) / 2).setScale(scale);
    this.backdrop.setPosition(width / 2, height / 2)
      .setScale(Math.max(width / this.backdrop.width, height / this.backdrop.height));
  }

  private createAtmosphere(): void {
    if (!this.textures.exists(HAZE)) {
      const texture = this.textures.createCanvas(HAZE, 192, 192);
      if (texture) {
        const c = texture.getContext();
        const fade = c.createRadialGradient(96, 96, 0, 96, 96, 96);
        fade.addColorStop(0, '#ffffff');
        fade.addColorStop(0.55, 'rgba(255,255,255,0.24)');
        fade.addColorStop(1, 'rgba(255,255,255,0)');
        c.fillStyle = fade;
        c.fillRect(0, 0, 192, 192);
        texture.refresh();
      }
    }
    for (let i = 0; i < 6; i++) {
      const fog = this.add.image(140 + i * 200, 645 - (i % 3) * 41, HAZE)
        .setDisplaySize(600, 112 + i * 9).setTint(i % 2 ? 0x6de9c1 : 0xb399dd).setAlpha(0.105);
      this.foreground.add(fog);
      this.tweens.add({
        targets: fog, x: fog.x + (i % 2 ? 99 : -95), y: fog.y - 20, alpha: 0.04,
        duration: 7200 + i * 620, yoyo: true, repeat: -1, ease: 'Sine.InOut',
      });
    }
    for (let i = 0; i < 34; i++) {
      const x = Phaser.Math.Between(20, 1260);
      const y = Phaser.Math.Between(60, 700);
      const tint = i % 3 ? 0xffc64c : 0x76ffbe;
      const glow = this.add.image(0, 0, HAZE).setDisplaySize(23, 23).setTint(tint).setAlpha(0.6);
      const point = this.add.circle(0, 0, 1.4 + (i % 3) * 0.25, tint);
      const spark = this.add.container(x, y, [glow, point]).setAlpha(0.21);
      this.foreground.add(spark);
      this.tweens.add({
        targets: spark, x: x + (i % 2 ? 18 : -16), y: y - 26 - i, alpha: 0.88,
        duration: 1650 + (i * 337) % 2460, repeat: -1, yoyo: true, ease: 'Sine.InOut',
      });
    }
  }

  private drawTitle(): void {
    if (this.textures.exists(INK)) return;
    const texture = this.textures.createCanvas(INK, 1240, 856);
    if (!texture) return;
    const ctx = texture.getContext();
    ctx.scale(2, 2);
    ctx.translate(308, 204);
    ctx.rotate(-0.088);
    ctx.font = '224px Bangers, Impact, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.lineJoin = 'round';
    const letter = (word: string, y: number, width: number, height: number) => {
      ctx.save();
      ctx.translate(0, y);
      const metrics = ctx.measureText(word);
      ctx.scale(width / metrics.width, height / metrics.actualBoundingBoxAscent);
      const gold = ctx.createLinearGradient(0, -metrics.actualBoundingBoxAscent, 0, 0);
      gold.addColorStop(0, '#fff0a0');
      gold.addColorStop(0.22, '#ffd93c');
      gold.addColorStop(0.65, '#ffbb1a');
      gold.addColorStop(1, '#f07e10');
      ctx.lineWidth = 23;
      ctx.strokeStyle = '#0c0510';
      ctx.strokeText(word, 4, 18);
      ctx.lineWidth = 11;
      ctx.strokeStyle = '#d42525';
      ctx.strokeText(word, 4, 15);
      ctx.fillStyle = '#ba1326';
      ctx.fillText(word, 4, 14);
      ctx.lineWidth = 10;
      ctx.strokeStyle = '#160818';
      ctx.strokeText(word, 0, 0);
      ctx.fillStyle = gold;
      ctx.fillText(word, 0, 0);
      ctx.restore();
    };
    letter('DARK', -9, 446, 153);
    letter('RODA', 160, 515, 168);

    // Sparse flecks and parallel dry-brush streaks stay inside the letter forms.
    ctx.globalCompositeOperation = 'source-atop';
    ctx.fillStyle = 'rgba(37, 8, 14, 0.45)';
    let seed = 1943;
    const random = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    ctx.transform(1, -0.32, 0, 1, 0, 0);
    for (let i = 0; i < 1420; i++) {
      ctx.fillRect(random() * 550 - 275, random() * 510 - 255, 0.75 + random() ** 8 * 13, 0.45 + random());
    }
    texture.refresh();
  }

  public update(): void {
    if (this.entering) return;
    const pad = inputManager.poll();
    const prompt = pad.gamepadConnected ? 'PRESS A OR START' : 'CONNECT AN XBOX OR LOGITECH CONTROLLER';
    if (this.prompt.text !== prompt) {
      this.prompt.setText(prompt).setScale(Math.min(1, 430 / this.prompt.width));
    }
    if (pad.gamepadConnected && pad.confirmJustPressed) {
      this.entering = true;
      this.stopTrack();
      inputManager.resetEdges();
      this.scene.start('MenuScene');
    }
  }
}
