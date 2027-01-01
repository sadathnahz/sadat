"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

/** Left-gutter section nav for long pages, with a dot that glides to the active section. */
export function SideNav({ items }: { items: { id: string; label: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const els = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
        // At the bottom of the page the last section wins even if it's short.
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
          setActive(items[items.length - 1].id);
          return;
        }
        const best = items.find((i) => (visible.get(i.id) ?? 0) > 0);
        if (best) setActive(best.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.01, 0.5, 1] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="reveal fixed top-1/2 z-20 hidden -translate-y-1/2 min-[1180px]:block"
      style={{ left: "max(32px, calc((100vw - var(--col)) / 2 - 210px))", ["--i" as string]: 2 }}
    >
      <ul className="space-y-1.5 text-[13px]">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`relative flex items-center gap-3 py-0.5 transition-colors duration-200 hover:text-ink ${isActive ? "text-ink" : "text-ink-3"}`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="sidenav-dot"
                    className="h-1 w-1 rounded-full bg-ink"
                    transition={{ type: "spring", stiffness: 500, damping: 32 }}
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
