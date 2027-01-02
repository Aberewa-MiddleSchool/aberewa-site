import Phaser from 'phaser';

// Guard AudioContext.prototype.close so closing an already-closed context never throws InvalidStateError
if (typeof window !== 'undefined') {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (AudioCtx?.prototype?.close) {
    const closeFn = AudioCtx.prototype.close as typeof AudioContext.prototype.close & {
      _pfGuarded?: boolean;
    };
    if (!closeFn._pfGuarded) {
      const origClose = closeFn;
      const guardedClose = function (this: AudioContext): Promise<void> {
        if (this.state === 'closed') {
          return Promise.resolve();
        }
        return origClose.call(this).catch((err: unknown) => {
          if (err instanceof DOMException && err.name === 'InvalidStateError') {
            return;
          }
          throw err;
        });
      };
      (guardedClose as typeof closeFn)._pfGuarded = true;
      AudioCtx.prototype.close = guardedClose;
    }
  }
}

export type SfxKey =
  | 'crunch_hit'
  | 'kungfu_kick_1'
  | 'kungfu_kick_2'
  | 'kungfu_kick_3'
  | 'sword_slash_1'
  | 'sword_slash_2'
  | 'sword_slash_3'
  | 'kick_whoosh'
  | 'block_clang'
  | 'electric_zap'
  | 'knockdown_thud'
  | 'jump'
  | 'menu_move'
  | 'menu_confirm'
  | 'ko_gong'
  | 'victory_fanfare'
  | 'skull_intro'
  | 'skull_endless_snowmen'
  | 'skull_win_snowman'
  | 'skull_win_01'
  | 'skull_win_04'
  | 'skull_win_05'
  | 'skull_win_06'
  | 'skull_win_08'
  | 'skull_win_09'
  | 'skull_win_10'
  | 'skull_win_11'
  | 'skull_win_12'
  | 'skull_win_13'
  | 'skull_win_14'
  | 'skull_win_16'
  | 'skull_win_17'
  | 'skull_win_18'
  | 'skull_win_19'
  | 'skull_win_20'
  | 'skull_win_21'
  | 'skull_win_22'
  | 'skull_win_23'
  | 'skull_win_24'
  | 'skull_win_25'
  | 'skull_win_26'
  | 'skull_win_27'
  | 'ivory_chute_giratorio'
  | 'ivory_snow_wind'
  | 'scarab_curse'
  | 'scarab_revert';

export type BgmTrackKey =
  | 'bgm'
  | 'bgm_frosted'
  | 'bgm_heather'
  | 'bgm_prisma'
  | 'bgm_zelia'
  | 'bgm_gothic'
  | 'bgm_steampunk';

const ENVELOPE_FPS = 30;

class AudioController {
  private bgm: Phaser.Sound.BaseSound | null = null;
  private currentBgmKey: BgmTrackKey = 'bgm';
  private unlocked = false;
  private kickVariantIdx = 0;
  public muted = false;

  // Skull announcer real-time voice lip-sync state
  private skullVoiceSound: Phaser.Sound.BaseSound | null = null;
  private skullVoiceEnvelope: Float32Array | null = null;
  private skullEnvelopeCache = new Map<string, Float32Array>();
  private skullVoiceElapsed = 0;
  private skullVoiceDuration = 0;
  private skullVoiceRate = 1.06;
  private skullMouthSmoothed = 0;

  // Active fighter voice clips (e.g. Ivory's Chute Giratório) tracked so stage transitions never cut them off
  private activeVoiceSounds = new Set<Phaser.Sound.BaseSound>();

  public setBgmTrack(scene: Phaser.Scene, trackKey: BgmTrackKey): void {
    const resolvedKey: BgmTrackKey = scene.cache.audio.exists(trackKey) ? trackKey : 'bgm';
    if (this.currentBgmKey === resolvedKey && this.bgm) {
      if (this.unlocked && !this.bgm.isPlaying && !this.muted) {
        this.bgm.play();
      }
      return;
    }
    this.currentBgmKey = resolvedKey;
    if (this.bgm) {
      try {
        this.bgm.stop();
        this.bgm.destroy();
      } catch {
        // Ignore cleanup errors
      }
      this.bgm = null;
    }
    if (this.unlocked && scene.cache.audio.exists(resolvedKey)) {
      try {
        const vol = resolvedKey === 'bgm' ? 0.28 : 0.34;
        this.bgm = scene.sound.add(resolvedKey, { loop: true, volume: vol });
        if (!this.muted) {
          this.bgm.play();
        }
      } catch {
        // Ignore audio errors in headless environments
      }
    }
  }

