import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { WorkIndex } from "@/components/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies, studio work and products by Sadath.",
  alternates: { canonical: "/work/" },
};

export default function WorkPage() {
  return (
    <>
      <section className="col pt-16 sm:pt-24">
        <h1 className="reveal text-[15px] font-medium" style={{ ["--i" as string]: 1 }}>
          Work
        </h1>
        <p className="reveal mt-1 max-w-[480px] text-ink-2" style={{ ["--i" as string]: 2 }}>
          Design systems at Aquera, founder projects at Outline, and the products I’m building on the side.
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
