import Phaser from 'phaser';
import {
  AMBER_CARTWHEEL_CELL_H,
  AMBER_CARTWHEEL_CELL_W,
  ANKHARA_CELL_SIZE,
  FIGHTERS,
  getCustomMoveFolder,
  getWinterAtlasPrefix,
  HOLLY_CELL_SIZE,
  isAnkhara,
  isCustomMoveFighter,
  isKeisha,
  isWinterTwin,
  KEISHA_CELL_SIZE,
  SIGNATURE_KICK_LIST,
} from '../data';
import { applyHiDpiCamera, getLogicalSize } from '../display';
import { inputManager } from '../input';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  public preload(): void {
    applyHiDpiCamera(this);
    const { width: w, height: h } = getLogicalSize(this);

    const bg = this.add.rectangle(w / 2, h / 2, w, h, 0x090611);
    const title = this.add
      .text(w / 2, h / 2 - 48, 'DARK RODA', {
        fontFamily: 'Bangers, Georgia, serif',
        fontSize: '56px',
        color: '#fde047',
        stroke: '#090611',
        strokeThickness: 8,
      })
      .setOrigin(0.5);

    const barW = Math.min(420, w * 0.7);
    const barBg = this.add.rectangle(w / 2, h / 2 + 16, barW, 20, 0x1e1b2e).setStrokeStyle(3, 0x090611);
    const barFill = this.add.rectangle(w / 2 - barW / 2 + 3, h / 2 + 16, 4, 14, 0xfde047).setOrigin(0, 0.5);
    const pctText = this.add
      .text(w / 2, h / 2 + 48, 'INKING ISSUES... 0%', {
        fontFamily: 'ChakraPetch, sans-serif',
        fontSize: '14px',
        color: '#fef3c7',
      })
      .setOrigin(0.5);

    this.load.on('progress', (val: number) => {
      barFill.width = Math.max(4, (barW - 6) * val);
      pctText.setText(`INKING ISSUES... ${Math.round(val * 100)}%`);
    });

    this.load.on('complete', () => {
      bg.destroy();
      title.destroy();
      barBg.destroy();
      barFill.destroy();
      pctText.destroy();
    });

    // Load all fighter base spritesheets for MenuScene & FightScene.
    for (const f of FIGHTERS) {
      for (const name of ['angola','ginga']) {
        this.load.spritesheet(name + '_' + f.id, 'assets/' + name + '/' + f.id + '.webp', {frameWidth:256, frameHeight:256});
      }
      if (isKeisha(f.id)) {
        this.load.spritesheet(f.key, 'assets/sprites/keisha/keisha_move.webp', {
          frameWidth: KEISHA_CELL_SIZE,
          frameHeight: KEISHA_CELL_SIZE,
        });
      } else if (isCustomMoveFighter(f.id)) {
        const folder = getCustomMoveFolder(f.id);
        this.load.spritesheet(f.key, `assets/sprites/${folder}/${folder}_move.webp`, {
          frameWidth: 256,
          frameHeight: 256,
        });
      } else if (isWinterTwin(f.id)) {
        const prefix = getWinterAtlasPrefix(f.id);
        this.load.spritesheet(f.key, `assets/sprites/${prefix}/${prefix}_guard.webp`, {
          frameWidth: HOLLY_CELL_SIZE,
          frameHeight: HOLLY_CELL_SIZE,
        });
      } else if (isAnkhara(f.id)) {
        this.load.spritesheet(f.key, 'assets/sprites/ankhara/ankhara_guard.webp', {
          frameWidth: ANKHARA_CELL_SIZE,
          frameHeight: ANKHARA_CELL_SIZE,
        });
      } else {
        this.load.spritesheet(f.key, `assets/sprites/${f.key}.webp`, {
          frameWidth: 256,
          frameHeight: 256,
        });
      }
    }
    this.load.spritesheet('ankhara_kick', 'assets/sprites/ankhara/ankhara_kick.webp', {
      frameWidth: ANKHARA_CELL_SIZE,
      frameHeight: ANKHARA_CELL_SIZE,
    });
    this.load.spritesheet('fighter_06_kick', 'assets/sprites/fighter_06_kick.webp', {
      frameWidth: 256,
      frameHeight: 256,
    });
    for (const sig of SIGNATURE_KICK_LIST) {
      this.load.spritesheet(sig.textureKey, sig.assetPath, {
        frameWidth: sig.cellWidth,
        frameHeight: sig.cellHeight,
      });
    }
    this.load.spritesheet('fighter_08_cartwheel', 'assets/sprites/fighter_08_cartwheel.webp', {
      frameWidth: AMBER_CARTWHEEL_CELL_W,
      frameHeight: AMBER_CARTWHEEL_CELL_H,
    });
    for (const key of ['holly_spin_a', 'holly_spin_b']) {
      this.load.spritesheet(key, `assets/sprites/holly/${key}.webp`, {
        frameWidth: HOLLY_CELL_SIZE,
        frameHeight: HOLLY_CELL_SIZE,
      });
    }
    for (const key of ['ivory_spin_a', 'ivory_spin_b']) {
      this.load.spritesheet(key, `assets/sprites/ivory/${key}.webp`, {
        frameWidth: HOLLY_CELL_SIZE,
        frameHeight: HOLLY_CELL_SIZE,
      });
    }
    this.load.spritesheet('fighter_01_actions', 'assets/sprites/fighter_01_actions.webp', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.spritesheet('fighter_01_walk', 'assets/sprites/fighter_01_walk.webp', {
      frameWidth: 256,
      frameHeight: 256,
    });

    // Load animated blood spitting & splatter VFX atlas (4x2 grid of 256x256 frames)
    this.load.spritesheet('blood_splatter', 'assets/sprites/blood_splatter.webp', {
      frameWidth: 256,
      frameHeight: 256,
    });

    // Load Stage 1 (first fight) and Stage 12 (menu/ending backdrop) upfront for fast boot;
    // Other stages (including Stage 15: Keisha's Living Room) load seamlessly on demand in FightScene.
    this.load.image('stage_01', 'assets/backgrounds/stage_01.webp');
    this.load.image('stage_12', 'assets/backgrounds/stage_12.webp');

    // Load seamless horizontally-tiling close castle corridor wall & grounded stone floor
    this.load.image('castle_wall_tile', 'assets/backgrounds/castle_wall_tile.webp');
    this.load.image('castle_floor_tile', 'assets/backgrounds/castle_floor_tile.webp');

    // Load glowing green-eyed skull HUD emblem + shared stage props
    this.load.image('hud_skull', 'assets/sprites/hud_skull.webp');
    this.load.image('spooky_rug', 'assets/sprites/spooky_rug.webp');
    // Preload Stage 1's dedicated animated prop atlas (stages 2..14 load on demand)
    this.load.spritesheet('stage_01_anim', 'assets/sprites/stage_atlas/stage_01_anim.webp', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('atlas_mist_real', 'assets/sprites/stage_atlas/mist_realistic_4x2.webp', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('atlas_wisp_real', 'assets/sprites/stage_atlas/snow_wisp_realistic_4x2.webp', {
      frameWidth: 512,
      frameHeight: 512,
    });

    // Load BGM, kung-fu kick SFX, and Skull Announcer voiceovers
    this.load.audio('bgm', 'assets/audio/halloween_horror_bgm.mp3');
    this.load.audio('bgm_frosted', 'assets/audio/frosted_hiphop_bgm.mp3');
    this.load.audio('bgm_gothic', 'assets/audio/gothic_hiphop_bgm.mp3');
    this.load.audio('bgm_steampunk', 'assets/audio/steampunk_hiphop_bgm.mp3');
    this.load.audio('crunch_hit', 'assets/audio/crunch_hit.wav');
    this.load.audio('kungfu_kick_1', 'assets/audio/kungfu_kick_1.wav');
    this.load.audio('kungfu_kick_2', 'assets/audio/kungfu_kick_2.wav');
    this.load.audio('kungfu_kick_3', 'assets/audio/kungfu_kick_3.wav');
    this.load.audio('kick_whoosh', 'assets/audio/kick_whoosh.wav');
    this.load.audio('electric_zap', 'assets/audio/electric_zap.wav');
    this.load.audio('knockdown_thud', 'assets/audio/knockdown_thud.wav');
    this.load.audio('jump', 'assets/audio/jump.wav');
    this.load.audio('menu_move', 'assets/audio/menu_move.wav');
    this.load.audio('menu_confirm', 'assets/audio/menu_confirm.wav');
    this.load.audio('ko_gong', 'assets/audio/ko_gong.wav');
    this.load.audio('victory_fanfare', 'assets/audio/victory_fanfare.wav');
    this.load.audio('skull_intro', 'assets/audio/skull_intro.mp3');
    this.load.audio('ivory_chute_giratorio', 'assets/audio/ivory_chute_giratorio.mp3');
    this.load.audio('ivory_snow_wind', 'assets/audio/ivory_snow_wind.wav');
    for (const f of FIGHTERS) {
      const num = String(f.id).padStart(2, '0');
      this.load.audio(`skull_win_${num}`, `assets/audio/skull_win_${num}.mp3`);
    }
  }

  public create(): void {
    inputManager.init();
    this.scene.start('SplashScene');
  }
}
