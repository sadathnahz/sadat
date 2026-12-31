import type { Metadata } from "next";
import Link from "next/link";
import { Contact } from "@/components/Contact";
import { ArrowUpRight } from "@/components/icons";
import { QuoteRotator } from "@/components/QuoteRotator";
import { clients, projects, studio, testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "Studio",
  description: "Outline: a small senior design and build studio for founders shipping with AI.",
  alternates: { canonical: "/studio/" },
};

const r = (i: number) => ({ ["--i" as string]: i });

export default function StudioPage() {
  const outlineWork = projects.filter((p) => p.org === "Outline");
  return (
    <>
      <section className="col pt-16 sm:pt-24">
        <p className="reveal mb-8 rounded-[var(--radius)] border border-line bg-surface px-4 py-3 text-[13px] text-ink-2" style={r(0)}>
          {studio.pointer.before}
          <Link href={studio.pointer.href} className="link text-ink">
            {studio.pointer.label}
          </Link>
          .
        </p>
        <p className="reveal text-[13px] text-ink-3" style={r(1)}>
          {studio.eyebrow}
        </p>
        <h1 className="reveal mt-1 text-[19px] font-medium leading-snug tracking-[-0.015em]" style={r(1)}>
          {studio.title}
        </h1>
        <p className="reveal mt-1 text-ink-2" style={r(2)}>
          {studio.sub}
        </p>

        <div className="mt-8 space-y-4 text-[14.5px] text-ink-2">
          {studio.paragraphs.map((p, i) => (
            <p key={p} className="reveal" style={r(3 + i)}>
              {p}
            </p>
          ))}
        </div>

        <div className="reveal mt-8 flex flex-wrap gap-2" style={r(6)}>
          <a
            href={studio.cta.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-ink px-3.5 text-[13px] font-medium text-bg hover:opacity-85"
          >
            {studio.cta.label} <ArrowUpRight />
          </a>
        </div>

        {/* Ticket-style spec card */}
        <dl className="ticket reveal mt-10 grid gap-px overflow-hidden rounded-[var(--radius)] bg-line sm:grid-cols-2" style={r(7)}>
          {studio.spec.map((s) => {
            const todo = s.value.startsWith("TODO");
            return (
              <div key={s.label} className="bg-surface px-6 py-4 last:sm:col-span-2">
                <dt className="text-[12px] text-ink-3">{s.label}</dt>
                <dd className={`mt-0.5 flex items-center gap-2 ${todo ? "text-ink-3" : "text-ink"}`}>
                  {"live" in s && s.live && <span className="pulse relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />}
                  {todo ? (
                    <>
                      <span className="rounded-full border border-dashed border-wire-strong px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider">
                        Placeholder
                      </span>
                      {s.value.replace(/^TODO:\s*/, "")}
                    </>
                  ) : (
                    s.value
                  )}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <section aria-labelledby="services-h" className="col mt-[var(--gap-section)]">
        <h2 id="services-h" className="mb-3 text-[14px] text-ink-3">
          What we do
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-2">
          {studio.services.map((s) => (
            <li key={s} className="text-ink">
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="outline-work-h" className="col mt-[var(--gap-section)]">
        <h2 id="outline-work-h" className="mb-3 text-[14px] text-ink-3">
          Outline work
        </h2>
        <ul className="-mx-2">
          {outlineWork.map((p) => (
            <li key={p.slug}>
              <Link
                href={p.caseStudy ? `/work/${p.slug}/` : "/work/"}
                className="flex items-baseline justify-between gap-4 rounded-lg px-2 py-2 transition-colors hover:bg-surface"
              >
                <span>
                  <span className="text-ink">{p.name}</span> <span className="text-ink-3">{p.descriptor}</span>
                </span>
                <span className="text-[12px] text-ink-3">{p.caseStudy ? "Case study" : "Shots"}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-ink-3">Also for {clients.slice(0, 6).join(", ")} and others.</p>
      </section>

      <section aria-labelledby="kind-words-h" className="col mt-[var(--gap-section)]">
        <h2 id="kind-words-h" className="mb-3 text-[14px] text-ink-3">
          Kind words
        </h2>
        <QuoteRotator quotes={testimonials} />
      </section>

      <div className="mt-[var(--gap-section)]">
        <Contact heading="Have an AI prototype that needs to become a product?" body="Tell us where it is today and where it needs to be. Most requests get a reply within 48 hours." actions />
      </div>
    </>
  );
}
