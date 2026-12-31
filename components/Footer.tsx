"use client";

import { usePathname } from "next/navigation";
import { person } from "@/content/site";

export function Footer() {
  const wide = /^\/work\/[^/]+/.test(usePathname() ?? "");
  return (
    <footer className={`${wide ? "mx-auto max-w-[1180px] px-6" : "col"} mt-24 flex flex-wrap justify-between gap-2 border-t border-line pb-32 pt-6 text-[12px] text-ink-3`}>
      <p>Designed and built by {person.name}.</p>
      <p>© {person.footerYear}</p>
    </footer>
  );
}
