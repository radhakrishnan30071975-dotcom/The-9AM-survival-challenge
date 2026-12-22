// Procedural Web Audio API sound effects (zero external copyrighted audio files).

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('survival9am_muted') === 'true';
    this.alarmInterval = null;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    localStorage.setItem('survival9am_muted', String(this.muted));
    if (this.muted) {
      this.stopAlarm();
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  tone(freq, duration = 0.12, type = 'triangle', volume = 0.12, slideTo = null, delay = 0) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.tone(540, 0.07, 'sine', 0.09, 760);
  }

  playSelect() {
    this.tone(440, 0.08, 'triangle', 0.09, 660);
    this.tone(660, 0.09, 'triangle', 0.07, 880, 0.06);
  }

  playJump() {
    this.tone(240, 0.14, 'sine', 0.1, 520);
  }

  playPickup() {
    this.tone(660, 0.09, 'triangle', 0.11, 880);
    this.tone(880, 0.14, 'triangle', 0.1, 1180, 0.07);
  }

  playHit() {
    this.tone(170, 0.18, 'sawtooth', 0.13, 55);
    this.tone(110, 0.22, 'square', 0.08, 45, 0.03);
  }

  playEvent() {
    this.tone(520, 0.1, 'triangle', 0.11, 520);
    this.tone(690, 0.14, 'triangle', 0.11, 690, 0.11);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => this.tone(n, 0.26, 'triangle', 0.12, null, idx * 0.11));
  }

  playDefeat() {
    const notes = [330, 293.66, 246.94, 196];
    notes.forEach((n, idx) => this.tone(n, 0.24, 'sawtooth', 0.08, null, idx * 0.14));
  }

  startAlarm() {
    if (this.alarmInterval || this.muted) return;
    const ring = () => {
      if (this.muted) return;
      this.tone(880, 0.09, 'square', 0.065);
      this.tone(880, 0.09, 'square', 0.065, null, 0.13);
    };
    ring();
    this.alarmInterval = setInterval(ring, 1200);
  }

  stopAlarm() {
    if (this.alarmInterval) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
  }
}

export const sound = new SoundEngine();
