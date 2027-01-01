"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { sfx } from "./sound";

type NavLink = { href: string; label: string };

/**
 * Mobile navigation: a burger button (it morphs into an ✕) that opens a small dropdown sheet
 * with the page links. Hidden from `sm` up, where the links sit inline in the header.
 *
 * Accessibility: `aria-expanded` / `aria-controls` on the button; while open, focus moves to the
 * first link and Tab cycles between the button and the links (focus trap). Esc, a tap outside,
 * a link tap or a route change closes it, and Esc returns focus to the button.
 * Sound: the button plays the toggle chime; the links get the usual click via the global listener.
 */
export function MobileMenu({ links, path, className = "" }: { links: NavLink[]; path: string | null; className?: string }) {
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(path);
  const id = useId();
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  // Close when the route changes (covers back/forward too).
  if (path !== lastPath) {
    setLastPath(path);
    setOpen(false);
  }

  const toggle = (next: boolean) => {
    sfx.toggle(next);
    setOpen(next);
  };

  useEffect(() => {
    if (!open) return;
    const items = () => [btn.current, ...Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href]") ?? [])].filter(Boolean) as HTMLElement[];
    items()[1]?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        btn.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const list = items();
      const i = list.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? list.length - 1 : i - 1) : i === list.length - 1 ? 0 : i + 1;
      e.preventDefault();
      list[next]?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !btn.current?.contains(t)) setOpen(false);
    };
    // Switching to a wide layout (rotation, resize) leaves the inline links; drop the sheet.
    const wide = window.matchMedia("(min-width: 640px)");
    const onWide = () => wide.matches && setOpen(false);

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer, true);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer, true);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const bar = "absolute left-0 h-[1.5px] w-4 rounded-full bg-current transition-transform duration-200 ease-[cubic-bezier(.2,.7,.2,1)]";
  return (
    <div className={`relative ${className}`}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        data-sound="toggle"
        onClick={() => toggle(!open)}
        className={`flex h-7 w-7 items-center justify-center rounded-full border bg-surface transition-colors duration-150 ${open ? "border-wire-strong text-ink" : "border-line text-ink-2 hover:text-ink"}`}
      >
        <span aria-hidden className="relative block h-3 w-4">
          <span className={`${bar} top-[2px] ${open ? "translate-y-[3.25px] rotate-45" : ""}`} />
          <span className={`${bar} bottom-[2px] ${open ? "-translate-y-[3.25px] -rotate-45" : ""}`} />
        </span>
      </button>
      <div
        ref={panel}
        id={id}
        inert={!open}
        // Visibility flips instantly on open (so the first link can take focus right away) and
        // waits for the fade on close.
        className={`absolute right-0 top-[calc(100%+10px)] z-40 w-52 origin-top-right rounded-2xl border border-line bg-surface p-1.5 shadow-[0_16px_40px_-16px_rgb(0_0_0/0.45)] duration-200 ease-[cubic-bezier(.2,.7,.2,1)] ${
          open ? "visible scale-100 opacity-100 transition-[opacity,transform]" : "invisible scale-95 opacity-0 transition-[opacity,transform,visibility]"
        }`}
      >
        <nav aria-label="Pages">
          <ul>
            {links.map((l) => {
              const active = path === l.href || (l.href !== "/" && path?.startsWith(l.href));
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-[15px] transition-colors duration-150 hover:bg-raised ${active ? "text-ink" : "text-ink-2"}`}
                  >
                    {l.label}
                    {active && <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ink" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
