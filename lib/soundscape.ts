class AtlanticSoundscape {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    await this.start();
    return true;
  }

  public async start() {
    if (this.isPlaying) return;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.setupGraph(this.ctx);
    }

    if (this.ctx.state === "suspended") {
      await this.ctx.resume();
    }

    if (this.masterGain && this.ctx) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0.18, now + 1.8);
    }
    this.isPlaying = true;
  }

  public stop() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 1.0);
    this.isPlaying = false;
  }

  private setupGraph(ctx: AudioContext) {
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);
    this.masterGain = master;

    // 1. Filtered brown-like ocean surf noise modulated by slow tide LFO
    const bufferSize = ctx.sampleRate * 4;
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 2.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;
    noise.loop = true;

    const surfFilter = ctx.createBiquadFilter();
    surfFilter.type = "lowpass";
    surfFilter.frequency.value = 260;
    surfFilter.Q.value = 0.7;

    const tideLfo = ctx.createOscillator();
    tideLfo.type = "sine";
    tideLfo.frequency.value = 0.09; // ~11s Atlantic wave cycle
    const tideDepth = ctx.createGain();
    tideDepth.gain.value = 140;
    tideLfo.connect(tideDepth);
    tideDepth.connect(surfFilter.frequency);

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.38;

    noise.connect(surfFilter);
    surfFilter.connect(noiseGain);
    noiseGain.connect(master);

    noise.start();
    tideLfo.start();

    // 2. Subtle harmonic resonance (108 Hz & 162 Hz — calm 432 Hz fifth)
    const freqs = [108, 162];
    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = f;

      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.06 : 0.03;

      osc.connect(g);
      g.connect(master);
      osc.start();
    });
  }
}

export const soundscape = new AtlanticSoundscape();
