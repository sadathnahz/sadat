"use client";

import { useEffect, useRef, useState } from "react";
import { SIGNATURE_TRANSFORM, SIGNATURE_VIEW, signatureTimeline } from "./signature-paths";

/**
 * Sadath's name as a casual, upright, monoline cursive, written stroke by stroke:
 * the S, then "adath" in one connected line, then the t-bar. No flourish.
 * Paths live in ./signature-paths.
 *
 * Under prefers-reduced-motion the global CSS collapses the animation, so it simply appears.
 */
const VIEW = SIGNATURE_VIEW;
const { strokes: STROKES, starts: STARTS } = signatureTimeline();

export function Signature({
  height = 30,
  delay = 0,
  replayOnHover = true,
  play = 0,
  strokeWidth = 2.5,
  className = "",
  label = "Sadath",
}: {
  height?: number;
  /** Delay before the first drawing, in ms. */
  delay?: number;
  replayOnHover?: boolean;
  /** Change this number to replay from outside (e.g. hovering a word elsewhere). */
  play?: number;
  strokeWidth?: number;
  className?: string;
  label?: string;
}) {
  const [run, setRun] = useState(0);
  const width = Math.round((height * VIEW.w) / VIEW.h);
  const first = run === 0 && play === 0;
  const offset = first ? delay : 0;

  return (
    <svg
      viewBox={`0 0 ${VIEW.w} ${VIEW.h}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      className={`overflow-visible ${className}`}
      onMouseEnter={replayOnHover ? () => setRun((r) => r + 1) : undefined}
    >
      <g
        key={`${run}-${play}`}
        data-first={first || undefined}
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform={SIGNATURE_TRANSFORM}
      >
        {STROKES.map((s, i) => {
          const style = {
            "--len": 1,
            "--dur": `${s.dur}ms`,
            "--delay": `${offset + STARTS[i]}ms`,
            "--ease": "cubic-bezier(.5,.1,.45,.95)",
          } as React.CSSProperties;
          return <path key={s.d.slice(0, 12)} d={s.d} pathLength={1} className="draw is-drawn" style={style} />;
        })}
      </g>
    </svg>
  );
}

/**
 * Hero opener: avatar, then the headline. Hovering the word "Sadath" in the headline
 * writes the signature beside the avatar (decorative; the name is already in the text).
 */
export function HeroIdentity({
  avatar,
  before,
  name,
  after,
  revealAvatar,
  revealTitle,
}: {
  avatar: React.ReactNode;
  before: string;
  name: string;
  after: string;
  revealAvatar: React.CSSProperties;
  revealTitle: React.CSSProperties;
}) {
  const [play, setPlay] = useState(0);
  const [shown, setShown] = useState(false);
  const title = useRef<HTMLHeadingElement>(null);
  const nameEl = useRef<HTMLSpanElement>(null);
  const onName = useRef(false);
  /** The glitch run currently showing (`k` restarts it), or null. */
  const [glitch, setGlitch] = useState<{ k: number; soft: boolean } | null>(null);

  /**
   * Glitch on hover, on the headline only: an RGB split with jittering clip slices for ~480ms
   * when the pointer arrives, then a softer ~220ms flicker every few seconds while it stays.
   * The name is exempt: hovering "Sadath" writes the signature instead, and cancels any glitch,
   * so the two never play at once. Mouse only; never under reduced motion.
   */
  useEffect(() => {
    const h = title.current;
    if (!h) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: ReturnType<typeof setInterval> | undefined;
    const fire = (soft: boolean) => setGlitch((g) => ({ k: (g?.k ?? 0) + 1, soft }));
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches || rm.matches) return;
      const at = document.elementFromPoint(e.clientX, e.clientY);
      if (!(at && nameEl.current?.contains(at))) fire(false);
      clearInterval(timer);
      timer = setInterval(() => {
        if (!onName.current) fire(true);
      }, 2600);
    };
    const leave = () => {
      clearInterval(timer);
    };
    h.addEventListener("pointerenter", enter);
    h.addEventListener("pointerleave", leave);
    return () => {
      clearInterval(timer);
      h.removeEventListener("pointerenter", enter);
      h.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div className="reveal flex items-center gap-4" style={revealAvatar}>
        {avatar}
        <span aria-hidden className={`text-ink transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}>
          {play > 0 && <Signature height={38} play={play} replayOnHover={false} label="" />}
        </span>
      </div>
      <h1 ref={title} className="reveal relative mt-6 text-[15px] font-medium" style={revealTitle}>
        {before}
        <span
          ref={nameEl}
          className="cursor-default underline decoration-wire-strong decoration-dotted underline-offset-4"
          onMouseEnter={() => {
            onName.current = true;
            setGlitch(null);
            setShown(true);
            setPlay((p) => p + 1);
          }}
          onMouseLeave={() => {
            onName.current = false;
            setShown(false);
          }}
        >
          {name}
        </span>
        {after}
        {/* Decoration only: two colour-shifted copies of the same text over the real one. */}
        {glitch && (
          <span
            key={glitch.k}
            aria-hidden
            className={`glitch ${glitch.soft ? "glitch-soft" : ""}`}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget.lastElementChild) setGlitch(null);
            }}
          >
            <span className="glitch-a">
              {before}
              {name}
              {after}
            </span>
            <span className="glitch-b">
              {before}
              {name}
              {after}
            </span>
          </span>
        )}
      </h1>
    </>
  );
}
