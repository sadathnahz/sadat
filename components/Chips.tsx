"use client";

import { useState } from "react";
import { person, socials } from "@/content/site";
import { CalendarIcon, CheckIcon, CopyIcon, LinkedInIcon, XIcon } from "./icons";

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
      {/* Social chips: logos instead of words. X is the logo alone at every size (the word
          would just repeat it); LinkedIn adds its name from sm up. Labels stay for screen readers. */}
      <a className={`${chip} px-2`} href={socials.x.href} target="_blank" rel="noreferrer" aria-label={`X ${socials.x.handle}`}>
        <XIcon width={13} height={13} />
      </a>
      <a className={`${chip} px-2 sm:px-2.5`} href={socials.linkedin.href} target="_blank" rel="noreferrer" aria-label="LinkedIn">
        <LinkedInIcon width={14} height={14} />
        <span className="hidden sm:inline" aria-hidden>
          LinkedIn
        </span>
      </a>
    </div>
  );
}
