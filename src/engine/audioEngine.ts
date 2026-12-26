import type { Lang } from '../types/game';

/** Zero-dependency procedural Web Audio engine: festive music-box carols, SFX, blips, and optional TTS. */
class HolidayAudioEngine {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private noteIdx = 0;
  private muted = false;
  private musicVol = 0.35;
  private sfxVol = 0.65;

  // Public-domain festive melody (Jingle Bells / We Wish You a Merry Christmas inspired chimes)
  private readonly melody = [
    659.25, 659.25, 659.25, 0,
    659.25, 659.25, 659.25, 0,
    659.25, 783.99, 523.25, 587.33, 659.25, 0, 0, 0,
    698.46, 698.46, 698.46, 698.46,
    698.46, 659.25, 659.25, 659.25,
    659.25, 587.33, 587.33, 659.25, 587.33, 0, 783.99, 0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public configure(opts: { muted: boolean; musicVolume: number; sfxVolume: number }) {
    this.muted = opts.muted;
    this.musicVol = opts.musicVolume;
    this.sfxVol = opts.sfxVolume;
    if (this.muted || this.musicVol <= 0.01) {
      this.stopMusic();
    }
  }

  public startMusic() {
    if (this.muted || this.musicVol <= 0.01 || this.musicTimer !== null || typeof window === 'undefined') return;
    this.musicTimer = window.setInterval(() => {
      if (this.muted || this.musicVol <= 0.01) return;
      const freq = this.melody[this.noteIdx % this.melody.length];
      this.noteIdx++;
      if (!freq) return;
      const ctx = this.ensureContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.045 * this.musicVol, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.36);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.38);
    }, 390);
  }

  public stopMusic() {
    if (this.musicTimer !== null) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
  }

  public playSfx(kind: 'click' | 'pickup' | 'combine' | 'success' | 'funny' | 'fanfare' | 'door') {
    if (this.muted || this.sfxVol <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = 0.09 * this.sfxVol;

    const tone = (freq: number, delay: number, dur: number, type: OscillatorType = 'sine', slideTo?: number) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, now + delay);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, now + delay + dur);
      g.gain.setValueAtTime(0.0001, now + delay);
      g.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(now + delay);
      o.stop(now + delay + dur + 0.02);
    };

    switch (kind) {
      case 'click':
        tone(520, 0, 0.07, 'triangle', 620);
        break;
      case 'pickup':
        tone(523.25, 0, 0.09, 'sine');
        tone(659.25, 0.08, 0.12, 'sine');
        break;
      case 'combine':
        tone(440, 0, 0.09, 'triangle');
        tone(554.37, 0.08, 0.09, 'triangle');
        tone(659.25, 0.16, 0.18, 'sine');
        break;
      case 'success':
        tone(523.25, 0, 0.11, 'triangle');
        tone(659.25, 0.1, 0.11, 'triangle');
        tone(783.99, 0.2, 0.24, 'triangle');
        break;
      case 'funny':
        tone(340, 0, 0.12, 'sawtooth', 180);
        tone(210, 0.12, 0.16, 'triangle', 140);
        break;
      case 'door':
        tone(220, 0, 0.09, 'square', 160);
        tone(392, 0.1, 0.12, 'sine');
        break;
      case 'fanfare':
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.12, 0.34, 'triangle'));
        break;
    }
  }

  public playTalkBlip(pitch = 420) {
    if (this.muted || this.sfxVol <= 0.01) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(pitch + (Math.random() - 0.5) * 90, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.028 * this.sfxVol, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.06);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(now);
    o.stop(now + 0.065);
  }

  public speakRobotic(text: string, lang: Lang) {
    if (this.muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text.slice(0, 220));
      utt.lang = lang === 'hu' ? 'hu-HU' : 'en-US';
      utt.rate = 1.08;
      utt.pitch = 0.92;
      utt.volume = Math.min(1, this.sfxVol);
      window.speechSynthesis.speak(utt);
    } catch {
      // silent fallback
    }
  }
}

export const audioEngine = new HolidayAudioEngine();
