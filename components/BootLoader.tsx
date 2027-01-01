import { SIGNATURE_TRANSFORM, SIGNATURE_VIEW, signatureTimeline } from "./signature-paths";

/**
 * First-visit loader: the "Sadath" signature writes itself stroke by stroke (in a warm-to-cool
 * gradient ink) in the middle of a
 * plain theme-coloured screen, then glides and shrinks into the header signature's spot while
 * the background fades away to reveal the hero. Shown at most once per browser session.
 *
 * It's static markup controlled by `bootScript` (inline in <head>), not React state, so it
 * appears before hydration, never shows on client-side navigation, and never without
 * JavaScript (the loader is `display: none` unless the script opts in).
 *
 * - Timing: it ends once the drawing has finished (DRAW_MS) and fonts + DOM are ready, capped
 *   at MAX_MS. The exit takes OUT_MS.
 * - Reduced motion: the finished signature shows for RM_MS, then a plain fade (no glide).
 * - While it shows, <html> has `data-boot` and `aria-busy`, and the page's entrance
 *   animations wait (globals.css). `data-sig="static"` makes the header signature start
 *   already drawn on this load, since the loader's signature lands on it.
 */
export const BOOT_KEY = "booted";
const SPEED = 1.9; // the loader writes ~1.9× faster than the hover replay
const START = 120;
const { strokes, starts, total } = signatureTimeline(SPEED);
const DRAW_MS = START + total + 200; // + a short beat on the finished signature
const MAX_MS = 3500;
const RM_MS = 700;
const OUT_MS = 720;

export const bootScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("${BOOT_KEY}"))return;sessionStorage.setItem("${BOOT_KEY}","1");var rm=matchMedia("(prefers-reduced-motion: reduce)").matches,min=rm?${RM_MS}:${DRAW_MS};d.setAttribute("data-boot","");d.setAttribute("data-sig","static");d.setAttribute("aria-busy","true");var t0=Date.now(),done=0;function fly(){var a=document.querySelector(".boot-sig"),b=document.querySelector("[data-signature-home]");if(!a||!b)return;var p=a.getBoundingClientRect(),q=b.getBoundingClientRect();if(!p.width||!q.width)return;a.style.setProperty("--bx",(q.left+q.width/2-p.left-p.width/2).toFixed(1)+"px");a.style.setProperty("--by",(q.top+q.height/2-p.top-p.height/2).toFixed(1)+"px");a.style.setProperty("--bs",(q.width/p.width).toFixed(3));d.setAttribute("data-boot-fly","")}function end(){if(done)return;done=1;if(!rm)try{fly()}catch(e){}d.setAttribute("data-boot","out");setTimeout(function(){d.removeAttribute("data-boot");d.removeAttribute("data-boot-fly");d.removeAttribute("aria-busy")},${OUT_MS})}setTimeout(end,${MAX_MS});function ready(){setTimeout(end,Math.max(0,min-(Date.now()-t0)))}var f=document.fonts&&document.fonts.ready;(f||Promise.resolve()).then(function(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ready):ready()})}catch(e){}})();`;

export function BootLoader() {
  const height = 96;
  const width = Math.round((height * SIGNATURE_VIEW.w) / SIGNATURE_VIEW.h);
  return (
    <div className="boot" role="status" aria-label="Loading">
      <svg
        className="boot-sig"
        viewBox={`0 0 ${SIGNATURE_VIEW.w} ${SIGNATURE_VIEW.h}`}
        width={width}
        height={height}
        aria-hidden
      >
        {/* Warm-to-cool ink along the signature's width: as the pen moves left to right the colour
            sweeps with it. Stop colours are theme tokens (--sig-1…4 in globals.css). */}
        <defs>
          <linearGradient id="boot-ink" gradientUnits="userSpaceOnUse" x1="8" y1="0" x2={SIGNATURE_VIEW.w - 8} y2="0">
            <stop offset="0" className="boot-stop-1" />
            <stop offset="0.38" className="boot-stop-2" />
            <stop offset="0.7" className="boot-stop-3" />
            <stop offset="1" className="boot-stop-4" />
          </linearGradient>
        </defs>
        <g
          fill="none"
          stroke="url(#boot-ink)"
          strokeWidth={2.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          transform={SIGNATURE_TRANSFORM}
        >
          {strokes.map((s, i) => (
            <path
              key={i}
              d={s.d}
              pathLength={1}
              className="boot-draw"
              style={{ ["--dur" as string]: `${s.dur}ms`, ["--delay" as string]: `${START + starts[i]}ms` }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}
