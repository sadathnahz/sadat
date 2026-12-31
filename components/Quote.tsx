import type { Quote } from "@/content/site";

/** A testimonial. Without `text` it renders a clearly-marked placeholder. */
export function QuoteCard({ quote }: { quote: Quote }) {
  const pending = quote.name.startsWith("TODO");
  const name = quote.name.replace(/^TODO:\s*/, "");
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <figure
      className={`rounded-[var(--radius)] p-5 ${quote.text ? "bg-surface" : "border border-dashed border-wire-strong"}`}
    >
      {quote.text ? (
        <blockquote className="text-[14px] text-ink">“{quote.text}”</blockquote>
      ) : (
        <blockquote className="text-[13px] text-ink-3">
          <span className="mr-2 rounded-full border border-dashed border-wire-strong px-2 py-0.5 font-mono text-[10.5px] uppercase tracking-wider">
            Placeholder
          </span>
          Quote to come{quote.todo ? ` — ${quote.todo}` : ""}
        </blockquote>
      )}
      <figcaption className="mt-4 flex items-center gap-2.5 text-[13px]">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-raised text-[10.5px] font-medium text-ink-2" aria-hidden>
          {initials || "··"}
        </span>
        <span>
          <span className={pending ? "text-ink-2" : "text-ink"}>
            {pending ? name.charAt(0).toUpperCase() + name.slice(1) + " (TBC)" : name}
          </span> <span className="text-ink-3">· {quote.title}</span>
        </span>
      </figcaption>
    </figure>
  );
}
