"use client";

import Link from "next/link";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { ProjectViewer, toViewerItems } from "./ProjectViewer";
import { usePrefersReducedMotion } from "./prefs";
import { ChevronLeft, ChevronRight } from "./icons";

/** Every card in the strip, "See more work" included, shares this exact width. */
const CARD = "reveal group block w-[min(520px,82vw)] shrink-0 text-left";
const GAP = 12; // px, matches gap-3

/** Auto-scroll speed: calm, a card every ~16s. */
const SPEED = 34; // px/s
/** Auto-scroll resumes this long after the last wheel, touch, key or button input. */
const IDLE_MS = 2000;
/** How quickly auto-scroll eases in and out (time constant, seconds). */
const EASE_S = 0.6;
/** Wheel momentum decay (time constant, seconds): each notch glides rather than jumps. */
const GLIDE_S = 0.18;
/**
 * Vertical wheel over the strip scrolls it sideways, but only for this much wheel travel per
 * gesture (about two cards). Past that, the page scrolls again, so the strip never traps it.
 */
const WHEEL_BUDGET = 1100; // px of deltaY
/** Wheel events further apart than this start a new gesture. */
const GESTURE_GAP_MS = 220;

/**
 * Full-bleed strip of sharp-cornered 4:3 image cards that starts aligned with the text column.
 * Image only: names and descriptors are kept for screen readers, not shown.
 * Case studies link to their page; visual-only entries open the full-screen viewer.
 *
 * Motion: an infinite, seamless loop drifting right to left. The set of cards (with "See more
 * work" at its end) is rendered three times; only the middle copy is focusable and read out,
 * and the scroll position wraps by one set width, which looks identical. It pauses on hover,
 * focus, while the viewer is open, with the pause button, off-screen and in hidden tabs, and
 * never runs under prefers-reduced-motion. Any user input takes over and it eases back in ~2s
 * after the input stops. A vertical mouse wheel scrolls the strip sideways with momentum.
 */
