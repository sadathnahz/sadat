"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = 'a[href], button, [role="button"], summary, label[for]';
const TEXT_ENTRY =
  'input:not([type="checkbox"], [type="radio"], [type="range"], [type="button"], [type="submit"]), textarea, select, [contenteditable]:not([contenteditable="false"])';

/**
 * A small filled dot that sits on the pointer. Over a link or button a thin ring appears
 * around it (trailing slightly with easing). Only on devices with a fine, hovering pointer
 * (hidden on touch). It never intercepts events (pointer-events: none), hands back the native
 * cursor over text fields, and under reduced motion the ring tracks exactly.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const d = dot.current;
    const r = ring.current;
    const root = d?.parentElement;
    if (!d || !r || !root || !fine.matches) return;

    document.documentElement.classList.add("dot-cursor");
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0, seen = false;

    const tick = () => {
      const k = reduce.matches ? 1 : 0.16;
      rx += (x - rx) * k;
      ry += (y - ry) * k;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        rx = x;
        ry = y;
      }
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const t = e.target as Element | null;
      root.dataset.state = t?.closest?.(TEXT_ENTRY) ? "hidden" : t?.closest?.(INTERACTIVE) ? "hover" : "";
      root.dataset.visible = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => {
      delete root.dataset.visible;
      root.dataset.state = "";
    };
    const down = () => (root.dataset.down = "1");
    const up = () => delete root.dataset.down;

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("dot-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  const layer = "pointer-events-none fixed left-0 top-0 mix-blend-difference";
  const fade = "opacity-0 transition-[transform,opacity,width,height,margin] duration-200 ease-[cubic-bezier(.2,.7,.2,1)] group-data-[visible]/cursor:opacity-100 group-data-[state=hidden]/cursor:!opacity-0";
  return (
    <div aria-hidden className="group/cursor hidden [@media(hover:hover)_and_(pointer:fine)]:block">
      <div ref={ring} className={`${layer} z-[70]`}>
        <div
          className={`-ml-2.5 -mt-2.5 h-5 w-5 rounded-full border border-white opacity-0 scale-75 transition-[transform,opacity] duration-200 ease-[cubic-bezier(.2,.7,.2,1)] group-data-[state=hover]/cursor:scale-100 group-data-[state=hover]/cursor:opacity-90 group-data-[state=hidden]/cursor:!opacity-0 group-data-[down]/cursor:scale-90`}
        />
      </div>
      <div ref={dot} className={`${layer} z-[71]`}>
        <div className={`-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white ${fade} group-data-[down]/cursor:scale-75`} />
      </div>
    </div>
  );
}
