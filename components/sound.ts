"use client";

/**
 * Tiny synthesised UI sounds (Web Audio, no audio files).
 * Each sound is a short enveloped oscillator through a soft low-pass filter,
 * kept very quiet so it reads as texture rather than feedback.
 */
let ctx: AudioContext | null = null;
let out: AudioNode | null = null;

function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 5200;
    const master = ctx.createGain();
    master.gain.value = 0.6;
    filter.connect(master).connect(ctx.destination);
    out = filter;
  }
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

type Tone = { freq: number; to?: number; dur: number; gain: number; type?: OscillatorType; delay?: number };

function tone({ freq, to, dur, gain, type = "sine", delay = 0 }: Tone) {
  const c = audio();
  if (!c || !out) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const env = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(env).connect(out);
  osc.start(t);
  osc.stop(t + dur + 0.03);
}

export const sfx = {
  /** Hover: a faint, high tick. */
  hover: () => tone({ freq: 2400, to: 2000, dur: 0.03, gain: 0.012 }),
  /** Press: a soft, woody tap. */
  click: () => {
    tone({ freq: 760, to: 480, dur: 0.07, gain: 0.045, type: "triangle" });
    tone({ freq: 1900, dur: 0.02, gain: 0.01 });
  },
  /** Toggle: two quick notes, rising for on, falling for off. */
  toggle: (on: boolean) => {
    const [a, b] = on ? [660, 990] : [880, 590];
    tone({ freq: a, dur: 0.08, gain: 0.04, type: "triangle" });
    tone({ freq: b, dur: 0.11, gain: 0.04, type: "triangle", delay: 0.06 });
  },
};
