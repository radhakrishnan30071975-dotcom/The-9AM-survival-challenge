// Procedural Web Audio API Sound Engine for "The 9 AM Survival Challenge"
// Zero external asset dependencies — works cleanly offline and via file://

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.masterGain = null;
    this.alarmInterval = null;
    this.alarmPlaying = false;
    this.ambienceNodes = null;
    this.ambienceActive = false;
    this.lastStepTime = 0;
    this.lastHornTime = 0;
    this.coinStreak = 0;
    this.lastCoinTime = 0;
    this.volume = 0.7;

    try {
      const savedMute = localStorage.getItem('survival9am_muted');
      if (savedMute === 'true') this.muted = true;
    } catch (_) {}
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.muted ? 0 : this.volume;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(m) {
    this.muted = !!m;
    try {
      localStorage.setItem('survival9am_muted', String(this.muted));
    } catch (_) {}
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime, 0.03);
    }
  }

  toggleMute() {
    this.setMuted(!this.muted);
    return this.muted;
  }

  // ---- CONTINUOUS TWIN-BELL ALARM ----
  startAlarm() {
    this.alarmPlaying = true;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.alarmInterval) return;

    const ringBurst = () => {
      if (!this.alarmPlaying) return;
      const c = this.ensureContext();
      if (!c) return;
      const now = c.currentTime;
      // Classic mechanical twin-bell rapid strike ring (8 rapid metallic strikes)
      for (let i = 0; i < 8; i++) {
        const t = now + i * 0.07;
        const osc1 = c.createOscillator();
        const osc2 = c.createOscillator();
        const g = c.createGain();

        osc1.type = 'square';
        osc2.type = 'triangle';
        // Alternate pitch slightly for realistic clapper wobble
        osc1.frequency.setValueAtTime(i % 2 === 0 ? 1180 : 1240, t);
        osc2.frequency.setValueAtTime(i % 2 === 0 ? 2360 : 2490, t);

        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.16, t + 0.008);
        g.gain.exponentialRampToValueAtTime(0.015, t + 0.062);

        const filter = c.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = 1800;
        filter.Q.value = 2.0;

        osc1.connect(filter);
        osc2.connect(filter);
        filter.connect(g);
        g.connect(this.masterGain);

        osc1.start(t);
        osc2.start(t);
        osc1.stop(t + 0.068);
        osc2.stop(t + 0.068);
      }
      // Subtle bell body resonance shimmer
      const bell = c.createOscillator();
      const bg = c.createGain();
      bell.type = 'sine';
      bell.frequency.setValueAtTime(3520, now);
      bg.gain.setValueAtTime(0.001, now);
      bg.gain.linearRampToValueAtTime(0.06, now + 0.01);
      bg.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
      bell.connect(bg);
      bg.connect(this.masterGain);
      bell.start(now);
      bell.stop(now + 0.74);
    };

    ringBurst();
    this.alarmInterval = setInterval(ringBurst, 950);
  }

  stopAlarm() {
    this.alarmPlaying = false;
    if (this.alarmInterval) {
      clearInterval(this.alarmInterval);
      this.alarmInterval = null;
    }
    // Satisfying metallic click when alarm knob is pressed
    const ctx = this.ctx;
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(720, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.06);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  // ---- MORNING AMBIENCE (gentle birds + soft breeze) ----
  startMorningAmbience() {
    if (this.ambienceActive) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.ambienceActive = true;

    const chirp = () => {
      if (!this.ambienceActive) return;
      const c = this.ctx;
      if (!c || c.state !== 'running') {
        this._chirpTimer = setTimeout(chirp, 2200);
        return;
      }
      const now = c.currentTime;
      const notes = 2 + Math.floor(Math.random() * 2);
      const baseFreq = 2100 + Math.random() * 1400;
      for (let i = 0; i < notes; i++) {
        const t = now + i * 0.14;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(baseFreq, t);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * (1.28 + Math.random() * 0.25), t + 0.065);
        osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.92, t + 0.11);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.025, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.13);
      }
      this._chirpTimer = setTimeout(chirp, 2400 + Math.random() * 3400);
    };
    this._chirpTimer = setTimeout(chirp, 800);
  }

  stopMorningAmbience() {
    this.ambienceActive = false;
    if (this._chirpTimer) {
      clearTimeout(this._chirpTimer);
      this._chirpTimer = null;
    }
  }

  // ---- UI INTERACTION ----
  playClick(pitch = 520) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch, now);
    osc.frequency.exponentialRampToValueAtTime(pitch * 1.35, now + 0.06);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  playConfirm() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const t = now + idx * 0.06;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  }

  // ---- TASK SOUNDS ----
  playTaskSound(taskId) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (taskId === 'brush') {
      // Rhythmic soft scrubbing noise bursts
      for (let i = 0; i < 6; i++) {
        this._noiseBurst(now + i * 0.16, 0.09, 2800, 0.06);
      }
    } else if (taskId === 'bath') {
      // Gentle water shower spray
      this._noiseBurst(now, 0.9, 1400, 0.055);
      this._noiseBurst(now + 0.2, 0.85, 2200, 0.04);
    } else if (taskId === 'ready') {
      // Fabric rustle + crisp sparkle chime
      this._noiseBurst(now, 0.18, 1200, 0.06);
      this._noiseBurst(now + 0.22, 0.15, 1600, 0.05);
      [659, 880, 1175].forEach((f, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + 0.35 + i * 0.07);
        g.gain.setValueAtTime(0.08, now + 0.35 + i * 0.07);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.65 + i * 0.07);
        osc.connect(g);
        g.connect(this.masterGain);
        osc.start(now + 0.35 + i * 0.07);
        osc.stop(now + 0.68 + i * 0.07);
      });
    } else if (taskId === 'breakfast') {
      // Crunch + warm slurp/chime
      for (let i = 0; i < 3; i++) {
        this._noiseBurst(now + i * 0.22, 0.07, 900 + i * 200, 0.09);
      }
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now + 0.65);
      osc.frequency.exponentialRampToValueAtTime(660, now + 0.88);
      g.gain.setValueAtTime(0.1, now + 0.65);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.95);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now + 0.65);
      osc.stop(now + 0.96);
    }
  }

  _noiseBurst(startTime, duration, freq, volume) {
    const ctx = this.ctx;
    if (!ctx) return;
    const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < sampleCount; i++) {
      data[i] = (Math.random() * 2 - 1);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = 1.2;

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.001, startTime);
    g.gain.linearRampToValueAtTime(volume, startTime + Math.min(0.02, duration * 0.25));
    g.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

    src.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    src.start(startTime);
    src.stop(startTime + duration + 0.01);
  }

  // ---- MOVEMENT SOUNDS ----
  playStep(transport) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    const minGap = transport === 'bike' ? 0.14 : transport === 'auto' ? 0.18 : transport === 'bus' ? 0.26 : transport === 'bicycle' ? 0.24 : 0.22;
    if (now - this.lastStepTime < minGap) return;
    this.lastStepTime = now;

    if (transport === 'walk') {
      this._noiseBurst(now, 0.045, 320, 0.045);
    } else if (transport === 'bicycle') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.04);
      g.gain.setValueAtTime(0.022, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
    } else if (transport === 'bike') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(110 + Math.random() * 14, now);
      g.gain.setValueAtTime(0.022, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 340;
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.085);
    } else if (transport === 'auto') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(82 + Math.random() * 8, now);
      g.gain.setValueAtTime(0.018, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 260;
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.095);
    } else if (transport === 'bus') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(58 + Math.random() * 5, now);
      g.gain.setValueAtTime(0.026, now);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 180;
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.15);
    }
  }

  playJump() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
    g.gain.setValueAtTime(0.11, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.17);
  }

  playSlide() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._noiseBurst(now, 0.2, 650, 0.08);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(140, now + 0.18);
    g.gain.setValueAtTime(0.07, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playLaneSwitch() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(320, now);
    osc.frequency.exponentialRampToValueAtTime(440, now + 0.055);
    g.gain.setValueAtTime(0.05, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  playHorn(type = 'car') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (now - this.lastHornTime < 0.75) return;
    this.lastHornTime = now;

    if (type === 'bus') {
      [185, 220].forEach((f) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.07, now + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 900;
        osc.connect(lp);
        lp.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.45);
      });
    } else if (type === 'auto') {
      // Classic double pip-pip
      [0, 0.14].forEach((off) => {
        const t = now + off;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(610, t);
        g.gain.setValueAtTime(0.001, t);
        g.gain.linearRampToValueAtTime(0.055, t + 0.01);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        const bp = ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 950;
        osc.connect(bp);
        bp.connect(g);
        g.connect(this.masterGain);
        osc.start(t);
        osc.stop(t + 0.11);
      });
    } else {
      // Car horn chord
      [370, 466].forEach((f) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, now);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.048, now + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
        const lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 1100;
        osc.connect(lp);
        lp.connect(g);
        g.connect(this.masterGain);
        osc.start(now);
        osc.stop(now + 0.26);
      });
    }
  }

  playCollision(severity = 'medium') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const vol = severity === 'heavy' ? 0.26 : severity === 'light' ? 0.12 : 0.19;

    // Low impact punch
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(severity === 'heavy' ? 140 : 190, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.26);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.3);

    // Metallic crunch
    this._noiseBurst(now, 0.22, severity === 'heavy' ? 1100 : 800, vol * 0.75);
  }

  playShieldBreak() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    [980, 740, 520, 390].forEach((f, i) => {
      const t = now + i * 0.035;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.14);
    });
  }

  playCoin() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (now - this.lastCoinTime < 1.2) {
      this.coinStreak = Math.min(8, this.coinStreak + 1);
    } else {
      this.coinStreak = 0;
    }
    this.lastCoinTime = now;
    const mult = Math.pow(1.06, this.coinStreak);

    [880 * mult, 1318.5 * mult].forEach((f, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  playPowerup(kind = 'energy') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = kind === 'shield' ? [523, 659, 784, 1046] : kind === 'time' ? [698, 880, 1175] : [440, 587, 784, 988];
    notes.forEach((f, i) => {
      const t = now + i * 0.055;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.12, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.24);
    });
  }

  playSplash() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    this._noiseBurst(now, 0.28, 1200, 0.12);
    this._noiseBurst(now + 0.04, 0.22, 2600, 0.07);
  }

  playVictory(perfect = true) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const seq = perfect
      ? [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5]
      : [440, 554.37, 659.25, 880];
    seq.forEach((f, i) => {
      const t = now + i * 0.12;
      const dur = i === seq.length - 1 ? 0.55 : 0.14;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t);
      g.gain.setValueAtTime(0.14, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  }

  playFailure() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const seq = [392, 369.99, 349.23, 293.66];
    seq.forEach((f, i) => {
      const t = now + i * 0.22;
      const dur = i === seq.length - 1 ? 0.55 : 0.2;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 800;
      g.gain.setValueAtTime(0.11, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(lp);
      lp.connect(g);
      g.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    });
  }
}

window.soundEngine = new SoundEngine();
