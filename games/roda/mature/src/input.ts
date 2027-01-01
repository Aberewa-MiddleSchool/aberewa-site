export interface InputSnapshot {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  kick: boolean;
  kickJustPressed: boolean;
  jumpJustPressed: boolean;
  upJustPressed: boolean;
  downJustPressed: boolean;
  leftJustPressed: boolean;
  rightJustPressed: boolean;
  confirmJustPressed: boolean;
  backJustPressed: boolean;
  pauseJustPressed: boolean;
  feintJustPressed: boolean;
  evadeJustPressed: boolean; // True on rising edge of LB (Evade dodge/roll)
  comboJustPressed: number; // -1 if none, 0=B, 1=X, 2=Y, 3=RB (4 distinct 3-hit kicking combos)
  gamepadConnected: boolean;
  gamepadName: string;
}

class UnifiedInputManager {
  private prevState = {
    left: false,
    right: false,
    up: false,
    down: false,
    kick: false,
    confirm: false,
    back: false,
    pause: false,
    skill1: false,
    skill2: false,
    skill3: false,
    skill4: false,
    skill5: false,
  };
  private ltHeld = false;
  private initialized = false;
  private onFirstGestureCallbacks: Array<() => void> = [];
  private gestureFired = false;

  public init(): void {
    if (this.initialized) return;
    this.initialized = true;

    window.addEventListener('gamepadconnected', () => this.fireGesture());
  }

  public onFirstGesture(cb: () => void): void {
    if (this.gestureFired) {
      cb();
      return;
    }
    this.onFirstGestureCallbacks.push(cb);
  }

  private fireGesture(): void {
    if (this.gestureFired) return;
    this.gestureFired = true;
    for (const cb of this.onFirstGestureCallbacks) {
      try {
        cb();
      } catch {
        // ignore
      }
    }
    this.onFirstGestureCallbacks = [];
  }

  private readGamepad(): {
    connected: boolean;
    name: string;
    left: boolean;
    right: boolean;
    up: boolean;
    down: boolean;
    a: boolean;
    b: boolean;
    x: boolean;
    y: boolean;
    lb: boolean;
    rb: boolean;
    lt: boolean;
    rt: boolean;
    back: boolean;
    start: boolean;
  } {
    const merged = {
      connected: false,
      name: '',
      left: false,
      right: false,
      up: false,
      down: false,
      a: false,
      b: false,
      x: false,
      y: false,
      lb: false,
      rb: false,
      lt: false,
      rt: false,
      back: false,
      start: false,
    };

    if (typeof navigator === 'undefined' || !navigator.getGamepads) return merged;
    let pads: (Gamepad | null)[] = [];
    try {
      pads = navigator.getGamepads();
    } catch {
      return merged;
    }

    let anyActive = false;

    // Iterate ALL connected gamepads and merge inputs so a phantom/secondary HID device
    // in slot 0 never blocks a real Xbox or Logitech controller in slot 1+.
    for (let i = 0; i < pads.length; i++) {
      const pad = pads[i];
      if (!pad || !pad.connected) continue;

      if (!merged.connected || pad.mapping === 'standard') {
        merged.connected = true;
        if (!merged.name || pad.mapping === 'standard') {
          merged.name = pad.id || 'Controller';
        }
      }

      const btn = (idx: number): boolean => {
        const b = pad.buttons[idx];
        return !!(b && (b.pressed || b.value > 0.45));
      };
      const trigger = (idx: number): boolean => {
        const b = pad.buttons[idx];
        return !!(b && (b.pressed || b.value > 0.3));
      };

      const ax0 = pad.axes[0] ?? 0;
      const ax1 = pad.axes[1] ?? 0;
      const stickDeadzone = 0.26;

      const isNonStandard = pad.mapping !== 'standard';
      const isLogitechDirectInput = isNonStandard &&
        /logitech|046d|dual action|rumblepad|f310|f510|f710/i.test(pad.id || '');
      // Xbox and Logitech XInput use the browser's standard face buttons.
      // Raw Logitech D mode has X/A/B/Y and either paired axes or a POV hat.
      const axes = isLogitechDirectInput && pad.axes.length === 6 ? 4 : 6;
      const hatX = isNonStandard ? (pad.axes[axes] ?? 0) : 0;
      const hatY = isNonStandard ? (pad.axes[axes+1] ?? 0) : 0;
      let dpadUp = btn(12) || hatY < -.5;
      let dpadDown = btn(13) || hatY > .5;
      let dpadLeft = btn(14) || hatX < -.5;
      let dpadRight = btn(15) || hatX > .5;
      if (isNonStandard && pad.axes.length >= 10) {
        const pos = (pad.axes[9] + 1) * 3.5;
        const hat = Math.round(pos);
        if (hat >= 0 && hat < 8 && Math.abs(hat - pos) < .18) {
          dpadUp ||= hat === 7 || hat <= 1;
          dpadRight ||= hat >= 1 && hat <= 3;
          dpadDown ||= hat >= 3 && hat <= 5;
          dpadLeft ||= hat >= 5;
        }
      }
      const pLeft = ax0 < -stickDeadzone || dpadLeft;
      const pRight = ax0 > stickDeadzone || dpadRight;
      const pUp = ax1 < -stickDeadzone || dpadUp;
      const pDown = ax1 > stickDeadzone || dpadDown;

      const pA = isLogitechDirectInput ? btn(1) : btn(0);
      const pB = isLogitechDirectInput ? btn(2) : btn(1);
      const pX = isLogitechDirectInput ? btn(0) : btn(2);
      const pY = btn(3);
      const pLb = btn(4);
      const pRb = btn(5);
      const pLt = trigger(6);
      const pRt = trigger(7);
      const pBack = btn(8);
      const pStart = btn(9);

      if (pLeft) merged.left = true;
      if (pRight) merged.right = true;
      if (pUp) merged.up = true;
      if (pDown) merged.down = true;
      if (pA) merged.a = true;
      if (pB) merged.b = true;
      if (pX) merged.x = true;
      if (pY) merged.y = true;
      if (pLb) merged.lb = true;
      if (pRb) merged.rb = true;
      if (pLt) merged.lt = true;
      if (pRt) merged.rt = true;
      if (pBack) merged.back = true;
      if (pStart) merged.start = true;

      if (
        pLeft || pRight || pUp || pDown ||
        pA || pB || pX || pY || pLb || pRb || pLt || pRt || pBack || pStart
      ) {
        anyActive = true;
      }
    }

    if (anyActive) this.fireGesture();
    return merged;
  }

