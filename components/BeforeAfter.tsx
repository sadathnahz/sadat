"use client";

import { useState } from "react";
import type { Media } from "@/content/site";
import { MediaStage } from "./Placeholder";

/** Drag (or use arrow keys on) the handle to compare two states. */
export function BeforeAfter({ before, after }: { before: Media; after: Media }) {
  const [pos, setPos] = useState(50);
  return (
    <figure>
      <div className="relative select-none overflow-hidden rounded-[var(--radius)]">
        <MediaStage media={after} ratio="16 / 11" showLabel={false} />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <div className="h-full w-full grayscale" style={{ filter: "grayscale(1) contrast(.9)" }}>
            <MediaStage media={before} ratio="16 / 11" showLabel={false} className="h-full" />
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-px bg-ink/60" style={{ left: `${pos}%` }}>
          <span className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-bg text-[11px] text-ink-2 shadow">
            ⇆
          </span>
        </div>
        <span className="absolute left-3 top-3 rounded-full bg-bg/80 px-2 py-0.5 text-[11px] text-ink-2">{before.caption}</span>
        <span className="absolute right-3 top-3 rounded-full bg-bg/80 px-2 py-0.5 text-[11px] text-ink-2">{after.caption}</span>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label={`Compare ${before.caption} and ${after.caption}`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <figcaption className="mt-2.5 flex items-center gap-2 text-[13px] text-ink-3">
        <span className="rounded-full border border-dashed border-wire-strong px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider">
          Placeholder
        </span>
        {before.caption} / {after.caption} — {after.todo}
      </figcaption>
    </figure>
  );
}
