"use client";

import { useId, useState, type FocusEvent, type PointerEvent } from "react";
import { experience, recognition } from "@/content/site";
import { Dates } from "./Dates";
import { ArrowUpRight } from "./icons";

/** Company logo: a full-colour square tile, the same treatment on every row. */
export function LogoTile({ logo }: { logo: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo}
      alt=""
      aria-hidden
      width={28}
      height={28}
      className="h-7 w-7 shrink-0 rounded-md bg-white object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
    />
  );
}

type Row = {
  key: string;
  title: string;
  sub: string;
  subMobile: string;
  dates: string;
  href?: string;
  logo: string;
  details: string[];
};

const rows: Row[] = [
  ...experience.map((e) => ({
    key: e.company,
    title: e.company,
    sub: e.location ? `${e.role} · ${e.location}` : e.role,
    subMobile: e.role,
    dates: e.dates,
    href: e.href,
    logo: e.logo,
    details: e.details,
  })),
  ...recognition.map((r) => ({
    key: r.title,
    title: r.title,
    sub: r.detail,
    subMobile: r.detail,
    dates: r.dates,
    href: r.href,
    logo: r.logo,
    details: r.details,
  })),
];

/**
 * One experience row. The details open while a mouse hovers the row or the keyboard focuses it,
 * and a click or tap pins them open (the only way in on touch screens).
 */
function ExperienceRow({ row }: { row: Row }) {
  const id = useId();
  const [pinned, setPinned] = useState(false);
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const open = pinned || hover || focus;

  const onEnter = (e: PointerEvent) => e.pointerType === "mouse" && setHover(true);
  const onLeave = (e: PointerEvent) => e.pointerType === "mouse" && setHover(false);
  const onFocus = (e: FocusEvent) => {
    // Only keyboard focus opens a row; a mouse click focuses the button too.
    if ((e.target as HTMLElement).matches(":focus-visible")) setFocus(true);
  };
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false);
  };

  return (
    <li>
      <div
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        onFocus={onFocus}
        onBlur={onBlur}
        data-open={open || undefined}
        className="-mx-2 rounded-lg px-2 py-2.5"
      >
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setPinned((p) => !p)}
          data-sound
          className="flex w-full items-start gap-3 rounded-md text-left"
        >
          <LogoTile logo={row.logo} />
          <span className="min-w-0 flex-1">
            <span className="block text-ink">{row.title}</span>
            <span className="block text-ink-3">
              <span className="sm:hidden">{row.subMobile}</span>
              <span className="hidden sm:inline">{row.sub}</span>
            </span>
          </span>
          <span className="shrink-0 pt-px text-right text-[13px] text-ink-3 tabular-nums">
            <Dates value={row.dates} />
          </span>
        </button>
        <div
          id={id}
          role="region"
          aria-label={`${row.title} details`}
          inert={!open}
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden">
            <div className="space-y-2 pb-1 pl-10 pt-3 text-[14px] leading-relaxed text-ink-2">
              {row.details.map((d) => (
                <p key={d}>{d}</p>
              ))}
              {row.href && (
                <a
                  href={row.href}
                  target="_blank"
                  rel="noreferrer"
                  data-sound
                  className="inline-flex items-center gap-1 text-[13px] text-ink-3 underline decoration-line underline-offset-4 transition-colors hover:text-ink"
                >
                  {row.href.replace(/^https?:\/\/(www\.)?/, "")}
                  <ArrowUpRight />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}

export function ExperienceList() {
  return (
    <ul className="space-y-1">
      {rows.map((r) => (
        <ExperienceRow key={r.key} row={r} />
      ))}
    </ul>
  );
}
