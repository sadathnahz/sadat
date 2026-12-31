import type { Metadata } from "next";
import { CopyEmail } from "@/components/Chips";
import { fractional, person, testimonials } from "@/content/site";

export const metadata: Metadata = {
  title: "Fractional",
  description: "Founding product design, part-time: Sadath's fractional design practice for early and mid-stage teams.",
  alternates: { canonical: "/fractional/" },
};

const r = (i: number) => ({ ["--i" as string]: i });

export default function FractionalPage() {
  const quote = testimonials[fractional.quote];
  const [lead, ...rest] = (quote?.text ?? "").split(/(?<=[.!?])\s+/);
  return (
    <section className="mx-auto grid max-w-[1180px] gap-14 px-6 pt-16 sm:pt-24 lg:grid-cols-[minmax(0,540px)_minmax(0,420px)] lg:justify-between lg:gap-20 lg:pt-28">
      {/* Left: the offer in Sadath's words */}
      <div>
        <h1 className="reveal text-[22px] font-medium leading-snug tracking-[-0.015em]" style={r(1)}>
          {fractional.title}
        </h1>
        <p className="reveal mt-1 text-[17px] text-ink-3" style={r(1)}>
          {fractional.sub}
        </p>
        <div className="mt-8 space-y-5 text-[15.5px] leading-relaxed text-ink-2">
          {fractional.paragraphs.map((p, i) => (
            <p key={p} className="reveal" style={r(2 + i)}>
              {p}
            </p>
          ))}
        </div>
        <div className="reveal mt-9 flex flex-wrap gap-3" style={r(5)}>
          <CopyEmail size="lg" />
          <a
            href={person.bookingUrl}
            target="_blank"
            rel="noreferrer"
            data-sound
            className="inline-flex h-10 items-center rounded-[10px] bg-ink px-4 text-[14px] font-medium text-bg transition-opacity hover:opacity-85"
          >
            Book a call
          </a>
        </div>
      </div>

      {/* Right: ticket + one kind word */}
      <div className="lg:pt-1">
        <div className="reveal stamp rounded-[18px] shadow-[0_18px_40px_-28px_rgb(0_0_0/0.35)]" style={r(3)}>
          <dl className="px-4 py-3">
            {fractional.ticket.map((row, k) => {
              const todo = row.value.startsWith("TODO");
              return (
                <div
                  key={row.label}
                  className={`flex items-center justify-between gap-6 py-4 ${k < fractional.ticket.length - 1 ? "border-b border-[color-mix(in_srgb,var(--ink)_10%,transparent)]" : ""}`}
                >
                  <dt className="text-[14px] text-ink-2">{row.label}</dt>
                  <dd className={`flex items-center gap-2 text-right text-[15px] ${todo ? "text-ink-3" : "font-medium text-ink"}`}>
                    {"live" in row && row.live && <span className="pulse relative h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden />}
                    {todo ? (
                      <>
                        <span className="rounded-full border border-dashed border-wire-strong px-1.5 py-px font-mono text-[10px] uppercase tracking-wider">
                          TBC
                        </span>
                        {row.value.replace(/^TODO:\s*(e\.g\.\s*)?/, "")}
                      </>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>

        {quote?.text && (
          <figure className="reveal mt-14" style={r(5)}>
            <figcaption className="flex items-center justify-between gap-4 text-[14px]">
              <span>
                <span className="font-medium text-ink">{quote.name}</span> <span className="text-ink-3">{quote.title}</span>
              </span>
              {quote.logo && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={quote.logo} alt="" aria-hidden className="h-[18px] w-auto opacity-60 dark:invert" />
              )}
            </figcaption>
            <blockquote className="mt-3 text-[15.5px] leading-relaxed">
              “<span className="text-ink">{lead}</span>
              {rest.length > 0 && <span className="text-ink-3"> {rest.join(" ")}</span>}”
            </blockquote>
          </figure>
        )}
      </div>
    </section>
  );
}
