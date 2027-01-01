/**
 * The "Sadath" signature strokes, shared by the live <Signature> (client) and the first-load
 * loader (server-rendered markup). Original artwork drawn for this site.
 * TODO: swap for Sadath's real signature path if they have one.
 */
export const SIGNATURE_VIEW = { w: 150, h: 70 };
/** Applied to the stroke group so the upright letters lean slightly. */
export const SIGNATURE_TRANSFORM = "skewX(-4) translate(4 0)";
export const SIGNATURE_STROKES = [
  // S, written on its own.
  { d: "M31 17C25 11 12 13 13 23C14 31 30 33 30 45C30 55 17 59 11 52", dur: 520 },
  // "adath" in one connected line; the d and h ascenders are narrow loops.
  {
    d: "M51 40C45 34 36 38 36 47C36 56 46 57 51 47C51.5 44 52 41 52 39C51 46 50 55 55 56C58 56 60 44 68 39C63 35 56 40 56 48C56 56 66 57 70 47C72 36 74 14 72 12C70 14 70 36 71 50C71 55 73 57 77 55C79 48 82 39 89 39C84 35 76 40 76 48C76 56 86 57 90 47C90 52 90 56 95 56C98 54 100 40 101 20C101 36 100 50 103 55C105 57 108 56 111 53C115 44 120 20 117 13C114 9 110 18 112 30C113 40 112 50 112 56C114 46 118 39 124 39C130 39 131 46 131 52C131 56 134 57 139 54",
    dur: 1700,
  },
  // t-bar.
  { d: "M94 29C100 28.5 106 28.5 112 28", dur: 200 },
];
export const SIGNATURE_GAP = 90;

/** Start time of each stroke at a given speed (1 = the normal hand-written pace). */
export function signatureTimeline(speed = 1) {
  const strokes = SIGNATURE_STROKES.map((s) => ({ ...s, dur: Math.round(s.dur / speed) }));
  const gap = Math.round(SIGNATURE_GAP / speed);
  const starts = strokes.map((_, i) => strokes.slice(0, i).reduce((t, s) => t + s.dur + gap, 0));
  const total = starts[starts.length - 1] + strokes[strokes.length - 1].dur;
  return { strokes, starts, total };
}
