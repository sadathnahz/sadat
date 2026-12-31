"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useSyncExternalStore } from "react";
import { person, socials } from "@/content/site";
import { useEffectPref } from "./prefs";
import { sfx } from "./sound";
import { THEME_KEY } from "./theme";
import {
  ArrowUpIcon,
  DribbbleIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SunIcon,
  XIcon,
} from "./icons";

// Theme lives on <html data-theme>; subscribe to it so the toggle icon stays in sync.
function subscribeTheme(cb: () => void) {
  const mo = new MutationObserver(cb);
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
}
const getTheme = () => document.documentElement.dataset.theme ?? "dark";
const getServerTheme = () => "dark";

const finePointer = () =>
  typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

export function Dock() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();
  const sound = useEffectPref("sound");

  const toggleTheme = () => {
    if (sound) sfx.toggle(theme !== "dark");
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  };

  const links = [
    { label: `Email ${person.email}`, href: `mailto:${person.email}`, icon: <MailIcon /> },
    { label: `X ${socials.x.handle}`, href: socials.x.href, icon: <XIcon width={16} height={16} /> },
    { label: "LinkedIn", href: socials.linkedin.href, icon: <LinkedInIcon width={16} height={16} /> },
    { label: "Dribbble", href: socials.dribbble.href, icon: <DribbbleIcon /> },
  ];

  return (
    <nav
      aria-label="Quick links"
      className="reveal fixed inset-x-0 bottom-4 z-40 flex justify-center px-3 sm:bottom-6"
      style={{ ["--i" as string]: 9 }}
    >
      <motion.div
        onMouseMove={(e) => !reduce && finePointer() && mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        className="flex items-center gap-0.5 rounded-full border border-line p-1.5 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)] backdrop-blur-xl backdrop-saturate-150"
        style={{ background: "var(--dock)" }}
      >
        <a
          href={person.resumePdf}
          target="_blank"
          rel="noreferrer"
          data-sound
          aria-label="Resume (PDF, opens in a new tab)"
          className="mr-1 flex h-10 items-center rounded-full bg-raised px-4 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-wire-strong"
        >
          Resume
        </a>
        {links.map((l, i) => (
          <DockItem key={l.href} mouseX={mouseX} label={l.label} href={l.href} hideOnMobile={i >= 3}>
            {l.icon}
          </DockItem>
        ))}
        <span aria-hidden className="mx-1 h-5 w-px bg-line" />
        <DockItem
          mouseX={mouseX}
          label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={toggleTheme}
          sound="toggle"
        >
          {theme === "dark" ? (
            <SunIcon className="text-amber-400" />
          ) : (
            <MoonIcon className="text-indigo-500" />
          )}
        </DockItem>
        <DockItem
          mouseX={mouseX}
          label="Back to top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
            })
          }
        >
          <ArrowUpIcon />
        </DockItem>
      </motion.div>
    </nav>
  );
}

function DockItem({
  mouseX,
  label,
  href,
  onClick,
  children,
  hideOnMobile,
  pressed,
  sound = "",
}: {
  mouseX: MotionValue<number>;
  label: string;
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  hideOnMobile?: boolean;
  /** For toggles: exposes on/off state to assistive tech. */
  pressed?: boolean;
  /** `data-sound` value; "toggle" skips the generic click tap (the toggle plays its own). */
  sound?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  // macOS-style magnification: size grows as the pointer gets closer.
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect();
    return b ? x - b.left - b.width / 2 : Infinity;
  });
  const size = useSpring(useTransform(distance, [-110, 0, 110], [40, 48, 40]), {
    stiffness: 400,
    damping: 30,
    mass: 0.4,
  });
  // Width grows (so neighbours make room) but height stays 40px: the dock never changes
  // height, and the highlight and icon scale from their centre, so the padding above and
  // below stays equal while magnified.
  const scale = useTransform(size, (s) => s / 40);

  const cls =
    "group relative flex h-10 items-center justify-center text-ink-2 transition-colors duration-150 hover:text-ink " +
    (hideOnMobile ? "max-[520px]:hidden" : "");
  const body = (
    <>
      <motion.span
        aria-hidden
        style={{ scale }}
        className="absolute inset-y-0 left-1/2 -ml-5 w-10 rounded-full transition-colors duration-150 group-hover:bg-raised"
      />
      <motion.span style={{ scale }} className="relative flex items-center justify-center">
        {children}
      </motion.span>
    </>
  );
  const tip = (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-line bg-surface px-2 py-1 text-[11px] text-ink-2 opacity-0 transition-opacity duration-150 group-hover:opacity-100"
    >
      {label}
    </span>
  );

  if (href) {
    const external = href.startsWith("http");
    return (
      <motion.a
        ref={ref as React.Ref<HTMLAnchorElement>}
        href={href}
        aria-label={label}
        data-sound={sound}
        style={{ width: size }}
        className={cls}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {body}
        {tip}
      </motion.a>
    );
  }
  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      data-sound={sound}
      onClick={onClick}
      style={{ width: size }}
      className={cls}
    >
      {body}
      {tip}
    </motion.button>
  );
}
