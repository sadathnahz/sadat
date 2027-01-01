/**
 * First-visit loader: a classic football bouncing with squash and stretch, spinning, over a
 * soft shadow that grows as it lands. Shown at most once per browser session.
 *
 * It's static markup controlled by `bootScript` (inline in <head>), not React state, so it
 * appears before hydration, never shows on client-side navigation, and the page still renders
 * normally without JavaScript (the loader is `display: none` unless the script opts in).
 *
 * Timing: at least MIN_MS, or until fonts and the DOM are ready if that takes longer (capped at
 * MAX_MS), then the ball pops and the overlay fades into the hero. Under reduced motion the ball
 * is shown still, briefly (RM_MS), with a plain fade. While it shows, <html> carries aria-busy
 * and the page's entrance animations wait.
 */
export const BOOT_KEY = "booted";
const MIN_MS = 1400;
const MAX_MS = 3500;
const RM_MS = 700;
const OUT_MS = 520;

export const bootScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("${BOOT_KEY}"))return;sessionStorage.setItem("${BOOT_KEY}","1");var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,min=rm?${RM_MS}:${MIN_MS};d.setAttribute("data-boot","");d.setAttribute("aria-busy","true");var t0=Date.now(),done=0;function end(){if(done)return;done=1;d.setAttribute("data-boot","out");setTimeout(function(){d.removeAttribute("data-boot");d.removeAttribute("aria-busy")},${OUT_MS})}setTimeout(end,${MAX_MS});function ready(){setTimeout(end,Math.max(0,min-(Date.now()-t0)))}var f=document.fonts&&document.fonts.ready;(f||Promise.resolve()).then(function(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ready):ready()})}catch(e){}})();`;

// ─── Ball geometry ───────────────────────────────────────────────────────────
// A classic truncated-icosahedron look in a 64×64 box: a central pentagon, five pentagons
// around it (clipped by the ball's edge), and the hexagon seams between them.
const C = 32;
const R = 27; // ball radius
const A = 8.6; // pentagon radius
const D = 24.5; // distance from centre to the outer pentagons
const rad = (deg: number) => (deg * Math.PI) / 180;
const pt = (cx: number, cy: number, r: number, deg: number): [number, number] => [
  cx + r * Math.cos(rad(deg)),
  cy + r * Math.sin(rad(deg)),
];
const f = (n: number) => +n.toFixed(2);
const poly = (pts: [number, number][]) => "M" + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join("L") + "Z";
const line = ([x1, y1]: [number, number], [x2, y2]: [number, number]) => `M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}`;

const angles = [0, 1, 2, 3, 4].map((k) => -90 + 72 * k);
const centre = angles.map((a) => pt(C, C, A, a));
const outer = angles.map((a) => {
  const [ox, oy] = pt(C, C, D, a);
  // Pointing inward: vertex 0 faces the centre pentagon's vertex.
  return [0, 1, 2, 3, 4].map((j) => pt(ox, oy, A, a + 180 + 72 * j));
});
const PATCHES = [poly(centre), ...outer.map(poly)].join("");
const SEAMS = [
  // centre vertex → the outer pentagon facing it
  ...angles.map((_, k) => line(centre[k], outer[k][0])),
  // closing edge of each hexagon: between neighbouring outer pentagons
  ...angles.map((_, k) => line(outer[k][4], outer[(k + 1) % 5][1])),
  // outer seams running off the edge of the ball
  ...angles.flatMap((a, k) => [2, 3].map((j) => line(outer[k][j], pt(...outer[k][j], 9, a)))),
].join("");

export function BootLoader() {
  return (
    <div className="boot" role="status" aria-label="Loading">
      <div className="boot-stage" aria-hidden>
        <div className="boot-ball">
          <svg viewBox="0 0 64 64" width="64" height="64">
            <defs>
              <clipPath id="boot-ball-clip">
                <circle cx={C} cy={C} r={R} />
              </clipPath>
              <radialGradient id="boot-ball-shade" cx="0.36" cy="0.3" r="0.8">
                <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.85" stopColor="#000" stopOpacity="0.18" />
                <stop offset="1" stopColor="#000" stopOpacity="0.32" />
              </radialGradient>
            </defs>
            <circle cx={C} cy={C} r={R} fill="#f6f6f3" />
            <g clipPath="url(#boot-ball-clip)">
              <g className="boot-spin">
                <path d={PATCHES} fill="#18181b" />
                <path d={SEAMS} stroke="#18181b" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.75" />
              </g>
            </g>
            {/* Lighting stays put while the patches spin underneath. */}
            <circle cx={C} cy={C} r={R} fill="url(#boot-ball-shade)" />
            <circle cx={C} cy={C} r={R - 0.6} fill="none" stroke="#18181b" strokeOpacity="0.85" strokeWidth="1.2" />
          </svg>
        </div>
        <div className="boot-shadow" />
      </div>
      <p className="boot-label" aria-hidden>
        Kicking off
      </p>
    </div>
  );
}
