import Phaser from 'phaser';

let activeDpr = computeDpr();
let textPatchInstalled = false;

function computeDpr(): number {
  const raw = typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1;
  return Math.min(Math.max(raw, 1), 2);
}

export function getActiveDpr(): number {
  return activeDpr;
}

export function updateActiveDpr(): number {
  activeDpr = computeDpr();
  return activeDpr;
}

export function getLogicalSize(scene: Phaser.Scene): { width: number; height: number; dpr: number } {
  const dpr = activeDpr;
  return {
    width: scene.scale.width / dpr,
    height: scene.scale.height / dpr,
    dpr,
  };
}

export function getLogicalSizeFromResize(size: Phaser.Structs.Size): { width: number; height: number } {
  const dpr = activeDpr;
  return {
    width: size.width / dpr,
    height: size.height / dpr,
  };
}

export function applyHiDpiCamera(scene: Phaser.Scene): void {
  const cam = scene.cameras?.main;
  if (!cam) return;
  cam.setOrigin(0, 0);
  cam.setZoom(activeDpr);
}

/**
 * Ensures all Phaser.GameObjects.Text instances default to crisp HiDPI backing
 * resolution (>= 2x) so HUD labels, titles, and speech bubbles stay razor-sharp.
 */
export function installHiDpiTextPatch(): void {
  if (textPatchInstalled) return;
  textPatchInstalled = true;
  const proto = Phaser.GameObjects.GameObjectFactory.prototype as unknown as {
    text: (
      x: number,
      y: number,
      text: string | string[],
      style?: Phaser.Types.GameObjects.Text.TextStyle
    ) => Phaser.GameObjects.Text;
  };
  const origText = proto.text;
  proto.text = function (
    this: Phaser.GameObjects.GameObjectFactory,
    x: number,
    y: number,
    text: string | string[],
    style?: Phaser.Types.GameObjects.Text.TextStyle
  ): Phaser.GameObjects.Text {
    const res = Math.max(activeDpr, 2);
    const mergedStyle: Phaser.Types.GameObjects.Text.TextStyle = style
      ? style.resolution !== undefined
        ? style
        : { ...style, resolution: res }
      : { resolution: res };
    return origText.call(this, x, y, text, mergedStyle);
  };
}
