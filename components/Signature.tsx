"use client";

import { useState } from "react";

/**
 * Sadath's name as a casual, upright, monoline cursive, written stroke by stroke:
 * the S, then "adath" in one connected line, then the t-bar. No flourish.
 * Original artwork drawn for this site. TODO: swap for Sadath's real signature path if they have one.
 *
 * Under prefers-reduced-motion the global CSS collapses the animation, so it simply appears.
 */
const VIEW = { w: 150, h: 70 };
const STROKES = [
  // S, written on its own.
  { d: "M31 17C25 11 12 13 13 23C14 31 30 33 30 45C30 55 17 59 11 52", dur: 520 },
  // "adath" in one connected line; the d and h ascenders are narrow loops.
  {
    d: "M51 40C45 34 36 38 36 47C36 56 46 57 51 47C51.5 44 52 41 52 39C51 46 50 55 55 56C58 56 60 44 68 39C63 35 56 40 56 48C56 56 66 57 70 47C72 36 74 14 72 12C70 14 70 36 71 50C71 55 73 57 77 55C79 48 82 39 89 39C84 35 76 40 76 48C76 56 86 57 90 47C90 52 90 56 95 56C98 54 100 40 101 20C101 36 100 50 103 55C105 57 108 56 111 53C115 44 120 20 117 13C114 9 110 18 112 30C113 40 112 50 112 56C114 46 118 39 124 39C130 39 131 46 131 52C131 56 134 57 139 54",
    dur: 1700,
  },
  // t-bar.
  { d: "M94 29C100 28.5 106 28.5 112 28", dur: 200 },
];
const GAP = 90;
/** Start time of each stroke, relative to the first. */
const STARTS = STROKES.map((_, i) => STROKES.slice(0, i).reduce((t, s) => t + s.dur + GAP, 0));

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
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        transform="skewX(-4) translate(4 0)"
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
