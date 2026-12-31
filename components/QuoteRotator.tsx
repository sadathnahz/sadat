"use client";

import { useEffect, useState } from "react";
import type { Quote } from "@/content/site";
import { usePrefersReducedMotion } from "./prefs";
import { QuoteCard } from "./Quote";

const INTERVAL = 6000;

/**
 * One testimonial at a time. It advances every 6s with a soft slide-and-fade, pauses while
 * hovered or focused (or with the pause button), and never auto-advances under reduced motion.
 * All quotes share one grid cell, so the block keeps the height of the tallest and the page
 * doesn't jump between slides.
 */
export function QuoteRotator({ quotes: all }: { quotes: Quote[] }) {
  // Only real quotes: placeholders never show in the carousel.
  const quotes = all.filter((q) => q.text);
  const [i, setI] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const reduce = usePrefersReducedMotion();
  const n = quotes.length;
  const playing = n > 1 && !reduce && !stopped && !hovered && !focused;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => {
      if (document.visibilityState === "visible") setI((k) => (k + 1) % n);
    }, INTERVAL);
    return () => clearTimeout(t);
  }, [playing, i, n]);

  if (!n) return null;
  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setFocused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Testimonials"
    >
      <div className="grid" aria-live={playing ? "off" : "polite"}>
        {quotes.map((q, k) => {
          const active = k === i;
          return (
            <div
              key={q.name}
              aria-hidden={!active}
              inert={!active}
              aria-roledescription="slide"
              aria-label={`${k + 1} of ${n}`}
              className={`col-start-1 row-start-1 [&>figure]:flex [&>figure]:h-full [&>figure]:flex-col [&>figure]:justify-between transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${
                active ? "translate-x-0 opacity-100 blur-0" : `pointer-events-none opacity-0 blur-[3px] ${k < i ? "-translate-x-4" : "translate-x-4"}`
              }`}
            >
              <QuoteCard quote={q} />
            </div>
          );
        })}
      </div>
      {n > 1 && (
        <div className="mt-2 flex items-center justify-between gap-3">
          <div className="flex" role="group" aria-label="Choose testimonial">
            {quotes.map((q, k) => (
              <button
                key={q.name}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Quote from ${q.name}`}
                aria-current={k === i ? "true" : undefined}
                className="flex h-6 min-w-6 items-center justify-center"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-4 bg-ink" : "w-1.5 bg-wire-strong"}`} />
              </button>
            ))}
          </div>
          {!reduce && (
            <button
              type="button"
              onClick={() => setStopped((s) => !s)}
              aria-label={stopped ? "Play testimonials" : "Pause testimonials"}
              className="flex h-6 w-6 items-center justify-center rounded-full text-ink-3 transition-colors hover:text-ink"
            >
              {stopped ? (
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg>
              ) : (
                <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden><path d="M2 1h2v8H2zM6 1h2v8H6z" fill="currentColor" /></svg>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
