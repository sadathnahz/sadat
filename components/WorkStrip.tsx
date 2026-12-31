"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { ProjectViewer, toViewerItems } from "./ProjectViewer";
import { ChevronLeft, ChevronRight } from "./icons";

/** Every card in the strip, "See more work" included, shares this exact width. */
const CARD = "reveal group block w-[min(520px,82vw)] shrink-0 rounded-[var(--radius)] text-left";

/**
 * Full-bleed strip of 4:3 cards that starts aligned with the text column.
 * Case studies link to their page; visual-only entries open the full-screen viewer.
 */
export function WorkStrip({
  projects,
  heading,
  more = [],
}: {
  projects: Project[];
  heading: string;
  /** Projects not in the strip, previewed on the closing "See more work" card. */
  more?: Project[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(null);

  const { items: viewerItems, start } = toViewerItems(projects.filter((p) => !p.caseStudy));
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const raf = requestAnimationFrame(update);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const step = (d: number) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: d * (card.offsetWidth + 12), behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <div>
      <div className="col mb-4 flex items-center justify-between">
        <h2 className="text-[14px] text-ink-3">{heading}</h2>
        <div className="flex gap-1.5">
          <StripButton label="Previous projects" disabled={edges.start} onClick={() => step(-1)}>
            <ChevronLeft />
          </StripButton>
          <StripButton label="Next projects" disabled={edges.end} onClick={() => step(1)}>
            <ChevronRight />
          </StripButton>
        </div>
      </div>

      <div
        ref={track}
        role="region"
        aria-label={`${heading}, scrollable`}
        tabIndex={0}
        className="strip strip-guard flex gap-3 overflow-x-auto pb-2 outline-none"
      >
        {projects.map((p, k) => {
          const card = (
            <>
              <div className="overflow-hidden rounded-[var(--radius)]">
                <div className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.015]">
                  <MediaStage media={p.cover} fit="contain" priority={k < 2} sizes="(min-width: 640px) 520px, 82vw" />
                </div>
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
                <p className="truncate">
                  <span className="text-ink">{p.name}</span>{" "}
                  <span className="text-ink-3">{p.descriptor}</span>
                </p>
                {p.caseStudy ? (
                  <span className="shrink-0 rounded-full border border-line px-2 py-0.5 text-[11px] text-ink-2">
                    Case study
                  </span>
                ) : (
                  <span className="shrink-0 text-[12px] text-ink-3">{p.org}</span>
                )}
              </div>
            </>
          );
          const cls = CARD;
          const style = { ["--i" as string]: 5 + Math.min(k, 4) };
          return p.caseStudy ? (
            <Link key={p.slug} href={`/work/${p.slug}/`} className={cls} style={style} data-sound>
              {card}
            </Link>
          ) : (
            <button
              key={p.slug}
              type="button"
              className={cls}
              style={style}
              data-sound
              onClick={() => setOpen(start[p.slug])}
            >
              {card}
              <span className="sr-only">(opens viewer)</span>
            </button>
          );
        })}
        {/* Same box as the project cards: a 4:3 stage plus the caption row. */}
        <Link href="/work/" data-sound className={CARD} style={{ ["--i" as string]: 9 }}>
          <div className="overflow-hidden rounded-[var(--radius)]">
            <div className="relative overflow-hidden rounded-[var(--radius)] bg-surface" style={{ aspectRatio: "4 / 3" }}>
              {/* A 2×2 grid of other projects' covers, cropped the same way as the cards. */}
              <div className="absolute inset-0 grid grid-cols-2 gap-2 p-2" aria-hidden>
                {more
                  .filter((p) => p.cover.image)
                  .slice(0, 4)
                  .map((p) => (
                    <div key={p.slug} className="overflow-hidden rounded-[calc(var(--radius)-6px)]">
                      <div className="h-full transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.03]">
                        <MediaStage media={p.cover} fit="cover" showLabel={false} sizes="260px" className="h-full w-full !rounded-none" />
                      </div>
                    </div>
                  ))}
              </div>
              <div className="absolute inset-0 bg-[color-mix(in_oklab,var(--bg)_45%,transparent)]" aria-hidden />
              <span className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-ink text-bg transition-transform duration-200 group-hover:translate-x-[-45%]" aria-hidden>
                <ChevronRight />
              </span>
            </div>
          </div>
          <div className="mt-3 flex items-baseline justify-between gap-3 px-0.5">
            <p className="truncate">
              <span className="text-ink">See more work</span>{" "}
              <span className="text-ink-3">Everything else, in one place</span>
            </p>
            <span className="shrink-0 text-[12px] text-ink-3">
              {more.length} more
            </span>
          </div>
        </Link>
      </div>

      <ProjectViewer items={viewerItems} index={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function StripButton({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-ink-2 transition-[color,opacity,background] duration-150 hover:bg-raised hover:text-ink disabled:opacity-40 disabled:hover:bg-surface"
    >
      {children}
    </button>
  );
}