export function WorkStrip({
  projects,
  heading,
  more = [],
}: {
  projects: Project[];
  heading: string;
  /** Projects not in the strip, counted on the closing "See more work" card. */
  more?: Project[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const reduce = usePrefersReducedMotion();
  /** Live flags for the animation loop (kept in a ref so the loop isn't torn down). */
  const flags = useRef({ viewer: false, userPaused: false });
  /** Set by the engine: animate to the neighbouring card. */
  const stepRef = useRef<(d: number) => void>(() => {});
  /** Set by the engine: wake the animation loop after a flag changes. */
  const kickRef = useRef<() => void>(() => {});

  const { items: viewerItems, start } = toViewerItems(projects.filter((p) => !p.caseStudy));

  useEffect(() => {
    flags.current.viewer = open !== null;
    flags.current.userPaused = userPaused;
    kickRef.current();
  }, [open, userPaused]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;

    let setW = 0; // width of one copy of the cards
    let pitch = 0; // card width + gap
    let pos = 0; // float scroll position (scrollLeft rounds)
    let lastWrite = -1;
    let vel = 0; // current auto-scroll velocity, eased toward SPEED or 0
    let mom = 0; // wheel momentum, px/s
    let tween: { from: number; to: number; t0: number; dur: number } | null = null;
    let userUntil = 0;
    let hovering = false;
    let focused = false;
    let touching = false;
    let visible = true;
    let raf = 0;
    let last = 0;
    let lastStripWheel = -Infinity;
    let lastOutsideWheel = -Infinity;
    let gesture: "capture" | "pass" = "capture";
    let budget = WHEEL_BUDGET;

    const measure = () => {
      const cards = el.querySelectorAll<HTMLElement>("[data-card]");
      const n = cards.length / 3;
      if (!n) return;
      setW = cards[n].offsetLeft - cards[0].offsetLeft;
      pitch = cards[0].offsetWidth + GAP;
    };
    const wrap = () => {
      if (!setW) return;
      let shift = 0;
      if (pos >= 2 * setW) shift = -setW;
      else if (pos < setW * 0.5) shift = setW;
      if (!shift) return;
      pos += shift;
      if (tween) {
        tween.from += shift;
        tween.to += shift;
      }
    };
    const write = () => {
      el.scrollLeft = pos;
      lastWrite = el.scrollLeft;
    };
    const takeOver = (now = performance.now()) => {
      userUntil = now + IDLE_MS;
      kick();
    };

    const frame = (now: number) => {
      raf = 0;
      const rdt = Math.min(0.5, (now - (last || now)) / 1000); // real frame time
      const dt = Math.min(0.05, rdt); // for the auto drift: no jump after a stall
      last = now;
      const auto =
        !reduce && !flags.current.viewer && !flags.current.userPaused && !hovering && !focused && !touching && visible && !document.hidden && now > userUntil;
      vel += ((auto ? SPEED : 0) - vel) * (1 - Math.exp(-dt / EASE_S));
      if (Math.abs(vel) < 0.05) vel = 0;
      let d = vel * dt;
      if (tween) {
        const p = Math.min(1, (now - tween.t0) / tween.dur);
        const e = 1 - Math.pow(1 - p, 3);
        d += tween.from + (tween.to - tween.from) * e - pos;
        if (p === 1) tween = null;
      }
      if (mom) {
        // Exact integral of an exponentially decaying velocity, so slow frames lose no distance.
        const k = Math.exp(-rdt / GLIDE_S);
        d += mom * GLIDE_S * (1 - k);
        mom *= k;
        if (Math.abs(mom) < 4) mom = 0;
      }
      if (d) {
        pos += d;
        wrap();
        write();
      }
      // Keep running while anything moves or auto-scroll could start; otherwise sleep.
      if (vel || mom || tween || auto || (visible && !document.hidden && !reduce && now <= userUntil)) raf = requestAnimationFrame(frame);
    };
    const kick = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      }
    };

    // Native scrolling (touch, trackpad swipe, Shift+wheel, keys, scrollbar): follow it.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - lastWrite) <= 1.5) return;
      pos = el.scrollLeft;
      tween = null;
      mom = 0;
      const before = pos;
      wrap();
      if (pos !== before) write();
      else lastWrite = el.scrollLeft;
      takeOver();
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // pinch-zoom
      const k = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientWidth : 1;
      const dx = e.deltaX * k;
      const dy = e.deltaY * k;
      const now = performance.now();
      // Horizontal intent (trackpad swipe, or Shift+wheel the OS already turned sideways):
      // the browser scrolls natively and onScroll follows.
      if (Math.abs(dx) >= Math.abs(dy)) {
        tween = null;
        mom = 0;
        takeOver(now);
        return;
      }
      const glide = (delta: number) => {
        e.preventDefault();
        tween = null;
        if (reduce) {
          pos += delta;
          wrap();
          write();
        } else {
          mom = Math.max(-6000, Math.min(6000, mom + delta / GLIDE_S));
        }
        takeOver(now);
      };
      // Shift+wheel still vertical: an explicit request for sideways scrolling, no budget.
      if (e.shiftKey) return glide(dy);
      if (now - lastStripWheel > GESTURE_GAP_MS) {
        // A wheel gesture already scrolling the page that drifts onto the strip keeps scrolling the page.
        gesture = now - lastOutsideWheel < GESTURE_GAP_MS ? "pass" : "capture";
        budget = WHEEL_BUDGET;
      }
      lastStripWheel = now;
      if (gesture === "pass") return;
      budget -= Math.abs(dy);
      if (budget < 0) {
        gesture = "pass";
        return;
      }
      glide(dy);
    };
    const onWindowWheel = (e: WheelEvent) => {
      if (!el.contains(e.target as Node)) lastOutsideWheel = performance.now();
    };

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === "mouse") hovering = true;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovering = false;
      kick();
    };
    const onTouchStart = () => {
      touching = true;
      tween = null;
      mom = 0;
    };
    const onTouchEnd = () => {
      touching = false;
      takeOver();
    };
    const onFocusIn = () => {
      focused = true;
    };
    const onFocusOut = () => {
      requestAnimationFrame(() => {
        focused = el.contains(document.activeElement);
        kick();
      });
    };
    const onVisibility = () => kick();

    kickRef.current = kick;
    stepRef.current = (d: number) => {
      if (!pitch) return;
      const to = (Math.round(pos / pitch) + d) * pitch;
      mom = 0;
      if (reduce) {
        pos = to;
        wrap();
        write();
      } else {
        tween = { from: pos, to, t0: performance.now(), dur: 650 };
      }
      takeOver();
    };

    measure();
    pos = setW;
    write();
    const ro = new ResizeObserver(() => {
      const ratio = setW ? pos / setW : 1;
      measure();
      pos = ratio * setW;
      tween = null;
      wrap();
      write();
    });
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      kick();
    });
    io.observe(el);

    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("wheel", onWindowWheel, { passive: true, capture: true });
    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd, { passive: true });
    el.addEventListener("touchcancel", onTouchEnd, { passive: true });
    el.addEventListener("focusin", onFocusIn);
    el.addEventListener("focusout", onFocusOut);
    document.addEventListener("visibilitychange", onVisibility);
    kick();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("wheel", onWheel);
      window.removeEventListener("wheel", onWindowWheel, { capture: true });
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("focusin", onFocusIn);
      el.removeEventListener("focusout", onFocusOut);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce]);

  const onOpen = useCallback((i: number) => setOpen(i), []);

  const renderSet = (copy: number) => (
    <>
      {projects.map((p, k) => {
        const card = (
          <>
            <div className="relative overflow-hidden">
              <div className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.015]">
                <MediaStage
                  media={p.cover}
                  fit="contain"
                  priority={copy === 1 && k < 2}
                  sizes="(min-width: 640px) 520px, 82vw"
                  className="!rounded-none"
                />
              </div>
              {p.video && (
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm" aria-hidden>
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 4.5v15a1 1 0 0 0 1.52.85l12-7.5a1 1 0 0 0 0-1.7l-12-7.5A1 1 0 0 0 7 4.5Z" />
                  </svg>
                  Video
                </span>
              )}
            </div>
            <span className="sr-only">
              {p.name}: {p.descriptor}
              {p.caseStudy ? " (case study)" : ""}
              {p.video ? " (includes a video)" : ""}
            </span>
          </>
        );
        const style = { ["--i" as string]: 5 + Math.min(k, 4) };
        return p.caseStudy ? (
          <Link key={p.slug} href={`/work/${p.slug}/`} className={CARD} style={style} data-sound data-card>
            {card}
          </Link>
        ) : (
          <button key={p.slug} type="button" className={CARD} style={style} data-sound data-card onClick={() => onOpen(start[p.slug])}>
            {card}
            <span className="sr-only">(opens viewer)</span>
          </button>
        );
      })}
      {/* Same 4:3 box as the project cards, closing each loop with a plain call to action. */}
      <Link href="/work/" data-sound data-card className={CARD} style={{ ["--i" as string]: 9 }}>
        <div className="relative flex flex-col items-center justify-center gap-4 bg-surface transition-colors duration-200 group-hover:bg-raised" style={{ aspectRatio: "4 / 3" }}>
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-bg transition-transform duration-200 group-hover:translate-x-1" aria-hidden>
            <ChevronRight />
          </span>
          <span className="text-center">
            <span className="block text-[17px] text-ink">See more work</span>
            <span className="mt-1 block text-[13px] text-ink-3">{more.length} more projects, in one place</span>
          </span>
        </div>
      </Link>
    </>
  );

  return (
    <div>
      <div className="col mb-4 flex items-center justify-between">
        <h2 className="text-[14px] text-ink-3">{heading}</h2>
        <div className="flex gap-1.5">
          {!reduce && (
            <StripButton label="Pause auto-scroll" pressed={userPaused} onClick={() => setUserPaused((v) => !v)}>
              {userPaused ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
                </svg>
              ) : (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
                  <rect x="14" y="5" width="3.5" height="14" rx="1" />
                </svg>
              )}
            </StripButton>
          )}
          <StripButton label="Previous projects" onClick={() => stepRef.current(-1)}>
            <ChevronLeft />
          </StripButton>
          <StripButton label="Next projects" onClick={() => stepRef.current(1)}>
            <ChevronRight />
          </StripButton>
        </div>
      </div>

      <div
        ref={track}
        role="region"
        aria-label={`${heading}, scrollable${reduce ? "" : "; moves on its own and pauses on hover or focus"}`}
        tabIndex={0}
        className="strip strip-guard relative flex gap-3 overflow-x-auto pb-2 outline-none"
      >
        {[0, 1, 2].map((copy) =>
          copy === 1 ? (
            <Fragment key={copy}>{renderSet(copy)}</Fragment>
          ) : (
            // Seamless-loop copies: visible, but not focusable and hidden from assistive tech.
            <div key={copy} className="contents" inert aria-hidden>
              {renderSet(copy)}
            </div>
          ),
        )}
      </div>

      <ProjectViewer items={viewerItems} index={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function StripButton({
  label,
  pressed,
  onClick,
  children,
}: {
  label: string;
  pressed?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-ink-2 transition-[color,opacity,background] duration-150 hover:bg-raised hover:text-ink"
    >
      {children}
    </button>
  );
}
