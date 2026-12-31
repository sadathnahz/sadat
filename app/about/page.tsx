import type { Metadata } from "next";
import Link from "next/link";
import { Avatar } from "@/components/Avatar";
import { Contact } from "@/components/Contact";
import { MediaStage } from "@/components/Placeholder";
import { about, person, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Sadath N: founding designer for startups, based in Bengaluru. Fractional design practice, OneTrust, and co-founder of Outline.",
  alternates: { canonical: "/about/" },
};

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
// Gentle arc: cards tilt away from the centre and dip at the edges.
const tilt = [-6, -3.5, -1.5, 0, 1.5, 3.5, 6];
const dip = [28, 12, 4, 0, 4, 12, 28];

export default function AboutPage() {
  return (
    <>
      {/* PLACEHOLDER: personal photos */}
      <section aria-label="Photos" className="mt-12 sm:mt-16">
        <ul className="strip flex gap-4 overflow-x-auto pb-10 pt-6" tabIndex={0} aria-label="Photos, scrollable">
          {about.photos.map((ph, i) => (
            <li key={ph.caption} className="reveal w-[180px] shrink-0 sm:w-[210px]" style={r(1 + i * 0.5)}>
              <div style={{ transform: `translateY(${dip[i % dip.length]}px) rotate(${tilt[i % tilt.length]}deg)` }}>
                <MediaStage media={ph} ratio="4 / 5" className="shadow-[0_12px_30px_-18px_rgb(0_0_0/0.45)]" />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="col mt-6">
        <div className="reveal flex items-center gap-4" style={r(3)}>
          <Avatar size={52} rounded="rounded-full" />
          <div>
            <h1 className="text-[15px] font-medium">{about.title}</h1>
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
            , or get in touch directly at{" "}
            <a className="link text-ink" href={`mailto:${person.email}`}>
              {person.email}
            </a>
            .
          </p>
        </div>
      </section>

      <div className="mt-[var(--gap-section)]">
        <Contact />
      </div>
    </>
  );
}
