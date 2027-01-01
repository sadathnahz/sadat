"use client";

import dynamic from "next/dynamic";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { person } from "@/content/site";
import { CalFallback } from "./CalFallback";
import type { CalTheme } from "./CalEmbed";
import { CloseIcon } from "./icons";
import { sfx } from "./sound";

/**
 * "Book a call" in an in-page dialog instead of a new tab.
 *
 * Every booking trigger stays a real link to Cal.com (`<a href={person.bookingUrl} data-booking>`),
 * so without JS, or with a modifier/middle click, it still opens Cal.com in a new tab. A plain click
 * is intercepted here and opens this dialog instead.
 *
 * It's a native modal <dialog>: showModal() makes the rest of the page inert, which keeps focus
 * inside even when it's in Cal's cross-origin iframe (a keydown-based trap can't see keys pressed
 * there). Esc, the ✕ button and a click on the backdrop close it; page scroll is locked while open.
 * The booker itself (CalEmbed + Cal's embed.js) is only downloaded on the first open.
 */

const CalEmbed = dynamic(
  () =>
    import("./CalEmbed").catch(() => ({
      default: ({ href }: { calLink: string; theme: CalTheme; href: string }) => <CalFallback href={href} />,
    })),
  {
    ssr: false,
    loading: () => (
      <div className="grid h-full place-items-center text-[13px] text-ink-3" role="status">
        Loading the calendar…
      </div>
    ),
  },
);

const calLink = new URL(person.bookingUrl).pathname.replace(/^\/|\/$/g, "");

// Theme lives on <html data-theme> (see Dock).
const subscribeTheme = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const getTheme = (): CalTheme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function BookingModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  // Mount the booker on first open and keep it, so reopening is instant.
  const [mounted, setMounted] = useState(false);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as CalTheme);
  const titleId = useId();

  // Intercept plain clicks on any booking link on the page.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-booking]");
      if (!link) return;
      e.preventDefault();
      opener.current = link;
      setMounted(true);
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!open) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) d.showModal();
    closeBtn.current?.focus();
    const html = document.documentElement;
    const prev = { overflow: html.style.overflow, pad: document.body.style.paddingRight };
    const gutter = window.innerWidth - html.clientWidth;
    html.style.overflow = "hidden";
    if (gutter > 0) document.body.style.paddingRight = `${gutter}px`;
    return () => {
      html.style.overflow = prev.overflow;
      document.body.style.paddingRight = prev.pad;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-modal="true"
      aria-labelledby={titleId}
      className="booking m-auto h-[min(700px,calc(100dvh-48px))] max-h-none w-[min(1120px,calc(100vw-48px))] max-w-none overflow-hidden rounded-[28px] border border-line bg-raised p-0 text-ink shadow-[0_30px_80px_rgb(0_0_0/0.45)] max-sm:h-dvh max-sm:w-screen max-sm:rounded-none max-sm:border-0"
      // Esc: the browser closes the dialog; play the close tap (buttons get theirs from Effects).
      onCancel={() => sfx.click()}
      onClose={() => {
        setOpen(false);
        opener.current?.focus({ preventScroll: true });
      }}
      // The panel fills the dialog, so a click that lands on the dialog itself came from the backdrop.
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sfx.click();
          e.currentTarget.close();
        }
      }}
    >
      <div className="flex h-full flex-col">
        <div className="flex shrink-0 items-center justify-between gap-4 py-4 pl-7 pr-4 max-sm:pl-5 max-sm:pr-3 max-sm:pt-[max(12px,env(safe-area-inset-top))]">
          <h2 id={titleId} className="text-[15px] text-ink-2">
            Book an intro call
          </h2>
          <button
            ref={closeBtn}
            type="button"
            aria-label="Close"
            onClick={() => ref.current?.close()}
            className="grid h-10 w-10 place-items-center rounded-full bg-surface text-ink-2 transition-colors hover:bg-bg hover:text-ink"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="min-h-0 flex-1 px-3 pb-3 max-sm:px-0 max-sm:pb-0">
          <div className="h-full overflow-hidden rounded-[20px] bg-surface max-sm:rounded-none">
            {/* Cal only half-applies a live theme change, so remount the booker when the site theme flips. */}
            {mounted && <CalEmbed key={theme} calLink={calLink} theme={theme} href={person.bookingUrl} />}
          </div>
        </div>
      </div>
    </dialog>
  );
}
