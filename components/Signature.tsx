"use client";

import { useState } from "react";
import { SIGNATURE_TRANSFORM, SIGNATURE_VIEW, signatureTimeline } from "./signature-paths";

/**
 * Sadath's name as a casual, upright, monoline cursive, written stroke by stroke:
 * the S, then "adath" in one connected line, then the t-bar. No flourish.
 * Paths live in ./signature-paths (shared with the first-load loader).
 *
 * Under prefers-reduced-motion the global CSS collapses the animation, so it simply appears.
 * `home` marks the header signature: the first-load loader flies into its position, so on
 * that page load it starts already drawn (see html[data-sig="static"] in globals.css).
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
  home = false,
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
  /** The header signature: the loader's landing spot. */
  home?: boolean;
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
      data-signature-home={home || undefined}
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
  return (
    <>
      <div className="reveal flex items-center gap-4" style={revealAvatar}>
        {avatar}
        <span aria-hidden className={`text-ink transition-opacity duration-300 ${shown ? "opacity-100" : "opacity-0"}`}>
          {play > 0 && <Signature height={38} play={play} replayOnHover={false} label="" />}
        </span>
      </div>
      <h1 className="reveal mt-6 text-[15px] font-medium" style={revealTitle}>
        {before}
        <span
          className="cursor-default underline decoration-wire-strong decoration-dotted underline-offset-4"
          onMouseEnter={() => {
            setShown(true);
            setPlay((p) => p + 1);
          }}
          onMouseLeave={() => setShown(false)}
        >
          {name}
        </span>
        {after}
      </h1>
    </>
  );
}
