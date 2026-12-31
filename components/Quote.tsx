import type { Quote } from "@/content/site";

/** A testimonial. Quotes without `text` (still to be collected, see TODO.md) render nothing. */
export function QuoteCard({ quote, plain = false }: { quote: Quote; plain?: boolean }) {
  if (!quote.text || quote.name.startsWith("TODO")) return null;
  const name = quote.name;
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <figure
      className={
        plain ? "" : "rounded-[var(--radius)] bg-surface p-5"
      }
    >
      <blockquote className="text-[15px] leading-relaxed text-ink">“{quote.text}”</blockquote>
      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-[13px]">
        <span className="flex items-center gap-2.5">
          {!quote.logo && (
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-raised text-[10.5px] font-medium text-ink-2" aria-hidden>
              {initials || "··"}
            </span>
          )}
          <span>
            <span className="text-ink">{name}</span>{" "}
            <span className="text-ink-3">· {quote.title}</span>
          </span>
        </span>
        {quote.source && !quote.logo && (
          <a
            href={quote.source.href}
            target="_blank"
            rel="noreferrer"
            className="text-[12px] text-ink-3 underline decoration-line underline-offset-4 transition-colors hover:text-ink"
          >
            via {quote.source.label}
          </a>
        )}
        {quote.logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={quote.logo} alt="" aria-hidden className="h-[18px] w-auto opacity-60 dark:invert" />
        )}
      </figcaption>
    </figure>
  );
}
