"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { ProjectViewer, toViewerItems } from "./ProjectViewer";
import { ChevronLeft, ChevronRight } from "./icons";

/** Every card in the strip, "See more work" included, shares this exact width. */
const CARD = "reveal group block w-[min(520px,82vw)] shrink-0 text-left";

/**
 * Full-bleed strip of sharp-cornered 4:3 image cards that starts aligned with the text column.
 * Image only: names and descriptors are kept for screen readers, not shown.
 * Case studies link to their page; visual-only entries open the full-screen viewer.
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
              <div className="relative overflow-hidden">
                <div className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.015]">
                  <MediaStage media={p.cover} fit="contain" priority={k < 2} sizes="(min-width: 640px) 520px, 82vw" className="!rounded-none" />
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
        {/* Same 4:3 box as the project cards, with a plain call to action instead of images. */}
        <Link href="/work/" data-sound className={CARD} style={{ ["--i" as string]: 9 }}>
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
