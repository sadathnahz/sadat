"use client";

import { useState } from "react";

/**
 * Sadath's name as a hand-drawn script signature, written stroke by stroke:
 * the S, then "adath" in one continuous line, then the t-bar and an underline swoosh.
 * Original artwork drawn for this site. TODO: swap for Sadath's real signature path if they have one.
 *
 * Under prefers-reduced-motion the global CSS collapses the animation, so it simply appears.
 */
const VIEW = { w: 230, h: 90 };
const STROKES = [
  // S: lead-in from the baseline, a loop at the top, the spine, and a curl back in.
  { d: "M8 64C18 58 38 40 50 22C55 14 52 8 44 10C34 13 30 24 38 32C46 40 54 46 50 58C46 68 30 72 20 66C14 62 18 56 26 58", dur: 620 },
  // "adath" in one line, with looped ascenders on the d and h.
  {
    d: "M74 50C68 42 56 46 55 57C54 67 66 68 72 56C73 54 72 66 79 66C84 66 86 52 94 48C88 44 80 50 80 59C80 68 92 68 96 56C100 40 106 14 100 10C94 8 92 24 96 40C98 52 97 62 100 66C102 68 106 67 108 64C110 56 114 48 122 48C116 44 106 50 106 59C106 68 118 68 122 56C121 62 122 67 128 66C134 62 138 34 140 22C138 40 136 60 142 66C146 68 150 64 152 60C156 48 166 24 164 14C162 6 154 14 156 30C157 44 156 58 156 66C158 56 164 48 172 48C180 48 180 58 180 64C180 68 184 68 190 65",
    dur: 1800,
  },
  // t-bar, then the underline swoosh.
  { d: "M128 36C138 34 150 33 160 33", dur: 200 },
  { d: "M36 79C96 76 170 72 214 58C218 57 218 60 212 62", dur: 420 },
];
const GAP = 90;
/** Start time of each stroke, relative to the first. */
const STARTS = STROKES.map((_, i) => STROKES.slice(0, i).reduce((t, s) => t + s.dur + GAP, 0));

export function Signature({
  height = 30,
  delay = 0,
  replayOnHover = true,
  play = 0,
  strokeWidth = 3.4,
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
        transform="skewX(-12) translate(14 0)"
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
