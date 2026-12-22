/**
 * Luxury Parisian Christmas Music Box & Celesta Synthesizer (Web Audio API).
 * Zero external MP3 dependencies, instant playback on QR scan, 100% royalty-free.
 * Plays an enchanting music-box rendition of classic Christmas melodies while the
 * velvet curtains are closed, then triggers a shimmering harp & bell glissando
 * and silky fade-out as the curtains open with sparkles.
 */

type NoteEvent = {
  /** Midi note number (null = rest) */
  melody: number | null;
  /** Optional harmony / harp chord midi notes */
  chord?: number[];
  /** Duration in beats */
  beats: number;
};

// Classic festive Christmas melody ("We Wish You a Merry Christmas" -> "Jingle Bells" music box)
const CHRISTMAS_SCORE: NoteEvent[] = [
  // "We wish you a Merry Christmas" (in F major / warm music-box register)
  { melody: 72, beats: 1 }, // C5
  { melody: 77, chord: [65, 69, 72], beats: 1 }, // F5
  { melody: 77, beats: 0.5 },
  { melody: 79, beats: 0.5 },
  { melody: 77, beats: 0.5 },
  { melody: 76, beats: 0.5 },
  { melody: 74, chord: [62, 65, 70], beats: 1 }, // D5
  { melody: 74, beats: 1 },
  { melody: 74, beats: 1 },

  // "We wish you a Merry Christmas"
  { melody: 79, chord: [67, 70, 72], beats: 1 }, // G5
  { melody: 79, beats: 0.5 },
  { melody: 81, beats: 0.5 },
  { melody: 79, beats: 0.5 },
  { melody: 77, beats: 0.5 },
  { melody: 76, chord: [60, 64, 67], beats: 1 }, // E5
  { melody: 72, beats: 1 },
  { melody: 72, beats: 1 },

  // "We wish you a Merry Christmas"
  { melody: 81, chord: [65, 69, 72], beats: 1 }, // A5
  { melody: 81, beats: 0.5 },
  { melody: 82, beats: 0.5 },
  { melody: 81, beats: 0.5 },
  { melody: 79, beats: 0.5 },
  { melody: 77, chord: [62, 65, 70], beats: 1 }, // F5
  { melody: 74, beats: 1 },
  { melody: 72, beats: 0.5 },
  { melody: 72, beats: 0.5 },

  // "And a Happy New Year"
  { melody: 74, chord: [67, 70, 74], beats: 1 }, // D5
  { melody: 79, chord: [60, 64, 67], beats: 1 }, // G5
  { melody: 76, beats: 1 }, // E5
  { melody: 77, chord: [65, 69, 72, 77], beats: 2.5 }, // F5 (warm hold)
  { melody: null, beats: 0.5 },

  // Gentle music-box bridge ("Jingle Bells / Vive le Vent" sparkle phrase)
  { melody: 81, chord: [65, 69, 72], beats: 1 }, // A5
  { melody: 81, beats: 1 },
  { melody: 81, beats: 2 },
  { melody: 81, chord: [65, 69, 72], beats: 1 },
  { melody: 81, beats: 1 },
  { melody: 81, beats: 2 },
  { melody: 81, chord: [65, 69, 72], beats: 1 },
  { melody: 84, beats: 1 }, // C6
  { melody: 77, chord: [65, 69, 72], beats: 1.5 }, // F5
  { melody: 79, beats: 0.5 }, // G5
  { melody: 81, chord: [65, 69, 72, 77], beats: 3 }, // A5
  { melody: null, beats: 1 },
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class ChristmasMusicBox {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private delayFeedback: GainNode | null = null;
  private schedulerTimer: number | null = null;
  private noteIndex = 0;
  private nextNoteTime = 0;
  private isPlaying = false;
  private isFadingOut = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.32, ctx.currentTime);
    master.connect(ctx.destination);

    // Dreamy Parisian music-box shimmer delay (subtle stereo-like echo)
    const delay = ctx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.28, ctx.currentTime);
    const feedback = ctx.createGain();
    feedback.gain.setValueAtTime(0.26, ctx.currentTime);
    const wetFilter = ctx.createBiquadFilter();
    wetFilter.type = 'lowpass';
    wetFilter.frequency.setValueAtTime(2800, ctx.currentTime);

    delay.connect(wetFilter);
    wetFilter.connect(feedback);
    feedback.connect(delay);
    wetFilter.connect(master);

    this.ctx = ctx;
    this.masterGain = master;
    this.delayNode = delay;
    this.delayFeedback = feedback;
    return ctx;
  }

  /** Play a single crystal-clear Parisian celesta / music-box note */
  private triggerCelesta(midi: number, time: number, duration: number, velocity = 0.24) {
    if (!this.ctx || !this.masterGain || !this.delayNode) return;
    const freq = midiToFreq(midi);

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    // Fundamental pure tone + bell harmonic overtone
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, time);

    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, time);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.16, time);
    harmonicGain.gain.exponentialRampToValueAtTime(0.001, time + Math.min(duration * 0.65, 0.55));

    env.gain.setValueAtTime(0.0001, time);
    env.gain.linearRampToValueAtTime(velocity, time + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0008, time + Math.max(duration * 1.45, 0.9));

    osc1.connect(env);
    osc2.connect(harmonicGain);
    harmonicGain.connect(env);

    env.connect(this.masterGain);
    env.connect(this.delayNode);

    const stopAt = time + Math.max(duration * 1.55, 1.1);
    osc1.start(time);
    osc2.start(time);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
  }

  /** Soft warm harp arpeggio chord underneath melody */
  private triggerHarpChord(notes: number[], time: number) {
    notes.forEach((midi, idx) => {
      this.triggerCelesta(midi, time + idx * 0.045, 1.4, 0.075);
    });
  }

  private schedule = () => {
    if (!this.ctx || !this.isPlaying || this.isFadingOut) return;
    const beatSec = 60 / 118; // Cozy festive music-box tempo

    while (this.nextNoteTime < this.ctx.currentTime + 0.25) {
      const ev = CHRISTMAS_SCORE[this.noteIndex % CHRISTMAS_SCORE.length];
      const dur = ev.beats * beatSec;

      if (ev.chord) {
        this.triggerHarpChord(ev.chord, this.nextNoteTime);
      }
      if (ev.melody !== null) {
        this.triggerCelesta(ev.melody, this.nextNoteTime, dur, 0.24);
      }

      this.nextNoteTime += dur;
      this.noteIndex = (this.noteIndex + 1) % CHRISTMAS_SCORE.length;
    }
  };

  /** Attempt to start Christmas music. Returns true if audio is actively running, false if browser awaits user tap. */
  async start(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isFadingOut = false;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }

    if ((ctx.state as string) !== 'running') {
      return false;
    }

    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.setValueAtTime(0.32, ctx.currentTime);
    }

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.noteIndex = 0;
      this.nextNoteTime = ctx.currentTime + 0.06;
      this.schedule();
      this.schedulerTimer = window.setInterval(this.schedule, 90);
    }
    return true;
  }

  /** Play magical shimmering sparkle glissando as the velvet curtains glide open, then smoothly fade out. */
  async playCurtainRevealFinale(fadeDurationSec = 2.1): Promise<void> {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return;
      }
    }

    // Stop loop scheduling so only the magical reveal harp glissando sings out cleanly
    this.isFadingOut = true;
    this.isPlaying = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }

    const now = ctx.currentTime + 0.02;
    if (this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.38, now);
    }

    // Shimmering Fmaj9 magical harp & stardust ascending glissando
    const sparkleNotes = [65, 69, 72, 76, 77, 79, 81, 84, 88, 89, 91, 93, 96];
    sparkleNotes.forEach((midi, i) => {
      this.triggerCelesta(midi, now + i * 0.068, 1.3, 0.19 - i * 0.005);
    });

    // Smooth silky fade-out finishing right as the curtains vanish
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(0.38, now + 0.9);
      this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeDurationSec);
    }

    window.setTimeout(() => {
      this.stop();
    }, Math.ceil((fadeDurationSec + 0.25) * 1000));
  }

  stop() {
    this.isPlaying = false;
    this.isFadingOut = false;
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    if (this.ctx && this.masterGain) {
      try {
        this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);
      } catch {
        // ignore closed audio context
      }
    }
  }

  destroy() {
    this.stop();
    if (this.delayFeedback) {
      try {
        this.delayFeedback.disconnect();
      } catch {
        // noop
      }
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
