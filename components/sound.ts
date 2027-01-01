"use client";

/**
 * Synthesised sound (Web Audio, no audio files).
 *
 *   UI tones ──► lowpass ──► ui gain ──────────────┐
 *                                                   ├──► destination
 *   ambience ──► amb gain (fade) ──► duck gain ─────┘
 *
 * - UI sounds: short enveloped oscillators, kept quiet so they read as texture. Always on,
 *   but silent until the browser allows audio (the visitor's first click, tap or key).
 * - Ambience: a soft snowfall/wind bed made from looping filtered noise with slow swells.
 *   It sits well below the UI sounds, and every UI sound briefly ducks it so hovers and
 *   clicks always stay clearly audible on top.
 */
let ctx: AudioContext | null = null;
let uiIn: AudioNode | null = null;
let duck: GainNode | null = null;

type UA = { userActivation?: { isActive: boolean; hasBeenActive: boolean } };
const activation = () => (typeof navigator === "undefined" ? undefined : (navigator as Navigator & UA).userActivation);
/** Inside a user gesture right now (or no way to tell, in older browsers). */
const inGesture = () => activation()?.isActive ?? true;

/**
 * The audio context, or null while the browser still blocks audio. Sounds requested before
 * the first gesture are dropped rather than queued, so nothing bursts out when audio unlocks.
 */
function audio() {
  if (typeof window === "undefined") return null;
  if (!ctx && !inGesture()) return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 5200;
    const ui = ctx.createGain();
    ui.gain.value = 0.6;
    filter.connect(ui).connect(ctx.destination);
    uiIn = filter;
    duck = ctx.createGain();
    duck.gain.value = 1;
    duck.connect(ctx.destination);
  }
  if (ctx.state === "running") return ctx;
  if (!inGesture()) return null;
  void ctx.resume();
  return ctx;
}

/** Dip the ambience for a moment so a UI sound sits clearly on top of it. */
function duckAmbience(depth = 0.25) {
  if (!ctx || !duck || !amb) return;
  const t = ctx.currentTime;
  duck.gain.cancelScheduledValues(t);
  duck.gain.setValueAtTime(duck.gain.value, t);
  duck.gain.linearRampToValueAtTime(depth, t + 0.02); // fast dip
  duck.gain.setTargetAtTime(1, t + 0.14, 0.18); // gentle recovery (~0.6s)
}

type Tone = { freq: number; to?: number; dur: number; gain: number; type?: OscillatorType; delay?: number };

function tone({ freq, to, dur, gain, type = "sine", delay = 0 }: Tone) {
  const c = audio();
  if (!c || !uiIn) return;
  const t = c.currentTime + delay;
  const osc = c.createOscillator();
  const env = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t + dur);
  env.gain.setValueAtTime(0.0001, t);
  env.gain.exponentialRampToValueAtTime(gain, t + 0.004);
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(env).connect(uiIn);
  osc.start(t);
  osc.stop(t + dur + 0.03);
}

export const sfx = {
  /** Hover: a faint, high tick. */
  hover: () => {
    duckAmbience(0.35);
    tone({ freq: 2400, to: 2000, dur: 0.03, gain: 0.012 });
  },
  /** Press: a soft, woody tap. */
  click: () => {
    duckAmbience();
    tone({ freq: 760, to: 480, dur: 0.07, gain: 0.045, type: "triangle" });
    tone({ freq: 1900, dur: 0.02, gain: 0.01 });
  },
  /** Toggle: two quick notes, rising for on, falling for off. */
  toggle: (on: boolean) => {
    duckAmbience();
    const [a, b] = on ? [660, 990] : [880, 590];
    tone({ freq: a, dur: 0.08, gain: 0.04, type: "triangle" });
    tone({ freq: b, dur: 0.11, gain: 0.04, type: "triangle", delay: 0.06 });
  },
};

// ─── Ambience ────────────────────────────────────────────────────────────────

const AMB_LEVEL = 0.03; // master level of the bed: quiet, well under the UI sounds
const FADE_IN = 4; // seconds
const FADE_OUT = 1.8;

type Ambience = { gain: GainNode; stop: (when: number) => void };
let amb: Ambience | null = null;
let stopTimer: ReturnType<typeof setTimeout> | undefined;

/**
 * Noise that loops without a click: the buffer's tail is crossfaded into its head,
 * so the loop point is inaudible. `brown` integrates white noise for a softer, darker hush.
 */