  public unlockAndStartBgm(scene: Phaser.Scene): void {
    if (this.unlocked) {
      if (this.bgm && !this.bgm.isPlaying && !this.muted) {
        this.bgm.play();
      } else if (!this.bgm && scene.cache.audio.exists(this.currentBgmKey)) {
        this.setBgmTrack(scene, this.currentBgmKey);
      }
      return;
    }
    this.unlocked = true;
    try {
      const sm = scene.sound as Phaser.Sound.WebAudioSoundManager;
      if (sm?.context && sm.context.state === 'suspended') {
        sm.context.resume().catch(() => {});
      }
      const key: BgmTrackKey = scene.cache.audio.exists(this.currentBgmKey) ? this.currentBgmKey : 'bgm';
      if (!this.bgm && scene.cache.audio.exists(key)) {
        const vol = key === 'bgm' ? 0.28 : 0.34;
        this.bgm = scene.sound.add(key, { loop: true, volume: vol });
        if (!this.muted) {
          this.bgm.play();
        }
      }
    } catch {
      // Ignore audio errors in headless environments
    }
  }

  public playSfx(scene: Phaser.Scene, key: SfxKey, volume = 0.72, rate = 1.0): void {
    if (this.muted) return;
    try {
      if (!scene.cache.audio.exists(key)) return;
      scene.sound.play(key, { volume, rate });
    } catch {
      // Ignore audio errors
    }
  }

  /**
   * Plays a tracked voice SFX clip (e.g. fighter callout) so stage transitions can wait until it completes.
   */
  public playVoiceSfx(scene: Phaser.Scene, key: SfxKey, volume = 1.0, rate = 1.0): void {
    if (this.muted) return;
    try {
      if (!scene.cache.audio.exists(key)) return;
      const snd = scene.sound.add(key, { volume, rate });
      this.activeVoiceSounds.add(snd);
      const cleanup = () => {
        this.activeVoiceSounds.delete(snd);
        try {
          snd.destroy();
        } catch {
          // Ignore cleanup errors
        }
      };
      snd.once('complete', cleanup);
      snd.once('stop', cleanup);
      snd.play();
    } catch {
      // Ignore audio errors
    }
  }

  /**
   * Plays a skull announcer voice clip and extracts its real-time AudioBuffer RMS amplitude envelope
   * so the skull's jaw opens/closes strictly in sync with every spoken syllable & cackle.
   * Returns the effective clip duration in seconds.
   */
  public playSkullVoice(
    scene: Phaser.Scene,
    key: SfxKey,
    fallbackText: string,
    volume = 0.94,
    rate = 1.06
  ): number {
    this.stopSkullVoice();
    this.skullVoiceRate = rate;
    this.skullVoiceElapsed = 0;
    this.skullMouthSmoothed = 0;

    // 1. Try to extract real RMS speech amplitude envelope from the decoded WebAudio AudioBuffer
    let env = this.skullEnvelopeCache.get(key) ?? null;
    if (!env && scene.cache.audio.exists(key)) {
      const cached = scene.cache.audio.get(key) as AudioBuffer | undefined;
      if (cached && typeof cached.getChannelData === 'function' && cached.length > 0) {
        env = this.buildAmplitudeEnvelope(cached);
        this.skullEnvelopeCache.set(key, env);
      }
    }

    if (env && env.length > 0) {
      this.skullVoiceEnvelope = env;
      this.skullVoiceDuration = env.length / ENVELOPE_FPS / rate;
    } else {
      // Deterministic syllable-timed fallback envelope for headless/HTML5-audio environments
      const fb = this.buildTextSyllableEnvelope(fallbackText);
      this.skullVoiceEnvelope = fb;
      this.skullVoiceDuration = fb.length / ENVELOPE_FPS;
    }

    // 2. Play the actual voice audio if not muted
    if (!this.muted) {
      try {
        if (scene.cache.audio.exists(key)) {
          const snd = scene.sound.add(key, { volume, rate });
          this.skullVoiceSound = snd;
          const finish = () => {
            if (this.skullVoiceSound === snd) {
              this.skullVoiceSound = null;
              this.skullVoiceElapsed = this.skullVoiceDuration;
            }
            try {
              snd.destroy();
            } catch {
              // Ignore cleanup errors
            }
          };
          snd.once('complete', finish);
          snd.once('stop', finish);
          snd.play();
        }
      } catch {
        // Ignore audio errors
      }
    }

    return this.skullVoiceDuration;
  }

