// Gentle romantic music-box synthesizer using Web Audio API (no external MP3 needed)

const MELODY_NOTES: Array<{ freq: number; dur: number }> = [
  // Sweet warm chord progression arpeggio (C - G/B - Am - F - C - G - F - C)
  { freq: 523.25, dur: 0.48 }, // C5
  { freq: 659.25, dur: 0.48 }, // E5
  { freq: 783.99, dur: 0.48 }, // G5
  { freq: 659.25, dur: 0.48 }, // E5

  { freq: 493.88, dur: 0.48 }, // B4
  { freq: 587.33, dur: 0.48 }, // D5
  { freq: 783.99, dur: 0.48 }, // G5
  { freq: 587.33, dur: 0.48 }, // D5

  { freq: 440.0, dur: 0.48 },  // A4
  { freq: 523.25, dur: 0.48 }, // C5
  { freq: 659.25, dur: 0.48 }, // E5
  { freq: 783.99, dur: 0.48 }, // G5

  { freq: 349.23, dur: 0.48 }, // F4
  { freq: 440.0, dur: 0.48 },  // A4
  { freq: 523.25, dur: 0.48 }, // C5
  { freq: 659.25, dur: 0.48 }, // E5

  { freq: 523.25, dur: 0.48 }, // C5
  { freq: 783.99, dur: 0.48 }, // G5
  { freq: 1046.5, dur: 0.72 }, // C6
  { freq: 987.77, dur: 0.24 }, // B5

  { freq: 880.0, dur: 0.48 },  // A5
  { freq: 783.99, dur: 0.48 }, // G5
  { freq: 659.25, dur: 0.48 }, // E5
  { freq: 587.33, dur: 0.48 }, // D5

  { freq: 523.25, dur: 0.48 }, // C5
  { freq: 659.25, dur: 0.48 }, // E5
  { freq: 587.33, dur: 0.48 }, // D5
  { freq: 523.25, dur: 0.96 }, // C5
];

class MusicBoxPlayer {
  private ctx: AudioContext | null = null;
  private timer: number | null = null;
  private index = 0;
  private playing = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private playTone(freq: number, duration: number, volume = 0.045) {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const harmonicGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(duration * 2.1, 0.9));

    harmonicGain.gain.setValueAtTime(0.0001, now);
    harmonicGain.gain.exponentialRampToValueAtTime(volume * 0.25, now + 0.015);
    harmonicGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.45);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + Math.max(duration * 2.2, 1.0));
    harmonic.stop(now + 0.55);
  }

  private scheduleNext() {
    if (!this.playing) return;
    const note = MELODY_NOTES[this.index % MELODY_NOTES.length];
    this.playTone(note.freq, note.dur);
    this.index += 1;
    this.timer = window.setTimeout(() => this.scheduleNext(), note.dur * 1000);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    if (this.playing) return true;
    this.playing = true;
    this.scheduleNext();
    return true;
  }

  public stop(): void {
    this.playing = false;
    if (this.timer !== null) {
      window.clearTimeout(this.timer);
      this.timer = null;
    }
  }

  public playChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }
    this.playTone(783.99, 0.28, 0.035);
    window.setTimeout(() => this.playTone(1046.5, 0.42, 0.04), 90);
  }

  public playKeyTap(): void {
    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') return;
    this.playTone(698.46, 0.12, 0.018);
  }
}

export const musicBox = new MusicBoxPlayer();
