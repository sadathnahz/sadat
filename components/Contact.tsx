import { home, person } from "@/content/site";
import { CopyEmail } from "./Chips";
import { HandText } from "./Hand";

/** The closing ask. Every page ends here. */
export function Contact({ heading, body, id }: { heading?: string; body?: string; id?: string }) {
  return (
    <section id={id} aria-labelledby={`${id ?? "contact"}-h`} className="col">
      <h2 id={`${id ?? "contact"}-h`} className="text-[15px] font-medium">
        {heading ?? home.contact.heading}
      </h2>
      <p className="mt-1 max-w-[460px] text-ink-2">{body ?? home.contact.body}</p>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <a
          href={person.bookingUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-8 items-center rounded-full bg-ink px-3.5 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
        >
          Book a call
        </a>
        <CopyEmail className="h-8" />
      </div>
      <div className="mt-8 text-ink">
        <HandText text={home.contact.signoff} size={34} trigger="view" duration={1600} />
      </div>
    </section>
  );
}
