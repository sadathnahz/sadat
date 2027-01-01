"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import Link from "next/link";
import { useState } from "react";
import { caseStudies, products, projects, type Media } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { ProjectViewer, toViewerItems } from "./ProjectViewer";
import { StatusBadge } from "./Badge";
import { ArrowUpRight } from "./icons";

/** Project index: plain rows (name + descriptor), with a preview that follows the cursor on hover. */
export function WorkIndex() {
  const visual = projects.filter((p) => !p.caseStudy);
  const [preview, setPreview] = useState<Media | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const x = useSpring(useMotionValue(0), { stiffness: 380, damping: 34 });
  const y = useSpring(useMotionValue(0), { stiffness: 380, damping: 34 });

  const track = (e: React.MouseEvent) => {
    x.set(e.clientX + 24);
    y.set(e.clientY - 90);
  };
  const hover = (m: Media | null) => () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) setPreview(m);
  };

  const { items: viewerItems, start } = toViewerItems(visual);

  const dim = "opacity-60 transition-opacity duration-200 hover:opacity-100 focus-visible:opacity-100";
  const row =
    "group -mx-2 flex w-[calc(100%+16px)] items-baseline justify-between gap-4 rounded-lg px-2 py-2 text-left transition-colors duration-150 hover:bg-surface";

  return (
    <div onMouseMove={track}>
      <Group title="Case studies" i={3}>
        {caseStudies.map((p) => (
          <li key={p.slug}>
            <Link href={`/work/${p.slug}/`} className={row} data-sound onMouseEnter={hover(p.cover)} onMouseLeave={hover(null)} onFocus={hover(null)}>
              <span className="min-w-0">
                <span className="text-ink">{p.name}</span> <span className="text-ink-3">{p.descriptor}</span>
              </span>
              <span className="shrink-0 text-[12px] text-ink-3">{p.org}</span>
            </Link>
          </li>
        ))}
      </Group>

      <Group title="Studio and product work" i={4}>
        {visual.map((p) => (
          <li key={p.slug}>
            <button type="button" className={`${row} ${p.discontinued ? dim : ""}`} data-sound onClick={() => setOpen(start[p.slug])} onMouseEnter={hover(p.cover)} onMouseLeave={hover(null)}>
              <span className="min-w-0">
                <span className="text-ink">{p.name}</span>
                {p.discontinued && <StatusBadge>Discontinued</StatusBadge>} <span className="text-ink-3">{p.descriptor}</span>
              </span>
              <span className="shrink-0 text-[12px] text-ink-3">{p.org}</span>
            </button>
          </li>
        ))}
      </Group>

      <Group title="Products" i={5}>
        {products.map((p) => {
          const inner = (
            <span className="min-w-0">
              <span className="text-ink">{p.name}</span>
              {p.discontinued && <StatusBadge>Discontinued</StatusBadge>}{" "}
              <span className="text-ink-3">{p.line.startsWith("TODO") ? "" : p.line}</span>
            </span>
          );
          return (
            <li key={p.name}>
              {p.href ? (
                <a href={p.href} target="_blank" rel="noreferrer" className={`${row} ${p.discontinued ? dim : ""}`} data-sound>
                  {inner}
                  <ArrowUpRight className="shrink-0 text-ink-3" />
                </a>
              ) : (
                <div className={row.replace(" hover:bg-surface", "")}>
                  {inner}
                  <span className="shrink-0 text-[12px] text-ink-3">{p.note}</span>
                </div>
              )}
            </li>
          );
        })}
      </Group>

      <AnimatePresence>
        {preview && (
          <motion.div
            aria-hidden
            className="pointer-events-none fixed left-0 top-0 z-30 w-[260px] shadow-xl"
            style={{ x, y }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            <MediaStage media={preview} sizes="260px" />
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectViewer items={viewerItems} index={open} onClose={() => setOpen(null)} />
    </div>
  );
}

function Group({ title, i, children }: { title: string; i: number; children: React.ReactNode }) {
  return (
    <section className="reveal mt-12 first:mt-0" style={{ ["--i" as string]: i }}>
      <h2 className="mb-2 text-[13px] text-ink-3">{title}</h2>
      <ul>{children}</ul>
    </section>
  );
}
