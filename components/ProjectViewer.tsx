"use client";

import { AnimatePresence, motion, useIsPresent } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Media, Project } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { useDialog } from "./useDialog";
import { VideoStage } from "./VideoStage";
import { ArrowUpRight, ChevronLeft, ChevronRight, CloseIcon } from "./icons";

export type ViewerItem = {
  key: string;
  title: string;
  subtitle?: string;
  body?: string[];
  media: Media;
  actions?: { label: string; href: string }[];
};

/**
 * Flattens projects into viewer slides: each project's video (if any), cover, then gallery.
 * Returns the slides plus the index where each project starts.
 */
export function toViewerItems(projects: Project[]) {
  const items: ViewerItem[] = [];
  const start: Record<string, number> = {};
  for (const p of projects) {
    start[p.slug] = items.length;
    const shots = [...(p.video ? [p.video] : []), p.cover, ...(p.gallery ?? [])];
    const year = p.year && !p.year.startsWith("TODO") ? ` · ${p.year}` : "";
    shots.forEach((media, k) =>
      items.push({
        key: `${p.slug}-${k}`,
        title: shots.length > 1 ? `${p.name} · ${k + 1}/${shots.length}` : p.name,
        subtitle: k === 0 ? `${p.meta}${year}` : media.caption,
        body: k === 0 ? p.viewer : undefined,
        media,
        actions: p.href ? [p.href] : [],
      }),
    );
  }
  return { items, start };
}

/** Full-screen viewer: grey stage, caption + pager, prev/next via buttons, arrow keys or swipe. */
export function ProjectViewer({
  items,
  index,
  onClose,
}: {
  items: ViewerItem[];
  index: number | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {index !== null && <Viewer items={items} start={index} onClose={onClose} />}
    </AnimatePresence>
  );
}

function Viewer({ items, start, onClose }: { items: ViewerItem[]; start: number; onClose: () => void }) {
  const [[i, dir], setState] = useState<[number, number]>([start, 0]);
  const ref = useDialog(true, onClose);
  // False once the viewer starts its exit animation, so a playing video stops right away.
  const viewerPresent = useIsPresent();
  const n = items.length;
  const go = (d: number) => setState(([cur]) => [(cur + d + n) % n, d]);
  const item = items[i];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setState(([cur]) => [(cur + 1) % n, 1]);
      if (e.key === "ArrowLeft") setState(([cur]) => [(cur - 1 + n) % n, -1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n]);

  return (
    <motion.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — project viewer`}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex flex-col bg-bg"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.28 }}
    >
      <div className="flex justify-end p-4 sm:p-5">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-surface text-ink-2 transition-colors hover:bg-raised hover:text-ink"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
        <AnimatePresence initial={false} mode="popLayout" custom={dir}>
          <motion.div
            key={item.key}
            custom={dir}
            initial={{ opacity: 0, x: dir * 60, filter: "blur(6px)" }}
            animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, x: dir * -60, filter: "blur(6px)" }}
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            drag={n > 1 ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.25}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            className="w-full max-w-[880px] cursor-grab active:cursor-grabbing"
            style={{ maxHeight: "100%" }}
          >
            <SlideMedia media={item.media} viewerPresent={viewerPresent} />
          </motion.div>
        </AnimatePresence>

        {n > 1 && (
          <>
            <NavButton side="left" onClick={() => go(-1)} />
            <NavButton side="right" onClick={() => go(1)} />
          </>
        )}
      </div>

      <div className="col pb-8 pt-6 text-center" aria-live="polite">
        <p className="text-[15px] font-medium">{item.title}</p>
        {item.subtitle && <p className="text-[13px] text-ink-3">{item.subtitle}</p>}
        {item.body?.map((p) => (
          <p key={p} className="mx-auto mt-2 max-w-[520px] text-[13px] text-ink-2">
            {p}
          </p>
        ))}
        {item.actions && item.actions.length > 0 && (
          <div className="mt-4 flex justify-center gap-2">
            {item.actions.map((a) =>
              a.href.startsWith("/") ? (
                <Link key={a.href} href={a.href} className="rounded-full bg-raised px-3.5 py-1.5 text-[13px] font-medium hover:bg-wire-strong">
                  {a.label}
                </Link>
              ) : (
                <a
                  key={a.href}
                  href={a.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 rounded-full bg-raised px-3.5 py-1.5 text-[13px] font-medium hover:bg-wire-strong"
                >
                  {a.label} <ArrowUpRight />
                </a>
              ),
            )}
          </div>
        )}
        {n > 1 && n <= 12 && (
          <div className="mt-4 flex justify-center" aria-label={`Item ${i + 1} of ${n}`}>
            {items.map((it, k) => (
              <button
                key={it.key}
                type="button"
                aria-label={`Show ${it.title}`}
                aria-current={k === i}
                onClick={() => setState(([cur]) => [k, k > cur ? 1 : -1])}
                className="flex h-6 min-w-6 items-center justify-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${k === i ? "w-4 bg-ink" : "w-1.5 bg-wire-strong"}`}
                />
              </button>
            ))}
          </div>
        )}
        {n > 12 && (
          <div className="mt-4 flex items-center justify-center gap-2 text-[12px] tabular-nums text-ink-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous" className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-surface hover:text-ink sm:hidden">
              <ChevronLeft />
            </button>
            <span>
              {i + 1} / {n}
            </span>
            <button type="button" onClick={() => go(1)} aria-label="Next" className="flex h-7 w-7 items-center justify-center rounded-full hover:bg-surface hover:text-ink sm:hidden">
              <ChevronRight />
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}

function NavButton({ side, onClick }: { side: "left" | "right"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={side === "left" ? "Previous" : "Next"}
      className={`absolute top-1/2 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-surface text-ink-2 transition-colors hover:bg-raised hover:text-ink sm:flex ${side === "left" ? "left-5" : "right-5"}`}
    >
      {side === "left" ? <ChevronLeft /> : <ChevronRight />}
    </button>
  );
}

/** A slide's stage. Videos stop as soon as their slide (or the whole viewer) starts to leave. */
function SlideMedia({ media, viewerPresent }: { media: Media; viewerPresent: boolean }) {
  const slidePresent = useIsPresent();
  if (media.video) return <VideoStage media={media} active={slidePresent && viewerPresent} />;
  return <MediaStage media={media} ratio="16 / 10" className="max-h-[62vh] w-full" priority sizes="(min-width: 960px) 880px, 92vw" />;
}