  public poll(): InputSnapshot {
    const gp = this.readGamepad();

    const {left,right,up,down,a:kick,b:skill1,x:skill2,y:skill3,lb:skill4,rb:skill5}=gp;
    const confirm = gp.a || gp.start;
    const back = gp.b || gp.back;
    const pause = gp.start;
    const prompt = document.getElementById('controller');
    if (prompt && prompt.hidden !== gp.connected) prompt.hidden = gp.connected;

    const kickJustPressed = kick && !this.prevState.kick;
    const evadeJustPressed = skill4 && !this.prevState.skill4;

    let comboJustPressed = -1;
    if (skill1 && !this.prevState.skill1) comboJustPressed = 0;
    else if (skill2 && !this.prevState.skill2) comboJustPressed = 1;
    else if (skill3 && !this.prevState.skill3) comboJustPressed = 2;
    else if (skill5 && !this.prevState.skill5) comboJustPressed = 3;

    const snap: InputSnapshot = {
      left,
      right,
      up,
      down,
      kick,
      kickJustPressed,
      jumpJustPressed: up && !this.prevState.up,
      upJustPressed: up && !this.prevState.up,
      downJustPressed: down && !this.prevState.down,
      leftJustPressed: left && !this.prevState.left,
      rightJustPressed: right && !this.prevState.right,
      confirmJustPressed: confirm && !this.prevState.confirm,
      backJustPressed: back && !this.prevState.back,
      pauseJustPressed: pause && !this.prevState.pause,
      feintJustPressed: gp.lt && !this.ltHeld,
      evadeJustPressed,
      comboJustPressed,
      gamepadConnected: gp.connected,
      gamepadName: gp.name,
    };

    this.ltHeld = gp.lt;
    this.prevState = {
      left,
      right,
      up,
      down,
      kick,
      confirm,
      back,
      pause,
      skill1,
      skill2,
      skill3,
      skill4,
      skill5,
    };
    return snap;
  }

  public resetEdges(): void {
    this.ltHeld = true;
    this.prevState = {
      left: true,
      right: true,
      up: true,
      down: true,
      kick: true,
      confirm: true,
      back: true,
      pause: true,
      skill1: true,
      skill2: true,
      skill3: true,
      skill4: true,
      skill5: true,
    };
  }
}

export const inputManager = new UnifiedInputManager();
