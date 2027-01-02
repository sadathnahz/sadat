import type { Metadata } from "next";
import { pageMetadata } from "@/lib/meta";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { Contact } from "@/components/Contact";
import { PhotoMarquee } from "@/components/PhotoMarquee";
import { Signature } from "@/components/Signature";
import { about, person, socials } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: "Sadath N: product designer in India. Leads design at Aquera and partners with startups as a fractional designer.",
  path: "/about/",
});

/** Renders `[text](href)` inside a paragraph as a link; internal paths use <Link>. */
function Rich({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, k) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return part;
    const [, label, href] = m;
    return href.startsWith("/") ? (
      <Link key={k} href={href} className="link text-ink">
        {label}
      </Link>
    ) : (
      <a key={k} href={href} className="link text-ink" target="_blank" rel="noreferrer">
        {label}
      </a>
    );
  });
}

const r = (i: number) => ({ ["--i" as string]: i });

export default function AboutPage() {
  return (
    <>
      {/* PLACEHOLDER: free stock photos until Sadath's own arrive (see CREDITS.md). */}
      <section aria-label="Photos" className="reveal mt-10 sm:mt-14" style={r(1)}>
        <PhotoMarquee />
      </section>

      <section className="col mt-6">
        <div className="reveal flex items-center gap-4" style={r(3)}>
          <Avatar size={52} rounded="rounded-full" />
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <h1 className="text-[15px] font-medium">{about.title}</h1>
              <span className="text-ink-2" aria-hidden>
                <Signature height={26} delay={600} label="" />
              </span>
            </div>
            <p className="text-ink-3">{about.sub}</p>
          </div>
        </div>
        <div className="mt-6 space-y-4 text-[14.5px] text-ink-2">
          {about.paragraphs.map((p, i) => (
            <p key={p} className="reveal" style={r(4 + i * 0.6)}>
              <Rich text={p} />
            </p>
          ))}
          <p className="reveal" style={r(7)}>
            Find me on{" "}
            <a className="link text-ink" href={socials.x.href} target="_blank" rel="noreferrer">
              X
            </a>
            , or{" "}
            <a className="link text-ink" href={`mailto:${person.email}`}>
              get in touch
            </a>{" "}
            directly.
          </p>
        </div>
      </section>

      <div className="mt-[var(--gap-section)]">
        <Contact />
      </div>
    </>
  );
}