  public stopSkullVoice(): void {
    if (this.skullVoiceSound) {
      try {
        this.skullVoiceSound.stop();
        this.skullVoiceSound.destroy();
      } catch {
        // Ignore cleanup errors
      }
      this.skullVoiceSound = null;
    }
    this.skullVoiceEnvelope = null;
    this.skullVoiceElapsed = 0;
    this.skullVoiceDuration = 0;
    this.skullMouthSmoothed = 0;
  }

  public pauseVoices(paused: boolean): void {
    for (const snd of [this.skullVoiceSound, ...this.activeVoiceSounds]) {
      if (paused && snd?.isPlaying) snd.pause();
      if (!paused && snd?.isPaused) snd.resume();
    }
  }

  public stopAllVoices(): void {
    this.stopSkullVoice();
    for (const snd of Array.from(this.activeVoiceSounds)) {
      try {
        snd.stop();
        snd.destroy();
      } catch {
        // Ignore cleanup errors
      }
    }
    this.activeVoiceSounds.clear();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // Ignore speech synthesis errors
      }
    }
  }

  public isSkullSpeaking(): boolean {
    if (this.skullVoiceSound && this.skullVoiceSound.isPlaying) return true;
    return this.skullVoiceEnvelope !== null && this.skullVoiceElapsed < this.skullVoiceDuration;
  }

  /**
   * Returns true while any Skull Announcer clip, tracked fighter voice SFX,
   * or browser SpeechSynthesis utterance is still actively playing.
   */
  public isAnyVoicePlaying(): boolean {
    if (this.isSkullSpeaking()) return true;
    for (const snd of Array.from(this.activeVoiceSounds)) {
      if (snd.isPlaying) return true;
      this.activeVoiceSounds.delete(snd);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          return true;
        }
      } catch {
        // Ignore speech synthesis errors in restricted environments
      }
    }
    return false;
  }

  /**
   * Samples the real-time voice loudness envelope (0..1) for the skull's jaw open/close animation.
   */
  public getSkullMouthOpenness(dt: number): number {
    if (!this.skullVoiceEnvelope || this.skullVoiceDuration <= 0) {
      this.skullMouthSmoothed = Math.max(0, this.skullMouthSmoothed - dt * 14);
      return this.skullMouthSmoothed;
    }

    this.skullVoiceElapsed += dt;

    // Prefer exact playback cursor from active WebAudio sound when available
    let sampleTimeSec = this.skullVoiceElapsed * this.skullVoiceRate;
    if (this.skullVoiceSound && this.skullVoiceSound.isPlaying) {
      const seek = (this.skullVoiceSound as Phaser.Sound.WebAudioSound).seek;
      if (typeof seek === 'number' && seek >= 0) {
        sampleTimeSec = seek;
      }
    }

    const idx = Math.floor(sampleTimeSec * ENVELOPE_FPS);
    let target = 0;
    if (idx >= 0 && idx < this.skullVoiceEnvelope.length) {
      target = this.skullVoiceEnvelope[idx];
    } else if (!this.skullVoiceSound || !this.skullVoiceSound.isPlaying) {
      this.skullVoiceEnvelope = null;
    }

    // Crisp fast attack when syllable starts, quick clean close during word gaps
    const speed = target > this.skullMouthSmoothed ? 28 : 18;
    this.skullMouthSmoothed = Phaser.Math.Linear(this.skullMouthSmoothed, target, Math.min(1, dt * speed));
    return this.skullMouthSmoothed;
  }

  private buildAmplitudeEnvelope(buffer: AudioBuffer): Float32Array {
    const data = buffer.getChannelData(0);
    const hop = Math.max(1, Math.floor(buffer.sampleRate / ENVELOPE_FPS));
    const numFrames = Math.max(1, Math.ceil(data.length / hop));
    const raw = new Float32Array(numFrames);
    let maxRms = 0.0001;

    for (let i = 0; i < numFrames; i++) {
      const start = i * hop;
      const end = Math.min(data.length, start + hop);
      let sumSq = 0;
      for (let j = start; j < end; j++) {
        const v = data[j];
        sumSq += v * v;
      }
      const rms = Math.sqrt(sumSq / Math.max(1, end - start));
      raw[i] = rms;
      if (rms > maxRms) maxRms = rms;
    }

    // Normalize with a speech noise gate so silent pauses close the jaw completely
    const out = new Float32Array(numFrames);
    for (let i = 0; i < numFrames; i++) {
      const norm = raw[i] / maxRms;
      if (norm < 0.09) {
        out[i] = 0;
      } else {
        out[i] = Math.min(1, Math.pow((norm - 0.09) / 0.72, 0.72));
      }
    }
    return out;
  }

  private buildTextSyllableEnvelope(text: string): Float32Array {
    const clean = text.toUpperCase();
    const samples: number[] = [];
    const vowels = new Set(['A', 'E', 'I', 'O', 'U', 'Y']);
    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      if (ch === ' ' || ch === ',' || ch === '!' || ch === '.' || ch === '—') {
        samples.push(0, 0, 0);
      } else if (vowels.has(ch)) {
        samples.push(0.95, 0.75);
      } else {
        samples.push(0.28);
      }
    }
    return new Float32Array(samples.length > 0 ? samples : [0]);
  }

  public playSwordSlash(scene: Phaser.Scene, stepNumber = 1, isHit = false): void {
    if (this.muted) return;
    const keys: SfxKey[] = ['sword_slash_1', 'sword_slash_2', 'sword_slash_3'];
    const key = keys[Math.max(0, Math.min(2, stepNumber - 1))];
    const rate = stepNumber === 2 ? 1.08 : stepNumber >= 3 ? 0.92 : 1.0;
    try {
      if (scene.cache.audio.exists(key)) {
        scene.sound.play(key, { volume: isHit ? 0.95 : 0.72, rate });
      }
      if (isHit && scene.cache.audio.exists('crunch_hit')) {
        scene.sound.play('crunch_hit', { volume: stepNumber >= 3 ? 0.78 : 0.55, rate: 1.08 });
      }
    } catch {
      // Ignore audio errors
    }
  }

  public playKungFuKick(scene: Phaser.Scene, hitNumber = 1): void {
    if (this.muted) return;
    const keys: SfxKey[] = ['kungfu_kick_1', 'kungfu_kick_2', 'kungfu_kick_3'];
    const idx = (this.kickVariantIdx + Math.max(0, hitNumber - 1)) % keys.length;
    if (hitNumber === 1) {
      this.kickVariantIdx = (this.kickVariantIdx + 1) % keys.length;
    }
    const key = keys[idx];

    // Rapid-fire escalating kung-fu snap: crisp hit 1, sharper hit 2, heavy finisher hit 3
    let rate = Phaser.Math.FloatBetween(0.96, 1.03);
    let volumeScale = 1.35;
    if (hitNumber === 2) {
      rate = Phaser.Math.FloatBetween(1.06, 1.13);
      volumeScale = 1.48;
    } else if (hitNumber >= 3) {
      rate = Phaser.Math.FloatBetween(0.88, 0.94);
      volumeScale = 1.65;
    }

    try {
      const chosenKey = scene.cache.audio.exists(key) ? key : 'crunch_hit';
      if (!scene.cache.audio.exists(chosenKey)) return;
      // Play loud & punchy (WebAudio supports gain > 1.0; double-layer fallback keeps it loud everywhere)
      const isWebAudio = 'context' in scene.sound;
      scene.sound.play(chosenKey, { volume: isWebAudio ? volumeScale : 1.0, rate });
      if (!isWebAudio) {
        scene.sound.play(chosenKey, { volume: 0.85, rate: rate * 0.98 });
      }
      // Layer an extra crisp bone-crunch on the 3rd-hit combo finisher
      if (hitNumber >= 3 && chosenKey !== 'crunch_hit' && scene.cache.audio.exists('crunch_hit')) {
        scene.sound.play('crunch_hit', { volume: isWebAudio ? 0.68 : 0.6, rate: 0.92 });
      }
    } catch {
      // Ignore audio errors
    }
  }

  private getWebAudioContext(scene: Phaser.Scene): AudioContext | null {
    if (this.muted) return null;
    try {
      const sm = scene.sound as Phaser.Sound.WebAudioSoundManager;
      const ctx = sm?.context;
      if (!ctx || ctx.state === 'closed') return null;
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    } catch {
      return null;
    }
  }

  /**
   * Synthesized Web Audio sci-fi purple plasma blade deploy sound (ignition whoosh + energy hum).
   */
  public playPlasmaBladeDeploy(scene: Phaser.Scene, robotic = false): void {
    const ctx = this.getWebAudioContext(scene);
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.36, now);
      master.connect(ctx.destination);

      // 1. Ignition plasma whoosh (bandpass-filtered noise sweep)
      const noiseLen = Math.floor(ctx.sampleRate * 0.2);
      const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < noiseLen; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (noiseLen * 0.45));
      }
      const noiseSrc = ctx.createBufferSource();
      noiseSrc.buffer = noiseBuf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(2.6, now);
      bp.frequency.setValueAtTime(850, now);
      bp.frequency.exponentialRampToValueAtTime(3400, now + 0.065);
      bp.frequency.exponentialRampToValueAtTime(1250, now + 0.19);
      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(0.001, now);
      noiseGain.gain.linearRampToValueAtTime(0.75, now + 0.015);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      noiseSrc.connect(bp).connect(noiseGain).connect(master);
      noiseSrc.start(now);
      noiseSrc.stop(now + 0.2);

      // 2. Dual detuned plasma core ignition & hum
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.Q.setValueAtTime(4.2, now);
      lp.frequency.setValueAtTime(320, now);
      lp.frequency.exponentialRampToValueAtTime(2100, now + 0.09);
      lp.frequency.exponentialRampToValueAtTime(760, now + 0.30);

      const humGain = ctx.createGain();
      humGain.gain.setValueAtTime(0.001, now);
      humGain.gain.linearRampToValueAtTime(0.46, now + 0.028);
      humGain.gain.setValueAtTime(0.36, now + 0.14);
      humGain.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
      lp.connect(humGain).connect(master);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(robotic ? 112 : 96, now);
      osc1.frequency.exponentialRampToValueAtTime(robotic ? 196 : 168, now + 0.11);
      osc1.frequency.exponentialRampToValueAtTime(robotic ? 156 : 138, now + 0.30);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(robotic ? 168 : 144, now);
      osc2.frequency.exponentialRampToValueAtTime(robotic ? 294 : 252, now + 0.11);
      osc2.frequency.exponentialRampToValueAtTime(robotic ? 234 : 207, now + 0.30);

      osc1.connect(lp);
      osc2.connect(lp);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.33);
      osc2.stop(now + 0.33);

      // 3. Crisp metallic/plasma spark chirp (brighter for Mecha-Volt)
      const chirp = ctx.createOscillator();
      chirp.type = 'sine';
      chirp.frequency.setValueAtTime(robotic ? 1480 : 1120, now + 0.01);
      chirp.frequency.exponentialRampToValueAtTime(robotic ? 760 : 580, now + 0.13);
      const chirpGain = ctx.createGain();
      chirpGain.gain.setValueAtTime(0.001, now + 0.01);
      chirpGain.gain.linearRampToValueAtTime(robotic ? 0.28 : 0.18, now + 0.025);
      chirpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      chirp.connect(chirpGain).connect(master);
      chirp.start(now + 0.01);
      chirp.stop(now + 0.15);
    } catch {
      // Ignore audio errors
    }
  }

  /**
   * Synthesized Web Audio cybernetic repulsor Kinetic Push shockwave SFX (combo breaker / pushback pulse).
   */
  public playKineticPush(scene: Phaser.Scene, robotic = true): void {
    const ctx = this.getWebAudioContext(scene);
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.46, now);
      master.connect(ctx.destination);

      // 1. Sub-bass kinetic repulsor impulse
      const sub = ctx.createOscillator();
      sub.type = 'sine';
      sub.frequency.setValueAtTime(195, now);
      sub.frequency.exponentialRampToValueAtTime(42, now + 0.28);
      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.001, now);
      subGain.gain.linearRampToValueAtTime(0.95, now + 0.012);
      subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.30);
      sub.connect(subGain).connect(master);
      sub.start(now);
      sub.stop(now + 0.31);

      // 2. Cybernetic resonant repulsor pulse sweep
      const wave = ctx.createOscillator();
      wave.type = robotic ? 'sawtooth' : 'triangle';
      wave.frequency.setValueAtTime(robotic ? 880 : 680, now);
      wave.frequency.exponentialRampToValueAtTime(165, now + 0.32);
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(34, now);
      const lfoGain = ctx.createGain();
      lfoGain.gain.setValueAtTime(65, now);
      lfo.connect(lfoGain).connect(wave.frequency);

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(3.2, now);
      bp.frequency.setValueAtTime(1050, now);
      bp.frequency.exponentialRampToValueAtTime(260, now + 0.32);

      const waveGain = ctx.createGain();
      waveGain.gain.setValueAtTime(0.001, now);
      waveGain.gain.linearRampToValueAtTime(0.58, now + 0.02);
      waveGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      wave.connect(bp).connect(waveGain).connect(master);
      lfo.start(now);
      wave.start(now);
      lfo.stop(now + 0.35);
      wave.stop(now + 0.35);

      // 3. Pneumatic air-blast shockwave whoosh
      const len = Math.floor(ctx.sampleRate * 0.24);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.42));
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(3000, now);
      lp.frequency.exponentialRampToValueAtTime(340, now + 0.23);
      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.001, now);
      nGain.gain.linearRampToValueAtTime(0.52, now + 0.014);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      src.connect(lp).connect(nGain).connect(master);
      src.start(now);
      src.stop(now + 0.25);
    } catch {
      // Ignore audio errors
    }
  }

  /**
   * Synthesized robotic servo motor whirr + metallic boot footstep clank for Chrome-7 walking.
   */
  public playMechaServoStep(scene: Phaser.Scene, stepIdx = 0): void {
    const ctx = this.getWebAudioContext(scene);
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const alt = stepIdx % 2 === 0 ? 1.0 : 1.09;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.24, now);
      master.connect(ctx.destination);

      // 1. Robotic hydraulic/servo motor whirr
      const servo = ctx.createOscillator();
      servo.type = 'sawtooth';
      servo.frequency.setValueAtTime(240 * alt, now);
      servo.frequency.exponentialRampToValueAtTime(410 * alt, now + 0.045);
      servo.frequency.exponentialRampToValueAtTime(190 * alt, now + 0.095);

      const servoFilter = ctx.createBiquadFilter();
      servoFilter.type = 'bandpass';
      servoFilter.Q.setValueAtTime(4.5, now);
      servoFilter.frequency.setValueAtTime(620 * alt, now);
      servoFilter.frequency.exponentialRampToValueAtTime(1150 * alt, now + 0.05);

      const servoGain = ctx.createGain();
      servoGain.gain.setValueAtTime(0.001, now);
      servoGain.gain.linearRampToValueAtTime(0.45, now + 0.015);
      servoGain.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
      servo.connect(servoFilter).connect(servoGain).connect(master);
      servo.start(now);
      servo.stop(now + 0.11);

      // 2. Crisp metallic boot clank on castle stone
      const clank = ctx.createOscillator();
      clank.type = 'triangle';
      clank.frequency.setValueAtTime(155 * alt, now + 0.03);
      clank.frequency.exponentialRampToValueAtTime(68, now + 0.09);
      const clankGain = ctx.createGain();
      clankGain.gain.setValueAtTime(0.001, now + 0.03);
      clankGain.gain.linearRampToValueAtTime(0.65, now + 0.036);
      clankGain.gain.exponentialRampToValueAtTime(0.001, now + 0.10);
      clank.connect(clankGain).connect(master);
      clank.start(now + 0.03);
      clank.stop(now + 0.11);
    } catch {
      // Ignore audio errors
    }
  }

  /**
   * Subtle robotic synthesized vocoder/telemetry chirp for Chrome-7 combat actions.
   */
  public playMechaVoiceChirp(scene: Phaser.Scene, kind: 'attack' | 'block' | 'hit' = 'attack'): void {
    const ctx = this.getWebAudioContext(scene);
    if (!ctx) return;
    try {
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.18, now);
      master.connect(ctx.destination);

      const osc = ctx.createOscillator();
      osc.type = 'square';
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(6.0, now);

      if (kind === 'attack') {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.exponentialRampToValueAtTime(880, now + 0.065);
        bp.frequency.setValueAtTime(1200, now);
      } else if (kind === 'block') {
        osc.frequency.setValueAtTime(660, now);
        osc.frequency.exponentialRampToValueAtTime(990, now + 0.055);
        bp.frequency.setValueAtTime(1600, now);
      } else {
        osc.frequency.setValueAtTime(520, now);
        osc.frequency.exponentialRampToValueAtTime(190, now + 0.11);
        bp.frequency.setValueAtTime(800, now);
      }

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.5, now + 0.012);
      g.gain.exponentialRampToValueAtTime(0.001, now + (kind === 'hit' ? 0.12 : 0.08));
      osc.connect(bp).connect(g).connect(master);
      osc.start(now);
      osc.stop(now + 0.13);
    } catch {
      // Ignore audio errors
    }
  }

  public toggleMute(scene: Phaser.Scene): boolean {
    this.muted = !this.muted;
    scene.sound.mute = this.muted;
    return this.muted;
  }
}

export const audio = new AudioController();
