import Phaser from 'phaser';
import {
  FIGHTERS, STAGES, FIGHTER_HOME_STAGE_ID, FIGHTER_STORIES,
  getFighterComboStyle, TOTAL_FIGHTS,
} from '../data';
import { inputManager } from '../input';
import { applyHiDpiCamera, getLogicalSize } from '../display';

const TABS = ['THE STORY', 'FIGHTERS', 'MOVES', 'CONTROLS', 'THE CASTLE', 'OPTIONS'];
const TECHNIQUES = ['Meia-lua', 'Rasteira', 'Chibata', 'Martelo'];

/** The single campaign's controller-operated field guide and fighter dossiers. */
export class GuideScene extends Phaser.Scene {
  private tab = 0;
  private fighterIndex = 0;
  private scrollY = 0;
  private maxScroll = 0;
  private artwork!: Phaser.GameObjects.Graphics;
  private title!: Phaser.GameObjects.Text;
  private tabs!: Phaser.GameObjects.Text[];
  private sectionTitle!: Phaser.GameObjects.Text;
  private body!: Phaser.GameObjects.Text;
  private footer!: Phaser.GameObjects.Text;
  private scrollHint!: Phaser.GameObjects.Text;
  private portrait!: Phaser.GameObjects.Sprite;
  private portraitCaption!: Phaser.GameObjects.Text;
  private portraitName!: Phaser.GameObjects.Text;
  private maskShape!: Phaser.GameObjects.Graphics;
  private contentTop = 0;
  private contentHeight = 0;
  private closing = false;

  constructor() { super({ key: 'GuideScene' }); }

  public init(data?: { fighterId?: number }): void {
    this.fighterIndex = Math.max(0, FIGHTERS.findIndex(f => f.id === data?.fighterId));
    this.tab = 0;
    this.scrollY = 0;
    this.closing = false;
  }

