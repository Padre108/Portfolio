/*
 * Seasonal tunes, played with the Web Audio API: no audio files to download and no recordings to license.
 * All three melodies are public-domain compositions:
 *   Jingle Bells (James Lord Pierpont, 1857), Auld Lang Syne (traditional),
 *   Toccata and Fugue in D minor, BWV 565 (attributed to J. S. Bach).
 */

/** [MIDI note or null for a rest, length in beats] */
type Note = [number | null, number];

export interface Tune {
  bpm: number;
  voice: "bell" | "organ";
  notes: Note[];
  /** Optional sustained bass note (MIDI) held under each loop. */
  drone?: number;
}

const C4 = 60, D4 = 62, E4 = 64, F4 = 65, G4 = 67, A4 = 69, Cs4 = 61;
const C5 = 72, D5 = 74, E5 = 76, F5 = 77, G5 = 79, A5 = 81, Cs5 = 73;

export const tunes: Record<"christmas" | "newyear" | "halloween", Tune> = {
  christmas: {
    bpm: 168,
    voice: "bell",
    // Jingle Bells, chorus (in C, an octave up so it sounds like a music box)
    notes: [
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5],
      [E5, 4],
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
      [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5],
      [E5, 1], [D5, 1], [D5, 1], [E5, 1],
      [D5, 2], [G5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [E5, 1], [E5, 2],
      [E5, 1], [G5, 1], [C5, 1.5], [D5, 0.5],
      [E5, 4],
      [F5, 1], [F5, 1], [F5, 1.5], [F5, 0.5],
      [F5, 1], [E5, 1], [E5, 1], [E5, 0.5], [E5, 0.5],
      [G5, 1], [G5, 1], [F5, 1], [D5, 1],
      [C5, 4],
      [null, 2],
    ],
  },
  newyear: {
    bpm: 96,
    voice: "bell",
    // Auld Lang Syne (in F)
    notes: [
      [C5, 1],
      [F5, 1.5], [F5, 0.5], [F5, 1], [A5, 1],
      [G5, 1.5], [F5, 0.5], [G5, 1], [A5, 1],
      [F5, 1.5], [F5, 0.5], [A5, 1], [C5 + 12, 1],
      [D5 + 12, 3], [D5 + 12, 1],
      [C5 + 12, 1.5], [A5, 0.5], [A5, 1], [F5, 1],
      [G5, 1.5], [F5, 0.5], [G5, 1], [A5, 1],
      [F5, 1.5], [D5, 0.5], [D5, 1], [C5, 1],
      [F5, 3], [null, 2],
    ],
  },
  halloween: {
    bpm: 72,
    voice: "organ",
    drone: 38, // low D pedal
    // Toccata in D minor, opening
    notes: [
      [A5, 0.25], [G5, 0.25], [A5, 2.5],
      [G5, 0.25], [F5, 0.25], [E5, 0.25], [D5, 0.25], [Cs5, 0.5], [D5, 2.5],
      [A4, 0.25], [G4, 0.25], [A4, 2.5],
      [E4, 0.5], [F4, 0.5], [Cs4, 0.5], [D4, 3],
      [null, 1.5],
    ],
  },
};

const freq = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Plays a tune on loop until stop() is called. Must be started from a click (browser autoplay rules). */
export function playTune(tune: Tune): { stop: () => void } {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new Ctx();
  const master = ctx.createGain();
  master.gain.value = 0.16;
  master.connect(ctx.destination);

  const organWave = ctx.createPeriodicWave(new Float32Array([0, 0, 0, 0, 0, 0]), new Float32Array([0, 1, 0.55, 0.3, 0.22, 0.12]));
  const beat = 60 / tune.bpm;
  const loopBeats = tune.notes.reduce((n, [, len]) => n + len, 0);

  const voice = (midi: number, at: number, len: number, gain = 1) => {
    const g = ctx.createGain();
    g.connect(master);
    if (tune.voice === "bell") {
      // music-box bell: sine + a quiet octave partial, sharp attack, ringing decay
      [1, 2.01].forEach((mult, i) => {
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = freq(midi) * mult;
        const og = ctx.createGain();
        og.gain.value = i === 0 ? 1 : 0.25;
        o.connect(og).connect(g);
        o.start(at);
        o.stop(at + Math.max(len, 1.2) + 0.1);
      });
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(gain, at + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, at + Math.max(len, 1.2));
    } else {
      const o = ctx.createOscillator();
      o.setPeriodicWave(organWave);
      o.frequency.value = freq(midi);
      o.connect(g);
      o.start(at);
      o.stop(at + len + 0.3);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.linearRampToValueAtTime(gain * 0.55, at + 0.03);
      g.gain.setValueAtTime(gain * 0.55, at + len);
      g.gain.linearRampToValueAtTime(0.0001, at + len + 0.25);
    }
  };

  // Schedule one loop ahead at a time.
  let next = ctx.currentTime + 0.05;
  const scheduleLoop = () => {
    let t = next;
    if (tune.drone) voice(tune.drone, t, loopBeats * beat - 0.3, 0.5);
    for (const [midi, len] of tune.notes) {
      if (midi !== null) voice(midi, t, len * beat * 0.95);
      t += len * beat;
    }
    next = t;
  };
  scheduleLoop();
  const timer = window.setInterval(() => {
    if (next - ctx.currentTime < 1.5) scheduleLoop();
  }, 250);

  return {
    stop: () => {
      window.clearInterval(timer);
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.08);
      window.setTimeout(() => void ctx.close(), 400);
    },
  };
}
