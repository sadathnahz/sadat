/**
 * First-visit loader: a bouncing football, shown at most once per browser session.
 *
 * It's static markup controlled by `bootScript` (inline in <head>), not React state, so it never
 * appears on client-side navigation and the page still renders normally without JavaScript.
 * The script skips it under reduced motion, and ends it once fonts are ready (min ~0.45s,
 * max 0.9s). While it shows, <html> carries aria-busy and the page's entrance animations wait.
 */
export const BOOT_KEY = "booted";

export const bootScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("${BOOT_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)return;sessionStorage.setItem("${BOOT_KEY}","1");d.setAttribute("data-boot","");d.setAttribute("aria-busy","true");var t0=Date.now(),done=0;function end(){if(done)return;done=1;d.setAttribute("data-boot","out");setTimeout(function(){d.removeAttribute("data-boot");d.removeAttribute("aria-busy")},280)}setTimeout(end,900);function ready(){setTimeout(end,Math.max(0,450-(Date.now()-t0)))}var f=document.fonts&&document.fonts.ready;(f||Promise.resolve()).then(function(){document.readyState==="loading"?document.addEventListener("DOMContentLoaded",ready):ready()})}catch(e){}})();`;

export function BootLoader() {
  return (
    <div className="boot" role="status" aria-label="Loading">
      <div className="boot-ball">
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden>
          <defs>
            <clipPath id="boot-ball-clip">
              <circle cx="24" cy="24" r="21" />
            </clipPath>
          </defs>
          <circle cx="24" cy="24" r="21" fill="var(--bg)" stroke="currentColor" strokeWidth="2" />
          <g clipPath="url(#boot-ball-clip)" fill="currentColor">
            <path d="M24 16.8L30.8 21.8L28.2 29.8L19.8 29.8L17.2 21.8Z" />
            <path d="M24 10.7L18.1 6.4L20.4 -0.5L27.6 -0.5L29.9 6.4ZM36.6 19.9L38.9 13L46.1 13L48.4 19.9L42.5 24.2ZM31.9 34.8L39.1 34.8L41.4 41.7L35.5 46L29.6 41.7ZM16.1 34.8L18.4 41.7L12.5 46L6.6 41.7L8.9 34.8ZM11.4 19.9L5.5 24.2L-0.4 19.9L1.9 13L9.1 13Z" />
            <path d="M24 16.8L24 10.5M30.8 21.8L36.8 19.8M28.2 29.8L31.9 34.9M19.8 29.8L16.1 34.9M17.2 21.8L11.2 19.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      </div>
      <div className="boot-shadow" aria-hidden />
    </div>
  );
}
