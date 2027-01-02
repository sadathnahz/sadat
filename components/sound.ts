"use client";

import { readEffect } from "./prefs";

/**
 * UI sounds, character "Soft": warm, rounded and quiet. Synthesised with Web Audio (no files).
 *
 *   tone (sine / triangle, soft attack, exponential decay)
 *     └─► voice low-pass (per tone, rounds off the edge)
 *           └─► bus low-pass 1.6 kHz ─► master gain ─► destination
 *
 * - Pitches sit low (about 400–900 Hz) and every tone has a few milliseconds of attack, so
 *   nothing clicks or ticks; a short exponential tail makes each sound feel like a soft tap.
 * - On by default; the header speaker icon turns them off (`fx-sounds`, see prefs.ts).
 * - Silent until the browser allows audio (the visitor's first click, tap or key). Sounds
 *   requested before that are dropped rather than queued, so nothing bursts out on unlock.
 */
let ctx: AudioContext | null = null;
let bus: AudioNode | null = null;

type UA = { userActivation?: { isActive: boolean; hasBeenActive: boolean } };
const activation = () => (typeof navigator === "undefined" ? undefined : (navigator as Navigator & UA).userActivation);
/** Inside a user gesture right now (or no way to tell, in older browsers). */
const inGesture = () => activation()?.isActive ?? true;

/** The audio context, or null while the browser still blocks audio. */
function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx && !inGesture()) return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1600;
    lp.Q.value = 0.5;
    const master = ctx.createGain();
    master.gain.value = 0.5;
    lp.connect(master).connect(ctx.destination);
    bus = lp;
  }
  if (ctx.state === "running") return ctx;
  if (!inGesture()) return null;
  void ctx.resume();
  return ctx;
}

type Tone = {
  freq: number;
  /** Glide to this pitch over the tone (a gentle drop reads as "soft"). */
  to?: number;
  /** Total length in seconds, attack included. */
  dur: number;
  /** Peak level (linear). Everything here is well under 0.05. */
  gain: number;
  type?: OscillatorType;
  /** Attack time in seconds: long enough that the onset never clicks. */
  attack?: number;
  delay?: number;
  /** Per-voice low-pass cutoff. */
  cutoff?: number;
};

function tone({ freq, to, dur, gain, type = "sine", attack = 0.008, delay = 0, cutoff = 2200 }: Tone) {
  const c = audio();
  if (!c || !bus) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const lp = c.createBiquadFilter();
  const env = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  lp.type = "lowpass";
  lp.frequency.value = cutoff;
  lp.Q.value = 0.3;
  env.gain.setValueAtTime(0, t);
  env.gain.linearRampToValueAtTime(gain, t + attack); // soft onset
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur); // short exponential tail
  osc.connect(lp).connect(env).connect(bus);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

/** Sounds play only while the speaker switch is on (default on). */
const enabled = () => readEffect("sounds");

export const sfx = {
  /** Hover: a barely-there sine breath, just under the threshold of attention. */
  hover: () => {
    if (!enabled()) return;
    tone({ freq: 640, to: 600, dur: 0.07, gain: 0.0055, attack: 0.012, cutoff: 1400 });
  },
  /** Press: a warm, soft tap. A rounded triangle body with a faint sine an octave up. */
  click: () => {
    if (!enabled()) return;
    tone({ freq: 520, to: 420, dur: 0.11, gain: 0.03, type: "triangle", attack: 0.005, cutoff: 1500 });
    tone({ freq: 840, to: 780, dur: 0.06, gain: 0.006, attack: 0.004, cutoff: 1800 });
  },
  /**
   * Toggle: two soft sine notes, a rising fifth for on and a falling one for off.
   * `force` plays even while sounds are off (so switching sounds off is still confirmed).
   */
  toggle: (on: boolean, force = false) => {
    if (!force && !enabled()) return;
    const [a, b] = on ? [494, 740] : [740, 494];
    tone({ freq: a, dur: 0.12, gain: 0.022, attack: 0.008 });
    tone({ freq: b, dur: 0.18, gain: 0.022, attack: 0.01, delay: 0.07 });
  },
};
