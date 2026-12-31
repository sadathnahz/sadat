"use client";

import { useEffect, useRef } from "react";
import { isSoundOn, useEffectPref, usePrefersReducedMotion } from "./prefs";
import { ambience, audioUnlocked, sfx } from "./sound";

/**
 * Mounts the ambient layers once for the whole site:
 * - delegated UI sounds for every interactive element (hover tick, press tap)
 * - the snowfall ambience (while snow and sound are both on)
 * - the snow canvas
 */
export function Effects() {
  useUISounds();
  useAmbience();
  return <Snow />;
}

/**
 * Everything clickable gets the same sounds, from one pair of document listeners, so new
 * buttons and links can't be missed. Opt an element out with `data-sound="off"`;
 * `data-sound="toggle"` skips the generic tap because the control plays its own.
 */
const SOUNDED = 'a[href], button, [role="button"], [role="tab"], summary, label[for], select, input[type="range"], [data-sound]';

function soundTarget(t: EventTarget | null) {
  const el = (t as Element | null)?.closest?.(SOUNDED) ?? null;
  if (!el || el.getAttribute("data-sound") === "off" || el.closest('[data-sound="off"]')) return null;
  if ((el as HTMLButtonElement).disabled || el.getAttribute("aria-disabled") === "true") return null;
  return el;
}

