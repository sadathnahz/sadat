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
const BANK_SAMPLES = 180;
const BANK_MAX = 14; // px

/**
 * Snowfall with depth, drift and a little physics, drawn on one canvas:
 * - three depth layers (small, soft and slow far away; larger and crisper up close)
 * - soft shaded flakes pre-rendered as sprites, so each frame is just drawImage calls
 * - slow gusts of wind, and the cursor pushes nearby flakes aside
 * - near flakes settle on the dock (`[data-snow-ledge]`) and build a small snow bank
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
    let frame = 0;
    let dark = true;
    const flakes: Flake[] = [];
    let sprites: HTMLCanvasElement[] = [];
    const pointer = { x: -9999, y: -9999, vx: 0, vy: 0, t: 0 };
    let ledge: DOMRect | null = null;
    const bank = new Float32Array(BANK_SAMPLES);
    // Start with a lumpy layer already settled (two low-frequency waves plus noise), then let it build.
    const p1 = Math.random() * 6;
    const p2 = Math.random() * 6;
    for (let i = 0; i < BANK_SAMPLES; i++) {
      const u = i / BANK_SAMPLES;
      bank[i] = 6 + Math.sin(u * 9 + p1) * 1.6 + Math.sin(u * 23 + p2) * 0.8 + Math.random() * 0.6;
    }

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
      readLedge();
    };

    const readLedge = () => {
      const el = document.querySelector("[data-snow-ledge]");
      const rect = el?.getBoundingClientRect();
      ledge = rect && rect.width > 0 && rect.bottom > 0 && rect.top < h ? rect : null;
    };

    // How much snow the pill's top can hold at a point: none on the rounded ends.
    const taper = (u: number, L: DOMRect) => {
      const end = Math.min(0.5, L.height / 2 / L.width) * 1.1;
      const e = Math.min(u, 1 - u) / end;
      if (e >= 1) return 1;
      return e <= 0 ? 0 : e * e * (3 - 2 * e);
    };

    // The dock is a pill: its top edge curves down at both ends. Snow rests on that contour.
    const contour = (u: number, L: DOMRect) => {
      const R = L.height / 2;
      const x = Math.min(u, 1 - u) * L.width;
      if (x >= R) return L.top + 1;
      const c = R - x;
      return L.top + 1 + (R - Math.sqrt(Math.max(0, R * R - c * c)));
    };

    const land = (f: Flake, L: DOMRect) => {
      const u = (f.x - L.left) / L.width;
      const center = u * (BANK_SAMPLES - 1);
      const spread = Math.max(1.5, ((f.r * 3) / L.width) * BANK_SAMPLES);
      for (let i = Math.max(0, Math.floor(center - spread * 2)); i <= Math.min(BANK_SAMPLES - 1, Math.ceil(center + spread * 2)); i++) {
        const d = (i - center) / spread;
        bank[i] = Math.min(BANK_MAX, bank[i] + f.r * 0.5 * Math.exp(-d * d));
      }
    };

    const drawBank = (L: DOMRect) => {
      const pts: [number, number][] = [];
      for (let i = 0; i < BANK_SAMPLES; i++) {
        const u = i / (BANK_SAMPLES - 1);
        pts.push([L.left + u * L.width, contour(u, L) - bank[i] * taper(u, L)]);
      }
      // Fill from the snow's top surface down to a little below the dock's own edge (tucked under it).
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      for (let i = BANK_SAMPLES - 1; i >= 0; i--) {
        const u = i / (BANK_SAMPLES - 1);
        ctx.lineTo(L.left + u * L.width, contour(u, L) + 3);
      }
      ctx.closePath();
      ctx.globalAlpha = 1;
      ctx.fillStyle = dark ? "rgba(236,238,244,0.96)" : "#ffffff";
      ctx.shadowColor = dark ? "rgba(0,0,0,0.4)" : "rgba(120,130,150,0.35)";
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 1;
      ctx.fill();
      ctx.shadowColor = "transparent";
      // A cool outline on the snow's top edge, only where there is snow.
      ctx.lineWidth = 1;
      ctx.strokeStyle = dark ? "rgba(255,255,255,0.7)" : "rgba(150,165,190,0.7)";
      ctx.beginPath();
      let drawing = false;
      for (let i = 0; i < BANK_SAMPLES; i++) {
        const u = i / (BANK_SAMPLES - 1);
        if (taper(u, L) < 0.05) {
          drawing = false;
          continue;
        }
        if (!drawing) ctx.moveTo(pts[i][0], pts[i][1]);
        else ctx.lineTo(pts[i][0], pts[i][1]);
        drawing = true;
      }
      ctx.stroke();
    };

    const step = (now: number) => {
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      frame++;
      if (frame % 6 === 0) readLedge();
      ctx.clearRect(0, 0, w, h);

      // Slow, layered gusts.
      const gust = Math.sin(now * 0.00027) * 0.32 + Math.sin(now * 0.0011 + 1.3) * 0.14;
      // Pointer velocity fades when the mouse stops.
      if (now - pointer.t > 80) {
        pointer.vx *= 0.85;
        pointer.vy *= 0.85;
      }
      const L = ledge;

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

        // Settle on the dock: only the nearer layers, so the bank reads as being "in front".
        if (L && f.z > 0.4 && f.x > L.left && f.x < L.right) {
          const u = (f.x - L.left) / L.width;
          const surface = contour(u, L) - bank[Math.round(u * (BANK_SAMPLES - 1))] * taper(u, L);
          if (f.y + f.r >= surface && f.y - f.r < L.top + 6 && f.vy > 0) {
            if (taper(u, L) > 0.25) land(f, L);
            Object.assign(f, make(false));
            continue;
          }
        }
        if (f.y > h + 8) Object.assign(f, make(false));
        if (f.x < -8) f.x = w + 8;
        else if (f.x > w + 8) f.x = -8;

        const img = sprites[f.sprite];
        const size = img.width / dpr;
        ctx.globalAlpha = 0.32 + f.z * 0.43; // softer: ~25% less opaque than before
        ctx.drawImage(img, f.x - size / 2, f.y - size / 2, size, size);
      }

      if (L) {
        // Smooth the bank a touch and let it melt very slowly, so it settles rather than overflowing.
        for (let i = 1; i < BANK_SAMPLES - 1; i++) bank[i] += 0.015 * (bank[i - 1] + bank[i + 1] - 2 * bank[i]);
        for (let i = 0; i < BANK_SAMPLES; i++) bank[i] = Math.max(4, bank[i] * (1 - 0.00008 * dt));
        drawBank(L);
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
