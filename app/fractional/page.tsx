import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import { CopyEmail } from "@/components/Chips";
import { fractional, person, testimonials } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "Fractional",
  description: "Founding product design, part-time: Sadath's fractional design practice for early and mid-stage teams.",
  path: "/fractional/",
});

const r = (i: number) => ({ ["--i" as string]: i });

export default function FractionalPage() {
  const quote = testimonials[fractional.quote];
  const [lead, ...rest] = (quote?.text ?? "").split(/(?<=[.!?])\s+/);
  return (
    // Same single column, type scale and rhythm as /about and /studio.
    <section className="col pt-16 sm:pt-24">
      <h1 className="reveal text-[19px] font-medium leading-snug tracking-[-0.015em]" style={r(1)}>
        {fractional.title}
      </h1>
      <p className="reveal mt-1 text-ink-2" style={r(1)}>
        {fractional.sub}
      </p>

      <div className="mt-8 space-y-4 text-[14.5px] text-ink-2">
        {fractional.paragraphs.map((p, i) => (
          <p key={p} className="reveal" style={r(2 + i)}>
            {p}
          </p>
        ))}
      </div>

      <div className="reveal mt-8 flex flex-wrap items-center gap-2" style={r(5)}>
        <a
          href={person.bookingUrl}
          data-booking
          aria-haspopup="dialog"
          target="_blank"
          rel="noreferrer"
          data-sound
          className="inline-flex h-8 items-center rounded-full bg-ink px-3.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
        >
          Book a call
        </a>
        <CopyEmail className="h-8" />
      </div>

      {/* The engagement at a glance, as a ticket */}
      <div className="reveal stamp mt-10 rounded-[18px] shadow-[0_18px_40px_-28px_rgb(0_0_0/0.35)]" style={r(6)}>
        <dl className="px-5 py-2">
          {fractional.ticket.map((row, k) => (
            <div
              key={row.label}
              className={`flex items-center justify-between gap-6 py-3.5 ${k < fractional.ticket.length - 1 ? "border-b border-[color-mix(in_srgb,var(--ink)_10%,transparent)]" : ""}`}
            >
              <dt className="text-[14px] text-ink-2">{row.label}</dt>
              <dd className="flex items-center gap-2 text-right text-[14.5px] font-medium text-ink">
                {"live" in row && row.live && <span className="pulse relative h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />}
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {quote?.text && (
        <figure className="reveal mt-12" style={r(7)}>
          <blockquote className="text-[14.5px] leading-relaxed">
            “<span className="text-ink">{lead}</span>
            {rest.length > 0 && <span className="text-ink-3"> {rest.join(" ")}</span>}”
          </blockquote>
          <figcaption className="mt-3 flex items-center justify-between gap-4 text-[13px]">
            <span>
              <span className="font-medium text-ink">{quote.name}</span> <span className="text-ink-3">{quote.title}</span>
            </span>
            {quote.logo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={quote.logo} alt="" aria-hidden className="h-[16px] w-auto opacity-60 dark:invert" />
            )}
          </figcaption>
        </figure>
      )}
    </section>
  );
}
