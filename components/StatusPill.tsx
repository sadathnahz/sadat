import { person } from "@/content/site";
import { ArrowUpRight } from "./icons";

/**
 * "Open to work" pill. On hover or focus the label slides away to "Let's talk"; it opens
 * the booking dialog (BookingModal). Both labels share one grid cell so the pill keeps a steady width.
 */
export function StatusPill({ className = "" }: { className?: string }) {
  if (!person.status.show) return null;
  const swap = "col-start-1 row-start-1 flex items-center justify-center gap-1.5 transition-[transform,opacity] duration-300 ease-[cubic-bezier(.2,.7,.2,1)] motion-reduce:transition-none";
  return (
    <a
      href={person.bookingUrl}
      data-booking
      aria-haspopup="dialog"
      target="_blank"
      rel="noreferrer"
      data-sound
      aria-label={`${person.status.label}. Let’s talk: book a call`}
      className={`group shrink-0 items-center gap-2 overflow-hidden rounded-full border border-line bg-surface px-3 py-1 text-[12px] max-[359px]:px-2.5 text-ink-2 transition-colors duration-200 hover:border-wire-strong hover:text-ink focus-visible:text-ink ${className}`}
    >
      <span className="pulse relative h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
      <span className="grid" aria-hidden>
        <span className={`${swap} group-hover:-translate-y-full group-hover:opacity-0 group-focus-visible:-translate-y-full group-focus-visible:opacity-0`}>
          <span className="max-[359px]:hidden">{person.status.label}</span>
          <span className="hidden max-[359px]:inline">{person.status.short}</span>
        </span>
        {/* Under 360px the hover label is dropped so it doesn't widen the pill (no hover on phones anyway). */}
        <span className={`${swap} translate-y-full opacity-0 max-[359px]:hidden group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100`}>
          Let’s talk
          <ArrowUpRight width={12} height={12} />
        </span>
      </span>
    </a>
  );
}
