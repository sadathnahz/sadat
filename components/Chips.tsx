"use client";

import { useState } from "react";
import { person, socials } from "@/content/site";
import { CalendarIcon, CheckIcon, CopyIcon } from "./icons";

const chip =
  "inline-flex h-7 items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 text-[12.5px] text-ink-2 transition-colors duration-150 hover:bg-raised hover:text-ink";

const chipLg =
  "inline-flex h-10 items-center gap-2 rounded-[10px] border border-line bg-surface px-4 text-[14px] text-ink transition-colors duration-150 hover:bg-raised";

export function CopyEmail({ className = "", size = "sm" }: { className?: string; size?: "sm" | "lg" }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      data-sound
      className={`${size === "lg" ? chipLg : chip} ${className}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(person.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        } catch {
          window.location.href = `mailto:${person.email}`;
        }
      }}
      aria-label={copied ? "Email copied" : `Copy email address ${person.email}`}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span aria-live="polite">{copied ? "Copied" : person.email}</span>
    </button>
  );
}

export function ContactChips() {
  return (
    <div className="flex flex-wrap gap-1.5">
      <CopyEmail />
      <a className={chip} href={person.bookingUrl} target="_blank" rel="noreferrer">
        <CalendarIcon /> Book a call
      </a>
      <a className={chip} href={socials.x.href} target="_blank" rel="noreferrer">
        X
      </a>
      <a className={chip} href={socials.linkedin.href} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
    </div>
  );
}
