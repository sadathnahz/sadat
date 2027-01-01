"use client";

import { usePathname } from "next/navigation";
import { person } from "@/content/site";
import { frameClass } from "./frame";

export function Footer() {
  return (
    <footer className={`${frameClass(usePathname())} mt-24 flex flex-wrap justify-between gap-2 border-t border-line pb-32 pt-6 text-[12px] text-ink-3`}>
      <p>Designed and built by {person.name}.</p>
      <p>© {person.footerYear}</p>
    </footer>
  );
}
