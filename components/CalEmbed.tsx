"use client";

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect, useState } from "react";
import { CalFallback } from "./CalFallback";

/**
 * Cal.com's official inline booker. Loaded with next/dynamic from BookingModal, so neither this
 * module nor Cal's embed.js is fetched until someone opens the booking dialog for the first time.
 */

const NS = "booking";
/** Give up and show the plain link if the booker hasn't rendered by then. */
const TIMEOUT_MS = 15000;

// Match the booker to the site's palette (see --surface / --ink in globals.css).
const cssVarsPerTheme = {
  light: { "cal-brand": "#1c1c1f", "cal-bg": "#f8f8f7", "cal-bg-muted": "#efefed" },
  dark: { "cal-brand": "#ececee", "cal-bg": "#151517", "cal-bg-muted": "#202023" },
};

export type CalTheme = "dark" | "light";

export default function CalEmbed({ calLink, theme, href }: { calLink: string; theme: CalTheme; href: string }) {
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");

  useEffect(() => {
    let settled = false;
    const settle = (s: "ready" | "failed") => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      setStatus(s);
    };
    const timer = setTimeout(() => settle("failed"), TIMEOUT_MS);
    getCalApi({ namespace: NS })
      .then((cal) => {
        cal("on", { action: "linkReady", callback: () => settle("ready") });
        cal("on", { action: "linkFailed", callback: () => settle("failed") });
      })
      .catch(() => settle("failed"));
    return () => clearTimeout(timer);
  }, []);

  // Theme is fixed per mount (BookingModal remounts this on a theme change).
  useEffect(() => {
    getCalApi({ namespace: NS })
      .then((cal) => cal("ui", { theme, cssVarsPerTheme, hideEventTypeDetails: false, layout: "month_view" }))
      .catch(() => {});
  }, [theme]);

  if (status === "failed") return <CalFallback href={href} />;

  return (
    <div className="relative h-full">
      {status === "loading" && (
        <div className="absolute inset-0 grid place-items-center text-[13px] text-ink-3" role="status">
          <span className="flex items-center gap-2">
            <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-line border-t-ink-2 motion-reduce:animate-none" aria-hidden />
            Loading the calendar…
          </span>
        </div>
      )}
      <Cal
        namespace={NS}
        calLink={calLink}
        config={{ layout: "month_view", theme }}
        className={`h-full w-full overflow-auto transition-opacity duration-300 ${status === "ready" ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}
