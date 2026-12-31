"use client";

import { useState } from "react";
import type { Media } from "@/content/site";
import { MediaStage } from "./Placeholder";
import { ProjectViewer } from "./ProjectViewer";

/** Vertical stack of large stages with captions; any stage opens full-screen. */
export function CaseMedia({ media, project }: { media: Media[]; project: string }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="space-y-8">
        {media.map((m, i) => (
          <li key={m.caption}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`View “${m.caption}” full screen`}
                className="group block w-full overflow-hidden rounded-[var(--radius)]"
              >
                <div className="transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.01]">
                  <MediaStage media={m} ratio="16 / 11" priority={i === 0} sizes="(min-width: 1024px) 800px, 92vw" />
                </div>
              </button>
              <figcaption className="mt-2.5 text-[13px] text-ink-3">{m.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <ProjectViewer
        items={media.map((m, i) => ({ key: `${i}`, title: m.caption, subtitle: project, media: m }))}
        index={open}
        onClose={() => setOpen(null)}
      />
    </>
  );
}
