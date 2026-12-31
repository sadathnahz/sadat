"use client";

import { useEffect, useRef } from "react";
import { isSoundOn, useEffectPref, usePrefersReducedMotion } from "./prefs";
import { sfx } from "./sound";

/**
 * Mounts the ambient layers once for the whole site:
 * - delegated UI sounds for any element marked `data-sound` (hover tick, press tap)
 * - the snow canvas
 */
export function Effects() {
  useUISounds();
  return <Snow />;
}

function useUISounds() {
  useEffect(() => {
    let last: Element | null = null;
    let lastAt = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches || !isSoundOn()) return;
      const el = (e.target as Element | null)?.closest?.("[data-sound]") ?? null;
      if (el === last) return;
      last = el;
      if (!el) return;
      const now = performance.now();
      if (now - lastAt < 45) return;
      lastAt = now;
      sfx.hover();
    };
    const onClick = (e: MouseEvent) => {
      if (!isSoundOn()) return;
      const el = (e.target as Element | null)?.closest?.("[data-sound]");
      if (el && el.getAttribute("data-sound") !== "toggle") sfx.click();
    };
    document.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("click", onClick, { capture: true });
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("click", onClick, { capture: true });
    };
  }, []);
}

type Flake = { x: number; y: number; r: number; vy: number; phase: number; speed: number; sway: number; a: number };

function Snow() {
  const on = useEffectPref("snow");
  const reduce = usePrefersReducedMotion();
  if (!on || reduce) return null;
  return <SnowCanvas />;
}

/** Lightweight snowfall: one canvas, ~1 flake per 11k px² (max 150), paused when the tab is hidden. */
function SnowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    const flakes: Flake[] = [];
    let color = "255,255,255";
    let raf = 0;
    let last = performance.now();

    const make = (anywhere: boolean): Flake => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : -4,
      r: 0.6 + Math.random() ** 2 * 1.9,
      vy: 0.22 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      speed: 0.006 + Math.random() * 0.012,
      sway: 0.15 + Math.random() * 0.45,
      a: 0.3 + Math.random() * 0.6,
    });

    const readColor = () => {
      color = getComputedStyle(document.documentElement).getPropertyValue("--snow").trim() || color;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.min(150, Math.round((w * h) / 11000));
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(make(true));
    };

    const frame = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += f.speed * dt;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.sway * 0.5 * dt;
        if (f.y > h + 4) Object.assign(f, make(false));
        if (f.x < -4) f.x = w + 4;
        else if (f.x > w + 4) f.x = -4;
        ctx.globalAlpha = f.a;
        ctx.fillStyle = `rgb(${color})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    const themeObserver = new MutationObserver(readColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    readColor();
    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
