import { OUTLINE_MARK_ARCS, OUTLINE_MARK_VIEW_BOX } from "./outline-mark";

/**
 * First-visit loader, recreated from Outline's page loader (byoutline.co, Sadath's studio):
 * a plain theme-coloured veil with the Outline mark in the middle. The mark's four arcs start
 * dim and light up one by one, clockwise, as the page gets ready (DOM parsed, fonts ready,
 * above-the-fold images loaded, window load). Then the whole veil fades away to reveal the hero.
 *
 * - Fast loads never flash the logo: the mark only fades in after DELAY_MS. If everything is
 *   ready before that, the veil just fades out. Once the mark has appeared it stays for at
 *   least HOLD_MS so it never blinks.
 * - Shown at most once per browser session. It's static markup driven by `bootScript` (inline in
 *   <head>), not React state, so it appears before hydration, never on client-side navigation,
 *   and never without JavaScript (the loader is `display: none` unless the script opts in).
 * - Failsafes: the script ends it after MAX_MS; CSS hides it after 8s regardless.
 * - Reduced motion: the finished mark (all arcs lit, no fade-in) for RM_MS, then a short fade.
 * - While it shows, <html> has `data-boot` and `aria-busy`, and the page's entrance animations
 *   wait (globals.css). Arc progress is `data-boot-lit="0…4"` on <html>.
 */
export const BOOT_KEY = "booted";
const DELAY_MS = 420; // mark fade-in delay (and its 260ms fade, in globals.css)
const HOLD_MS = 740; // minimum time the mark is on screen once it has started to appear
const OUT_MS = 360; // veil fade-out
const MAX_MS = 6000;
const RM_MS = 600;

export const bootScript = `(function(){try{var d=document.documentElement;if(sessionStorage.getItem("${BOOT_KEY}"))return;sessionStorage.setItem("${BOOT_KEY}","1");var rm=matchMedia("(prefers-reduced-motion: reduce)").matches;d.setAttribute("data-boot","");d.setAttribute("aria-busy","true");d.setAttribute("data-boot-lit",rm?"4":"0");var t0=performance.now(),n=0,done=0;function on(t,e){return new Promise(function(r){t.addEventListener(e,function(){r()},{once:true})})}function dom(){return document.readyState==="loading"?on(document,"DOMContentLoaded"):Promise.resolve()}function fonts(){return document.fonts?document.fonts.ready:Promise.resolve()}function imgs(){return dom().then(function(){return Promise.all([].filter.call(document.images,function(i){return!i.complete&&i.loading!=="lazy"}).map(function(i){return Promise.race([on(i,"load"),on(i,"error")])}))})}function load(){return document.readyState==="complete"?Promise.resolve():on(window,"load")}function end(){if(done)return;done=1;var e=performance.now()-t0,w=rm?Math.max(0,${RM_MS}-e):e<${DELAY_MS}?0:Math.max(0,${HOLD_MS}-(e-${DELAY_MS}));setTimeout(function(){d.setAttribute("data-boot","out");setTimeout(function(){d.removeAttribute("data-boot");d.removeAttribute("data-boot-lit");d.removeAttribute("aria-busy")},${OUT_MS})},w)}function step(){n++;if(!rm)d.setAttribute("data-boot-lit",String(Math.min(n,4)));if(n>=4)end()}[dom,fonts,imgs,load].forEach(function(f){f().then(step,step)});setTimeout(function(){d.setAttribute("data-boot-lit","4");end()},${MAX_MS})}catch(e){}})();`;

export function BootLoader() {
  return (
    <div className="boot" role="status" aria-live="polite">
      <svg className="boot-mark" viewBox={OUTLINE_MARK_VIEW_BOX} aria-hidden focusable="false">
        {OUTLINE_MARK_ARCS.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <span className="sr-only">Loading</span>
    </div>
  );
}