function useUISounds() {
  useEffect(() => {
    let last: Element | null = null;
    let lastAt = 0;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches || !isSoundOn()) return;
      const el = soundTarget(e.target);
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
      const el = soundTarget(e.target);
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

/**
 * Soft snowfall ambience: plays while snow and sound are both on (and motion is allowed,
 * since the snow itself is off under reduced motion). Browsers block audio until the visitor
 * interacts, so if sound was already on from a previous visit it waits for the first
 * click/tap/key. It fades out when the tab is hidden and back in when it returns.
 */
function useAmbience() {
  const sound = useEffectPref("sound");
  const snow = useEffectPref("snow");
  const reduce = usePrefersReducedMotion();
  const want = sound && snow && !reduce;

  useEffect(() => {
    if (!want) {
      ambience(false);
      return;
    }
    const gestures = ["pointerdown", "keydown", "touchend"] as const;
    const start = () => {
      gestures.forEach((g) => window.removeEventListener(g, start, true));
      if (!document.hidden) ambience(true);
    };
    if (audioUnlocked()) start();
    else gestures.forEach((g) => window.addEventListener(g, start, true));
    const onVisibility = () => {
      if (!audioUnlocked()) return;
      ambience(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      gestures.forEach((g) => window.removeEventListener(g, start, true));
      document.removeEventListener("visibilitychange", onVisibility);
      ambience(false);
    };
  }, [want]);
}

type Flake = {
  x: number;
  y: number;
  /** Depth 0 (far) … 1 (near): drives size, speed, softness and how much wind/cursor move it. */
  z: number;
  r: number;
  vy: number;
  vx: number;
  phase: number;
  speed: number;
  sway: number;
  sprite: number;
};

function Snow() {
  const on = useEffectPref("snow");
  const reduce = usePrefersReducedMotion();
  if (!on || reduce) return null;
  return <SnowCanvas />;
}

const SPRITES = 7; // radius buckets

/**
 * Snowfall with depth, drift and a little physics, drawn on one canvas:
 * - three depth layers (small, soft and slow far away; larger and crisper up close)
 * - soft shaded flakes pre-rendered as sprites, so each frame is just drawImage calls
 * - slow gusts of wind, and the cursor pushes nearby flakes aside
 * Paused when the tab is hidden; never mounted under prefers-reduced-motion.
 */
function SnowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let dark = true;
    const flakes: Flake[] = [];
    let sprites: HTMLCanvasElement[] = [];
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0 };
    const radiusFor = (z: number) => 0.7 + z ** 1.6 * 2.8;
    const bucket = (r: number) => Math.min(SPRITES - 1, Math.round(((r - 0.7) / 2.8) * (SPRITES - 1)));

    const buildSprites = () => {
      dark = document.documentElement.dataset.theme !== "light";
      sprites = Array.from({ length: SPRITES }, (_, i) => {
        const r = 0.7 + (i / (SPRITES - 1)) * 2.8;
        const soft = 1 - i / (SPRITES - 1); // far flakes get a softer, blurrier edge
        const pad = 2 + soft * 2;
        const size = Math.ceil((r + pad) * 2 * dpr);
        const c = document.createElement("canvas");
        c.width = c.height = size;
        const g = c.getContext("2d")!;
        const cx = size / 2;
        const R = (r + soft * 1.6) * dpr;
        const grad = g.createRadialGradient(cx - r * 0.35 * dpr, cx - r * 0.35 * dpr, 0, cx, cx, R);
        if (dark) {
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.55 - soft * 0.25, "rgba(236,238,244,0.9)");
          grad.addColorStop(1, "rgba(220,224,235,0)");
        } else {
          // On a light page a pure white flake disappears, so give it a cool shaded rim.
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.5 - soft * 0.2, "rgba(236,239,245,1)");
          grad.addColorStop(0.82, "rgba(170,178,195,0.75)");
          grad.addColorStop(1, "rgba(170,178,195,0)");
        }
        g.fillStyle = grad;
        g.beginPath();
        g.arc(cx, cx, R, 0, Math.PI * 2);
        g.fill();
        return c;
      });
    };

    const make = (anywhere: boolean): Flake => {
      const roll = Math.random();
      const z = roll < 0.55 ? Math.random() * 0.35 : roll < 0.87 ? 0.35 + Math.random() * 0.35 : 0.7 + Math.random() * 0.3;
      const r = radiusFor(z);
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -8 - Math.random() * 40,
        z,
        r,
        vy: 0.18 + z * 0.75 + Math.random() * 0.12,
        vx: 0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.005 + Math.random() * 0.012,
        sway: 0.12 + Math.random() * 0.4,
        sprite: bucket(r),
      };
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSprites();
      // Roughly 40% of the old density: enough to read as snow without busying the page.
      const target = Math.min(80, Math.round((w * h) / 22000));
      if (flakes.length > target) flakes.length = target;
      while (flakes.length < target) flakes.push(make(true));
    };

    const step = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      ctx.clearRect(0, 0, w, h);

      // Slow, layered gusts.
      const gust = Math.sin(now * 0.00027) * 0.32 + Math.sin(now * 0.0011 + 1.3) * 0.14;
      // Pointer velocity fades when the mouse stops.
      if (now - pointer.t > 80) {
        pointer.vx *= 0.85;
        pointer.vy *= 0.85;
      }

      for (const f of flakes) {
        f.phase += f.speed * dt;
        const dx = f.x - pointer.x;
        const dy = f.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        const R = 110;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const k = (1 - d / R) * (0.35 + f.z * 0.65);
          f.vx += (dx / d) * k * 0.9 + pointer.vx * 0.025 * k;
          f.vy += (dy / d) * k * 0.35 + pointer.vy * 0.015 * k;
        }
        f.vx *= 0.955;
        f.vy = f.vy * 0.97 + (0.18 + f.z * 0.75) * 0.03;
        f.x += (f.vx + gust * (0.4 + f.z) + Math.sin(f.phase) * f.sway * 0.5) * dt;
        f.y += f.vy * dt;

        if (f.y > h + 8) Object.assign(f, make(false));
        if (f.x < -8) f.x = w + 8;
        else if (f.x > w + 8) f.x = -8;

        const img = sprites[f.sprite];
        const size = img.width / dpr;
        ctx.globalAlpha = 0.32 + f.z * 0.43; // softer: ~25% less opaque than before
        ctx.drawImage(img, f.x - size / 2, f.y - size / 2, size, size);
      }

      raf = requestAnimationFrame(step);
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const t = performance.now();
      const span = Math.max(16, t - pointer.t);
      if (pointer.x > -9000) {
        pointer.vx = ((e.clientX - pointer.x) / span) * 16;
        pointer.vy = ((e.clientY - pointer.y) / span) * 16;
      }
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.t = t;
    };
    const onLeave = () => {
      pointer.x = pointer.y = -9999;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(step);
      }
    };

    const themeObserver = new MutationObserver(buildSprites);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    resize();
    raf = requestAnimationFrame(step);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-[45] h-full w-full" />;
}
