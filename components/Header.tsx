"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { person } from "@/content/site";
import { Signature } from "./Signature";

const links = [
  { href: "/work/", label: "Work" },
  { href: "/fractional/", label: "Fractional" },
  { href: "/studio/", label: "Studio" },
  { href: "/about/", label: "About" },
];

export function Header() {
  const path = usePathname();
  // Case studies use a wider two-column layout; match the header to it.
  const wide = /^\/(work\/[^/]+|fractional)/.test(path ?? "");
  return (
    <header
      className={`reveal relative z-30 flex items-center justify-between pt-8 sm:pt-12 ${wide ? "mx-auto max-w-[1180px] px-6" : "col"}`}
      style={{ ["--i" as string]: 0 }}
    >
      <Link href="/" aria-label={`${person.name}, home`} className="-ml-1 rounded-md text-ink">
        <Signature height={34} delay={150} label={person.name} />
      </Link>
      <div className="flex items-center gap-1 sm:gap-3">
        <nav aria-label="Pages" className="flex items-center text-[13px]">
          {links.map((l) => {
            const active = path === l.href || (l.href !== "/" && path?.startsWith(l.href));
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2 py-1 transition-colors sm:px-2.5 duration-150 hover:text-ink ${active ? "text-ink" : "text-ink-3"}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>
        {person.status.show && (
          <span className="hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[12px] text-ink-2 sm:inline-flex">
            <span className="pulse relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {person.status.label}
          </span>
        )}
      </div>
    </header>
  );
}
