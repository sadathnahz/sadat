"use client";

import { useState } from "react";

/**
 * Sadath's name as a hand-drawn monoline signature, written stroke by stroke:
 * the S, then "adath" in one continuous line, then the t-bar.
 * Original artwork drawn for this site. TODO: swap for Sadath's real signature path if they have one.
 *
 * Under prefers-reduced-motion the global CSS collapses the animation, so it simply appears.
 */
const VIEW = { w: 210, h: 84 };
const STROKES = [
  { d: "M44 20C38 12 22 12 18 22C14 32 26 38 34 44C44 51 44 66 30 70C20 73 12 68 10 62", dur: 520 },
  {
    d: "M66 47C60 40 48 43 47 56C46 68 60 70 66 52L66 47C65 60 66 70 72 70C75 67 75 55 78 50C82 44 92 43 96 47C90 42 78 46 77 57C76 68 90 70 96 54C98 40 100 22 100 10C100 30 98 56 100 66C101 70 104 71 108 70C107 67 107 55 110 50C114 44 124 43 128 47C122 42 110 46 109 57C108 68 122 70 128 53C127 62 128 70 134 70C140 68 142 40 146 18C144 40 142 64 150 70C154 72 158 68 160 64C166 50 172 20 170 12C168 6 162 14 164 30C165 44 164 60 164 70C166 56 172 46 180 46C188 46 188 58 188 66C188 70 192 71 198 68",
    dur: 1700,
  },
  { d: "M136 34C144 33 152 32 160 31", dur: 220 },
];
const GAP = 90;
/** Start time of each stroke, relative to the first. */
const STARTS = STROKES.map((_, i) => STROKES.slice(0, i).reduce((t, s) => t + s.dur + GAP, 0));

export function Signature({
  height = 30,
  delay = 0,
  replayOnHover = true,
  play = 0,
  strokeWidth = 2.4,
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
        transform="skewX(-6) translate(6 0)"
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
          {play > 0 && <Signature height={38} play={play} replayOnHover={false} strokeWidth={2.2} label="" />}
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
