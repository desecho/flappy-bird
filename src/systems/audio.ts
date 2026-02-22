interface ToneOptions {
  frequency: number;
  duration: number;
  type: OscillatorType;
  gain: number;
}

export class AudioSystem {
  private context: AudioContext | null = null;

  unlock(): void {
    if (typeof window === 'undefined') {
      return;
    }

    if (!this.context) {
      this.context = new AudioContext();
    }

    if (this.context.state === 'suspended') {
      void this.context.resume();
    }
  }

  playFlap(): void {
    this.playTone({ frequency: 560, duration: 0.08, type: 'square', gain: 0.055 });
  }

  playScore(): void {
    this.playTone({ frequency: 980, duration: 0.12, type: 'triangle', gain: 0.06 });
  }

  playHit(): void {
    this.playTone({ frequency: 210, duration: 0.18, type: 'sawtooth', gain: 0.075 });
  }

  playDie(): void {
    this.playTone({ frequency: 130, duration: 0.26, type: 'square', gain: 0.065 });
  }

  private playTone(options: ToneOptions): void {
    if (!this.context) {
      return;
    }

    const ctx = this.context;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = options.type;
    osc.frequency.value = options.frequency;

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(options.gain, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + options.duration + 0.03);
  }
}
