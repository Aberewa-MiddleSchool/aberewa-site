import { GuideScene } from './scenes/GuideScene';
import { EndingComicScene } from './scenes/EndingComicScene';
import Phaser from 'phaser';
import { ANKHARA_FIGHTER_ID, HOLLY_FIGHTER_ID, TOTAL_FIGHTS } from './data';
import { applyHiDpiCamera, installHiDpiTextPatch, updateActiveDpr } from './display';
import { SplashScene } from './scenes/SplashScene';
import { BootScene } from './scenes/BootScene';
import { EndingScene } from './scenes/EndingScene';
import { FightScene } from './scenes/FightScene';
import { MenuScene } from './scenes/MenuScene';
import { Difficulty } from './types';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const renderer = game.renderer as unknown as {
    renderNodes?: { getNode?: (name: string) => any };
  };
  const nodes = renderer?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx: unknown, go: any, el: unknown) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

function bootGame(): void {
  installHiDpiTextPatch();

  const dpr = updateActiveDpr();
  const cssW = Math.max(1, Math.floor(window.innerWidth));
  const cssH = Math.max(1, Math.floor(window.innerHeight));

  const config: Phaser.Types.Core.GameConfig = {
    type: Phaser.AUTO,
    parent: 'game-root',
    input: {keyboard:false, mouse:false, touch:false, gamepad:false},
    width: Math.round(cssW * dpr),
    height: Math.round(cssH * dpr),
    backgroundColor: '#090611',
    scale: {
      mode: Phaser.Scale.NONE,
      autoCenter: Phaser.Scale.NO_CENTER,
      zoom: 1 / dpr,
    },
    render: {
      antialias: true,
      roundPixels: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [BootScene, SplashScene, MenuScene, FightScene, EndingComicScene, EndingScene, GuideScene],
  };

  const game = new Phaser.Game(config);

  const syncHiDpiSize = (): void => {
    if (!game.isBooted || !game.scale || !game.canvas) return;
    const nextDpr = updateActiveDpr();
    const nextCssW = Math.max(1, Math.floor(window.innerWidth));
    const nextCssH = Math.max(1, Math.floor(window.innerHeight));
    const physW = Math.round(nextCssW * nextDpr);
    const physH = Math.round(nextCssH * nextDpr);
    if (
      game.scale.width !== physW ||
      game.scale.height !== physH ||
      Math.abs(game.scale.zoom - 1 / nextDpr) > 0.0001
    ) {
      game.scale.setZoom(1 / nextDpr);
      game.scale.resize(physW, physH);
    }
    game.canvas.style.width = `${nextCssW}px`;
    game.canvas.style.height = `${nextCssH}px`;
    game.scale.updateBounds();
    for (const sc of game.scene.getScenes(true)) {
      applyHiDpiCamera(sc);
    }
  };

  // Handle HiDPI viewport resizes and WebGL context loss/restoration gracefully
  game.events.once('ready', () => {
    syncHiDpiSize();
    window.addEventListener('resize', syncHiDpiSize);
    window.visualViewport?.addEventListener('resize', syncHiDpiSize);
    const canvas = game.canvas;
    if (canvas) {
      canvas.addEventListener('webglcontextlost', (e) => {
        e.preventDefault();
      });
      canvas.addEventListener('webglcontextrestored', () => {
        syncHiDpiSize();
      });
    }
  });

  // Expose typed window.game handle for deterministic playtesting
  window.game = {
    state: {
      screen: 'title',
      score: 0,
      lives: 2,
      fightNumber: 1,
      totalFights: TOTAL_FIGHTS,
      wins: 0,
      losses: 0,
      difficulty: 'normal',
      player: null,
      enemy: null,
    },
    sim(seconds: number): void {
      const fight = game.scene.getScene('FightScene') as FightScene | undefined;
      if (fight && fight.scene.isActive()) {
        const steps = Math.max(1, Math.round(seconds * 60));
        for (let i = 0; i < steps; i++) {
          fight.stepSimulation(1 / 60);
        }
      }
    },
    pause(): void {
      game.loop.sleep();
    },
    resume(): void {
      game.loop.wake();
    },
    startQuickMatch(fighterId = 1, difficulty: Difficulty = 'normal'): void {
      game.scene.stop('SplashScene');
      game.scene.stop('GuideScene');
      game.scene.stop('EndingComicScene');
      game.scene.stop('MenuScene');
      game.scene.stop('EndingScene');
      const run = {
        playerFighterId: fighterId,
        gameMode: 'arcade' as const,
        difficulty,
        seriesMode: 'auto' as const,
        fightIndex: 0,
        wins: 0,
        losses: 0,
        totalKicksLanded: 0,
        totalBlocks: 0,
        finalChallengerId: fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID,
      };
      game.scene.start('FightScene', { run });
    },
    jumpToStage(stageId: number, fighterId = 1): void {
      const idx = Math.max(0, Math.min(25, Math.floor(stageId) - 1));
      game.scene.stop('SplashScene');
      game.scene.stop('GuideScene');
      game.scene.stop('EndingComicScene');
      game.scene.stop('MenuScene');
      game.scene.stop('EndingScene');
      game.scene.start('FightScene', {
        run: {
          playerFighterId: fighterId,
          gameMode: 'arcade',
          difficulty: 'normal',
          seriesMode: 'auto',
          fightIndex: idx,
          wins: idx,
          losses: 0,
          totalKicksLanded: idx * 10,
          totalBlocks: 0,
          finalChallengerId: fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID,
        },
      });
    },
    jumpToFinalBoss(fighterId = 1): void {
      game.scene.stop('SplashScene');
      game.scene.stop('GuideScene');
      game.scene.stop('EndingComicScene');
      game.scene.stop('MenuScene');
      game.scene.stop('EndingScene');
      game.scene.start('FightScene', {
        run: {
          playerFighterId: fighterId,
          gameMode: 'arcade',
          difficulty: 'normal',
          seriesMode: 'auto',
          fightIndex: TOTAL_FIGHTS - 1,
          wins: TOTAL_FIGHTS - 1,
          losses: 0,
          totalKicksLanded: (TOTAL_FIGHTS - 1) * 10,
          totalBlocks: 0,
          finalChallengerId: fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID,
        },
      });
    },
    jumpToEnding(fighterId = 1, finalChallengerId?: number, wins?: number, losses?: number): void {
      game.scene.stop('SplashScene');
      game.scene.stop('GuideScene');
      game.scene.stop('EndingComicScene');
      game.scene.stop('MenuScene');
      game.scene.stop('FightScene');
      game.scene.start('EndingScene', {
        run: {
          playerFighterId: fighterId,
          gameMode: 'arcade',
          difficulty: 'normal',
          seriesMode: 'auto',
          fightIndex: TOTAL_FIGHTS,
          wins: wins ?? TOTAL_FIGHTS,
          losses: losses ?? 2,
          totalKicksLanded: TOTAL_FIGHTS * 10,
          totalBlocks: 0,
          finalChallengerId:
            finalChallengerId ?? (fighterId === ANKHARA_FIGHTER_ID ? HOLLY_FIGHTER_ID : ANKHARA_FIGHTER_ID),
        },
      });
    },
  };
}

// Wait for curated offline fonts before booting canvas text
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(bootGame).catch(bootGame);
} else {
  bootGame();
}