  public create(): void {
    this.cameras.main.setBackgroundColor('#0c0913');
    this.artwork = this.add.graphics();
    this.title = this.add.text(0, 0, 'THE RODA FIELD GUIDE', {
      fontFamily: 'Bangers, Impact, sans-serif', fontSize: '34px', color: '#ffd663',
    });
    this.tabs = TABS.map(label => this.add.text(0, 0, label, {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '14px', color: '#d5cbdc',
    }).setOrigin(0.5));
    this.sectionTitle = this.add.text(0, 0, '', {
      fontFamily: 'Bangers, Impact, sans-serif', fontSize: '30px', color: '#ffdc78',
    });
    this.body = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '18px', color: '#f2e9e2',
      lineSpacing: 8, padding: { right: 8, bottom: 18 },
    });
    this.maskShape = this.add.graphics().setVisible(false);
    this.body.setMask(this.maskShape.createGeometryMask());
    const fighter = FIGHTERS[this.fighterIndex];
    this.portrait = this.add.sprite(0, 0, 'ginga_' + fighter.id, 0).setOrigin(0.5, 240 / 256);
    this.portraitName = this.add.text(0, 0, '', {
      fontFamily: 'Bangers, Impact, sans-serif', fontSize: '30px', color: '#ffffff', align: 'center',
    }).setOrigin(0.5, 0);
    this.portraitCaption = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '14px', color: '#d8c9de', align: 'center', lineSpacing: 4,
    }).setOrigin(0.5, 0);
    this.footer = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '13px', color: '#f3dfa7', align: 'center',
    }).setOrigin(0.5);
    this.scrollHint = this.add.text(0, 0, '', {
      fontFamily: 'ChakraPetch, sans-serif', fontSize: '12px', color: '#d5b9e5', align: 'right',
    }).setOrigin(1, 0.5);
    inputManager.resetEdges();
    this.scale.on('resize', this.layout, this);
    this.events.once('shutdown', () => this.scale.off('resize', this.layout, this));
    this.layout();
  }

  private voicesEnabled(): boolean {
    try { return localStorage.getItem('roda_fighter_voices') !== 'off'; } catch { return true; }
  }

  private toggleVoices(): void {
    try { localStorage.setItem('roda_fighter_voices', this.voicesEnabled() ? 'off' : 'on'); } catch { /* Private browsing may disable storage. */ }
    this.layout();
  }

  private bodyCopy(): { heading: string; text: string } {
    const f = FIGHTERS[this.fighterIndex];
    const story = FIGHTER_STORIES[f.id];
    const home = STAGES.find(s => s.id === FIGHTER_HOME_STAGE_ID[f.id]);
    if (this.tab === 0) return {
      heading: 'MIDNIGHT. ONE CASTLE. ONE RODA.',
      text: `Mestre Ankhara's summons pulls ${FIGHTERS.length} women from different places and eras into a castle caught at midnight. Its doors open to a game of questions, feints and answers. Every rival has a piece of the truth.\n\nKeisha Ellis follows the broken rhythm from Toledo, Ohio. The castle's memory has reached her living room. She has to bring the women together before the spell makes them permanent inhabitants.\n\nChoose any fighter and carry her story through the same ${TOTAL_FIGHTS}-bout journey. Her identity, techniques and reasons for entering the roda follow her into the confrontation with the Mestre.\n\nTHE ANGOLA FOUNDATION\nGinga keeps the body in motion. Negativa brings the game close to the floor. Rolê carries a low escape into a new angle. Finta invites a false answer, opening the way for a counter.\n\nThis supernatural fighting game pairs those foundations with fantasy powers. Pay attention to distance, rhythm and the other woman's intention. The circle is a conversation.`,
    };
    if (this.tab === 1) return {
      heading: f.name + '  /  ' + String(this.fighterIndex + 1).padStart(2, '0') + ' OF ' + FIGHTERS.length,
      text: `${f.title}\n${story?.age ? 'Age ' + story.age + '  •  ' : ''}${home?.name ?? 'The castle roda'}\n\n${f.bio}\n\nHER PLACE IN THE STORY\n${story?.role ?? 'A summoned capoeirista seeking a way through the haunted castle.'}\n\nWHAT SHE WANTS\n${story?.goal ?? 'Free the women trapped inside the castle.'}\n\nWHAT SHE KNOWS\n${story?.clue ?? 'The curse responds to the rhythm of the roda.'}\n\nWHAT SHE HIDES\n${story?.secret ?? 'The castle has found something from her past.'}\n\nHER SIGNATURE\n${f.kickName}\n\nLB / RB opens the previous or next fighter's dossier.`,
    };
    if (this.tab === 2) {
      const buttons = ['B', 'X', 'Y', 'RB'];
      const combos = buttons.map((button, index) => {
        const style = getFighterComboStyle(f.id, index);
        const route = style.rowByStep?.map(row => TECHNIQUES[row] ?? 'Kick').join(' → ');
        const duration = style.stepDurations.reduce((sum, seconds) => sum + seconds, 0).toFixed(2);
        const damage = style.stepDamages.reduce((sum, value) => sum + value, 0);
        return `${button}  ${style.name}\n${route ?? 'Three linked strikes'}\n${duration}s sequence  •  up to ${damage}% damage before stage effects`;
      }).join('\n\n');
      return {
        heading: f.name + '  /  MOVE LIST',
        text: `A  ${f.kickName}\nHer individual signature power move.\n\n${combos}\n\nDEFENSE INTO ATTACK\nDOWN lowers you into negativa. LB performs an esquiva. DOWN + LB flows into a low rolê. LT makes a finta.\n\nA clean dodge of an incoming strike opens a short counter opportunity. Press A or a combo button promptly to answer before it closes. You still have to be close enough to hit.\n\nHigh attacks can pass over low positions. A low sweep still threatens a crouching opponent. Use distance and esquiva to vary your answer.\n\nLB / RB changes the fighter whose moves you are reading.`,
      };
    }
    if (this.tab === 3) return {
      heading: 'XBOX & LOGITECH CONTROLLERS',
      text: `D-PAD / LEFT STICK\nLeft and right move through the ginga. Up jumps. Down enters the low negativa.\n\nA\nConfirm a selection or perform the selected fighter's signature power move.\n\nB / X / Y / RB\nFour fighter-specific three-strike combinations. See MOVES for the selected fighter's exact list.\n\nLB\nEsquiva. Combine with DOWN for a grounded rolê. Hold left or right as you press LB to choose your travel direction.\n\nLT\nFinta. Draw a reaction with a short false entry. Follow up with movement or an attack.\n\nSTART\nPause during any fight. Resume, change fighter, or return to character select. Changing fighter preserves health, position, round score and castle progress.\n\nCHARACTER SELECT\nD-pad chooses fighters and settings. LB / RB turns roster pages. A / Start begins the campaign. X opens this guide.\n\nCONNECTION\nThe game pauses if the controller disconnects. Reconnect an Xbox or Logitech pad, then confirm Resume. Logitech XInput and DirectInput mappings are supported.`,
    };
    if (this.tab === 4) return {
      heading: `${TOTAL_FIGHTS} BOUTS THROUGH THE CASTLE`,
      text: `ONE MAIN CAMPAIGN\nAll ${FIGHTERS.length} fighters can enter the same castle journey. Choose your difficulty and round format in character select.\n\nROUND FORMATS\nAuto increases from Best of 3 to Best of 5, 7 and 9 as you climb. Fixed Best of 3, 5, 7, 9 and 31 options keep the same format throughout the campaign. Best of 31 requires 16 round wins.\n\nTHE CASTLE HALLS\n${STAGES.map((s, i) => String(i + 1).padStart(2, '0') + '  ' + s.name).join('\n')}\n\nEvery hall belongs to the same haunted castle journey. The final roda settles the curse and leads into a comic epilogue.\n\nCHANGING FIGHTER\nOpen Pause at any point in a bout and choose Change Fighter. Your new fighter inherits the current health and position. The opponent and story progress continue.`,
    };
    return {
      heading: 'THE OFFICIAL RODA GAME',
      text: `DARK RODA\n${FIGHTERS.length} adult women. One supernatural Capoeira Angola campaign.\n\n17+\nBloody violence, occult horror, supernatural peril and unsettling imagery. This age guidance is supplied by the creator.\n\nFIGHTER VOICES  ${this.voicesEnabled() ? 'ON' : 'OFF'}\nPress A to turn the fighter dialogue on or off. This preference is saved in this browser. The skull announcer, music and game effects retain their own behavior.\n\nART & AUDIO\nCharacter art, stages, music and effects come from the creator's Dark RODA game materials. Additional movement art and dialogue support the official edition.\n\nGAME ENGINE\nPhaser. Engine and asset license notices are supplied with the game package.\n\nOFFLINE PLAY\nUse the official launch page's Download offline ZIP button. Extract the complete package and open Play RODA.html. Connect your controller before entering the castle.`,
    };
  }

  private layout(): void {
    if (!this.body) return;
    applyHiDpiCamera(this);
    const { width: w, height: h } = getLogicalSize(this);
    const compact = w < 900 || h < 620;
    const margin = Math.max(16, Math.min(34, w * 0.035));
    const top = compact ? 98 : 122;
    const bottom = h - (compact ? 45 : 54);
    const showPortrait = (this.tab === 1 || this.tab === 2) && w >= 680;
    const portraitWidth = showPortrait ? Math.min(275, w * 0.27) : 0;
    const contentX = margin + 24 + portraitWidth;
    const contentW = w - contentX - margin - 24;
    this.artwork.clear();
    this.artwork.fillStyle(0x130d1e).fillRect(0, 0, w, h);
    this.artwork.lineStyle(1, 0x65464a).lineBetween(margin, compact ? 83 : 100, w - margin, compact ? 83 : 100);
    this.artwork.fillStyle(0x1b1327).fillRoundedRect(margin, top, w - margin * 2, bottom - top, 9);
    this.artwork.lineStyle(1, 0x5e3c63).strokeRoundedRect(margin, top, w - margin * 2, bottom - top, 9);
    this.title.setPosition(margin, 15).setFontSize(compact ? 26 : 34);
    const tabY = compact ? 65 : 78;
    const tabW = (w - margin * 2) / TABS.length;
    for (let i = 0; i < this.tabs.length; i++) {
      const cx = margin + tabW * (i + 0.5);
      this.tabs[i].setPosition(cx, tabY).setFontSize(compact ? 11 : 14).setColor(i === this.tab ? '#ffe08a' : '#bbacc9');
      if (i === this.tab) this.artwork.fillStyle(0xe8b23c).fillRoundedRect(cx - tabW * 0.43, tabY + 13, tabW * 0.86, 3, 1);
    }
    const copy = this.bodyCopy();
    this.sectionTitle.setText(copy.heading).setFontSize(compact ? 23 : 29).setPosition(contentX, top + 17);
    this.sectionTitle.setScale(Math.min(1, contentW / Math.max(1, this.sectionTitle.width)));
    this.contentTop = top + (compact ? 58 : 66);
    this.contentHeight = Math.max(60, bottom - this.contentTop - 18);
    this.body.setFontSize(compact ? 15 : 18).setLineSpacing(compact ? 6 : 8).setWordWrapWidth(contentW).setText(copy.text);
    this.maxScroll = Math.max(0, this.body.height - this.contentHeight);
    this.scrollY = Phaser.Math.Clamp(this.scrollY, 0, this.maxScroll);
    this.body.setPosition(contentX, this.contentTop - this.scrollY);
    this.maskShape.clear().fillStyle(0xffffff).fillRect(contentX - 1, this.contentTop, contentW + 2, this.contentHeight);
    const f = FIGHTERS[this.fighterIndex];
    this.portrait.setVisible(showPortrait);
    this.portraitName.setVisible(showPortrait);
    this.portraitCaption.setVisible(showPortrait);
    if (showPortrait) {
      const cx = margin + portraitWidth * 0.5 + 10;
      const lowHeight = Math.min(255, Math.max(130, (bottom - top) * 0.57));
      this.portrait.setPosition(cx, top + 30 + lowHeight).setScale(lowHeight / 185);
      this.portraitName.setText(f.name).setPosition(cx, top + 48 + lowHeight).setFontSize(compact ? 22 : 28);
      this.portraitName.setScale(Math.min(1, (portraitWidth - 18) / Math.max(1, this.portraitName.width)));
      this.portraitCaption.setText(`${f.title}\n\nLB / RB  CHANGE FIGHTER`).setPosition(cx, top + 84 + lowHeight)
        .setFontSize(compact ? 12 : 14).setWordWrapWidth(portraitWidth - 16);
      this.artwork.lineStyle(1, 0x5b385c).lineBetween(contentX - 15, top + 18, contentX - 15, bottom - 18);
    }
    const footer = 'LEFT / RIGHT  TABS     UP / DOWN  SCROLL     B  RETURN' + (this.tab === 5 ? '     A  VOICES' : '');
    this.footer.setText(footer).setFontSize(compact ? 11 : 13).setPosition(w / 2, h - 23);
    this.footer.setScale(Math.min(1, (w - 24) / Math.max(1, this.footer.width)));
    this.scrollHint.setPosition(w - margin - 15, bottom - 9)
      .setText(this.maxScroll > 0 ? (this.scrollY < this.maxScroll ? '▼ MORE' : '▲ TOP') : '');
  }

  private close(): void {
    if (this.closing) return;
    this.closing = true;
    inputManager.resetEdges();
    this.scene.resume('MenuScene');
    this.scene.stop();
  }

  public update(time: number, delta: number): void {
    const input = inputManager.poll();
    if (this.closing || !input.gamepadConnected) return;
    if (input.backJustPressed || input.pauseJustPressed) { this.close(); return; }
    if (input.leftJustPressed || input.rightJustPressed) {
      this.tab = (this.tab + (input.rightJustPressed ? 1 : -1) + TABS.length) % TABS.length;
      this.scrollY = 0;
      this.layout();
    }
    if ((this.tab === 1 || this.tab === 2) && (input.evadeJustPressed || input.comboJustPressed === 3)) {
      this.fighterIndex = (this.fighterIndex + (input.evadeJustPressed ? -1 : 1) + FIGHTERS.length) % FIGHTERS.length;
      this.scrollY = 0;
      this.layout();
    }
    if (this.tab === 5 && input.kickJustPressed) this.toggleVoices();
    if (input.up || input.down) {
      this.scrollY = Phaser.Math.Clamp(this.scrollY + (input.down ? 1 : -1) * Math.min(delta, 40) * 0.42, 0, this.maxScroll);
      this.body.y = this.contentTop - this.scrollY;
      this.scrollHint.setText(this.maxScroll > 0 ? (this.scrollY < this.maxScroll ? '▼ MORE' : '▲ TOP') : '');
    }
    const f = FIGHTERS[this.fighterIndex];
    const key = 'ginga_' + f.id;
    if (this.portrait.visible && this.textures.exists(key)) {
      this.portrait.setTexture(key, Math.floor(time / 390) % 4);
    }
  }
}
