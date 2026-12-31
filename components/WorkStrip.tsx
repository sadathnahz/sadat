"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { ProjectViewer, type ViewerItem } from "./ProjectViewer";
import { ChevronLeft, ChevronRight } from "./icons";

/**
 * Full-bleed strip of 4:3 cards that starts aligned with the text column.
 * Case studies link to their page; visual-only entries open the full-screen viewer.
 */
export function WorkStrip({ projects, heading }: { projects: Project[]; heading: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [open, setOpen] = useState<number | null>(null);

  const visual = projects.filter((p) => !p.caseStudy);
  const viewerItems: ViewerItem[] = visual.map((p) => ({
    key: p.slug,
    title: p.name,
    subtitle: `${p.meta}${p.year && p.year !== "TODO" ? ` · ${p.year}` : ""}`,
    body: p.viewer,
    media: p.cover,
    actions: p.href ? [p.href] : [],
  }));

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
        className="strip flex gap-3 overflow-x-auto pb-2 outline-none"
      >
        {projects.map((p, k) => {
          const card = (
            <>
              <div className="overflow-hidden rounded-[var(--radius)]">
                <div className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.015]">
                  <MediaStage media={p.cover} priority={k < 2} />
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
          const cls =
            "reveal group block w-[min(520px,82vw)] shrink-0 rounded-[var(--radius)] text-left";
          const style = { ["--i" as string]: 5 + Math.min(k, 4) };
          return p.caseStudy ? (
            <Link key={p.slug} href={`/work/${p.slug}/`} className={cls} style={style}>
              {card}
            </Link>
          ) : (
            <button
              key={p.slug}
              type="button"
              className={cls}
              style={style}
              onClick={() => setOpen(visual.findIndex((v) => v.slug === p.slug))}
            >
              {card}
              <span className="sr-only">(opens viewer)</span>
            </button>
          );
        })}
        <Link
          href="/work/"
          className="reveal flex w-[min(260px,60vw)] shrink-0 flex-col items-center justify-center rounded-[var(--radius)] border border-dashed border-line text-ink-2 transition-colors hover:text-ink"
          style={{ aspectRatio: "2 / 3", maxHeight: 390, ["--i" as string]: 9 }}
        >
          All work →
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
