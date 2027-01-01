import { home, person } from "@/content/site";
import { CopyEmail } from "./Chips";
import { HandText } from "./Hand";

/**
 * The closing ask. Every page ends here. By default it's just the question and a handwritten
 * "say hello!" that draws itself in and opens the booking dialog; pages with their own pitch (Studio)
 * pass a heading, body and `actions` for the booking and copy-email buttons.
 */
export function Contact({
  heading,
  body,
  id,
  actions = false,
}: {
  heading?: string;
  body?: string;
  id?: string;
  actions?: boolean;
}) {
  const hid = `${id ?? "contact"}-h`;
  return (
    <section id={id} aria-labelledby={hid} className="col">
      <h2 id={hid} className="text-[15px] font-medium">
        {heading ?? home.contact.heading}
      </h2>
      <p className="mt-1 max-w-[460px] text-ink-2">{body ?? home.contact.body}</p>
      {actions && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <a
            href={person.bookingUrl}
            data-booking
            aria-haspopup="dialog"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-8 items-center rounded-full bg-ink px-3.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
          >
            Book a call
          </a>
          <CopyEmail className="h-8" />
        </div>
      )}
      <a
        href={person.bookingUrl}
        data-booking
        aria-haspopup="dialog"
        target="_blank"
        rel="noreferrer"
        data-sound
        aria-label="Say hello: book a call"
        className="mt-7 inline-block rounded-md text-ink"
      >
        <HandText text={home.contact.signoff} size={36} trigger="view" duration={1700} label="" replayOnHover={false} />
      </a>
    </section>
  );
}
