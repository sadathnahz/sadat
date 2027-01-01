import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { Contact } from "@/components/Contact";
import { WorkIndex } from "@/components/WorkIndex";
import { home } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Work",
  description: "Case studies, studio work and products by Sadath.",
  path: "/work/",
});

export default function WorkPage() {
  return (
    <>
      <section className="col pt-16 sm:pt-24">
        <h1 className="reveal text-[15px] font-medium" style={{ ["--i" as string]: 1 }}>
          Work
        </h1>
        <p className="reveal mt-1 max-w-[480px] text-ink-2" style={{ ["--i" as string]: 2 }}>
          {home.workBlurb}
        </p>
        <div className="mt-10">
          <WorkIndex />
        </div>
      </section>
      <div className="mt-[var(--gap-section)]">
        <Contact />
      </div>
    </>
  );
}
