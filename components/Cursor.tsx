"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE = 'a, button, [role="button"], [data-sound], summary, label, [tabindex]:not([tabindex="-1"])';
const TEXT_ENTRY =
  'input:not([type="checkbox"], [type="radio"], [type="range"], [type="button"], [type="submit"]), textarea, select, [contenteditable]:not([contenteditable="false"])';

/**
 * A small dot that follows the mouse and grows over things you can click. Only on devices with
 * a fine, hovering pointer; it hands back the native cursor over text fields, never intercepts
 * events (pointer-events: none), and tracks the pointer exactly (no easing) under reduced motion.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const el = dot.current;
    if (!el || !fine.matches) return;

    const root = document.documentElement;
    root.classList.add("dot-cursor");
    let x = -100, y = -100, cx = -100, cy = -100, raf = 0, seen = false;

    const tick = () => {
      const k = reduce.matches ? 1 : 0.35;
      cx += (x - cx) * k;
      cy += (y - cy) * k;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      raf = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!seen) {
        seen = true;
        cx = x;
        cy = y;
      }
      const t = e.target as Element | null;
      el.dataset.state = t?.closest?.(TEXT_ENTRY) ? "hidden" : t?.closest?.(INTERACTIVE) ? "hover" : "";
      el.dataset.visible = "1";
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const leave = () => delete el.dataset.visible;
    const down = () => (el.dataset.down = "1");
    const up = () => delete el.dataset.down;

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("dot-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);

  return (
    <div
      ref={dot}
      aria-hidden
      className="group/cursor pointer-events-none fixed left-0 top-0 z-[70] hidden [@media(hover:hover)_and_(pointer:fine)]:block"
    >
      <div className="-ml-1 -mt-1 h-2 w-2 rounded-full bg-white opacity-0 mix-blend-difference transition-[transform,opacity] duration-200 ease-[cubic-bezier(.2,.7,.2,1)] group-data-[visible]/cursor:opacity-100 group-data-[state=hover]/cursor:scale-[2.6] group-data-[state=hover]/cursor:opacity-80 group-data-[state=hidden]/cursor:!opacity-0 group-data-[down]/cursor:scale-75" />
    </div>
  );
}
