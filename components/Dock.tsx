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
import { setEffect, useEffectPref, usePrefersReducedMotion } from "./prefs";
import { useUI } from "./Providers";
import { sfx } from "./sound";
import { THEME_KEY } from "./theme";
import {
  ArrowUpIcon,
  DribbbleIcon,
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  MoonIcon,
  SnowIcon,
  SoundOffIcon,
  SoundOnIcon,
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
  const { openResume } = useUI();
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const mouseX = useMotionValue(Infinity);
  const reduce = useReducedMotion();
  const sound = useEffectPref("sound");
  const snow = useEffectPref("snow");
  const reduceMotion = usePrefersReducedMotion();

  const toggleSound = () => {
    setEffect("sound", !sound);
    if (!sound) sfx.toggle(true); // confirm it's on; turning off stays silent
  };
  const toggleSnow = () => {
    setEffect("snow", !snow);
    if (sound) sfx.toggle(!snow);
  };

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
    { label: "GitHub", href: socials.github.href, icon: <GitHubIcon /> },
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
        data-snow-ledge
        className="flex items-end gap-0.5 rounded-full border border-line p-1.5 shadow-[0_8px_30px_-12px_rgb(0_0_0/0.25)] backdrop-blur-xl backdrop-saturate-150"
        style={{ background: "var(--dock)" }}
      >
        <button
          type="button"
          onClick={openResume}
          data-sound
          className="mr-1 h-10 rounded-full bg-raised px-4 text-[13px] font-medium text-ink transition-colors duration-150 hover:bg-wire-strong"
        >
          Resume
        </button>
        {links.map((l, i) => (
          <DockItem key={l.href} mouseX={mouseX} label={l.label} href={l.href} hideOnMobile={i >= 3}>
            {l.icon}
          </DockItem>
        ))}
        <span aria-hidden className="mx-1 mb-2.5 h-5 w-px self-end bg-line" />
        <DockItem
          mouseX={mouseX}
          label={sound ? "Mute sounds" : "Turn on sounds"}
          pressed={sound}
          onClick={toggleSound}
          sound="toggle"
          hideOnMobile
        >
          {sound ? <SoundOnIcon /> : <SoundOffIcon />}
        </DockItem>
        {!reduceMotion && (
          <DockItem
            mouseX={mouseX}
            label={snow ? "Stop the snow" : "Let it snow"}
            pressed={snow}
            onClick={toggleSnow}
            sound="toggle"
            hideOnMobile
          >
            <SnowIcon className={snow ? "text-ink" : "opacity-60"} />
          </DockItem>
        )}
        <DockItem
          mouseX={mouseX}
          label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          onClick={toggleTheme}
          sound="toggle"
        >
          {theme === "dark" ? <SunIcon /> : <MoonIcon />}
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
  const size = useSpring(useTransform(distance, [-110, 0, 110], [40, 52, 40]), {
    stiffness: 400,
    damping: 30,
    mass: 0.4,
  });

  const cls =
    "group relative flex aspect-square items-center justify-center rounded-full text-ink-2 transition-colors duration-150 hover:bg-raised hover:text-ink " +
    (hideOnMobile ? "max-[520px]:hidden" : "");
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
        {children}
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
      {children}
      {tip}
    </motion.button>
  );
}