function noiseBuffer(c: AudioContext, seconds: number, brown: boolean) {
  const rate = c.sampleRate;
  const len = Math.floor(seconds * rate);
  const xf = Math.floor(0.5 * rate);
  const raw = new Float32Array(len + xf);
  let last = 0;
  for (let i = 0; i < raw.length; i++) {
    const w = Math.random() * 2 - 1;
    if (brown) {
      last = (last + 0.02 * w) / 1.02;
      raw[i] = last * 3.5;
    } else {
      raw[i] = w * 0.5;
    }
  }
  const buf = c.createBuffer(1, len, rate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = raw[i];
  // Equal-power crossfade of the extra tail into the start.
  for (let i = 0; i < xf; i++) {
    const k = i / xf;
    data[i] = raw[i] * Math.sin((k * Math.PI) / 2) + raw[len + i] * Math.cos((k * Math.PI) / 2);
  }
  return buf;
}

/** A slow sine LFO driving `param` around its current value by ±depth. */
function lfo(c: AudioContext, param: AudioParam, hz: number, depth: number) {
  const o = c.createOscillator();
  o.frequency.value = hz;
  const g = c.createGain();
  g.gain.value = depth;
  o.connect(g).connect(param);
  return o;
}

function buildAmbience(c: AudioContext): Ambience {
  const out = c.createGain();
  out.gain.value = 0;
  out.connect(duck!);
  const sources: AudioScheduledSourceNode[] = [];

  // 1) Hush: deep brown noise, low-passed, swelling very slowly. The body of the snowfall.
  const hush = c.createBufferSource();
  hush.buffer = noiseBuffer(c, 9, true);
  hush.loop = true;
  const hushLp = c.createBiquadFilter();
  hushLp.type = "lowpass";
  hushLp.frequency.value = 400;
  hushLp.Q.value = 0.3;
  const hushGain = c.createGain();
  hushGain.gain.value = 0.7;
  hush.connect(hushLp).connect(hushGain).connect(out);
  sources.push(hush, lfo(c, hushGain.gain, 0.03, 0.15), lfo(c, hushLp.frequency, 0.02, 90));

  // 2) Wind: airy noise through a gently sweeping band-pass, faded in and out by its own swell.
  const wind = c.createBufferSource();
  wind.buffer = noiseBuffer(c, 7, false);
  wind.loop = true;
  const bp = c.createBiquadFilter();
  bp.type = "bandpass";
  bp.frequency.value = 600;
  bp.Q.value = 0.7;
  const windGain = c.createGain();
  windGain.gain.value = 0.06;
  wind.connect(bp).connect(windGain).connect(out);
  sources.push(wind, lfo(c, bp.frequency, 0.04, 160), lfo(c, windGain.gain, 0.035, 0.035));

  // 3) Air: a whisper of high, soft hiss for the "falling flakes" texture.
  const air = c.createBufferSource();
  air.buffer = noiseBuffer(c, 5, false);
  air.loop = true;
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 4200;
  const airLp = c.createBiquadFilter();
  airLp.type = "lowpass";
  airLp.frequency.value = 6000;
  const airGain = c.createGain();
  airGain.gain.value = 0.012;
  air.connect(hp).connect(airLp).connect(airGain).connect(out);
  sources.push(air, lfo(c, airGain.gain, 0.05, 0.005));

  const t = c.currentTime;
  sources.forEach((s) => s.start(t));
  return {
    gain: out,
    stop: (when) => {
      sources.forEach((s) => s.stop(when));
      setTimeout(() => out.disconnect(), Math.max(0, (when - c.currentTime) * 1000) + 100);
    },
  };
}

/**
 * Fade the snowfall ambience in or out. Call `ambience(true)` only from (or after) a user
 * gesture, since browsers keep audio suspended until then.
 */
export function ambience(on: boolean) {
  if (on) {
    const c = audio();
    if (!c || !duck) return;
    clearTimeout(stopTimer);
    if (!amb) amb = buildAmbience(c);
    const g = amb.gain.gain;
    const t = c.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(AMB_LEVEL, t + FADE_IN);
  } else {
    if (!ctx || !amb) return;
    const cur = amb;
    const g = cur.gain.gain;
    const t = ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(0, t + FADE_OUT);
    clearTimeout(stopTimer);
    stopTimer = setTimeout(() => {
      if (amb === cur) amb = null;
      cur.stop(ctx!.currentTime + 0.05);
    }, FADE_OUT * 1000 + 50);
  }
}

/** True once the audio context is running (a gesture has unlocked it). */
export const audioUnlocked = () => ctx?.state === "running";
