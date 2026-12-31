import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { MediaStage } from "@/components/Placeholder";
import { about, socials } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Sadath N: senior product designer at Aquera, co-founder of Outline, mentor and football fan.",
  alternates: { canonical: "/about/" },
};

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
        <h1 className="reveal text-[15px] font-medium" style={r(3)}>
          {about.title}
        </h1>
        <p className="reveal text-ink-3" style={r(3)}>
          {about.sub}
        </p>
        <div className="mt-6 space-y-4 text-[14.5px] text-ink-2">
          {about.paragraphs.map((p, i) => (
            <p key={p} className="reveal" style={r(4 + i * 0.6)}>
              {p}
            </p>
          ))}
          <p className="reveal" style={r(7)}>
            Find me on{" "}
            <a className="link text-ink" href={socials.x.href} target="_blank" rel="noreferrer">
              X
            </a>
            ,{" "}
            <a className="link text-ink" href={socials.dribbble.href} target="_blank" rel="noreferrer">
              Dribbble
            </a>{" "}
            and{" "}
            <a className="link text-ink" href={socials.medium.href} target="_blank" rel="noreferrer">
              Medium
            </a>
            , or get in touch directly.
          </p>
        </div>
      </section>

      <div className="mt-[var(--gap-section)]">
        <Contact />
      </div>
    </>
  );
}
