import { ContactChips } from "@/components/Chips";
import { Circled } from "@/components/Circled";
import { Contact } from "@/components/Contact";
import { HandText } from "@/components/Hand";
import { ExperienceList, ProductList } from "@/components/Lists";
import { AvatarPlaceholder } from "@/components/Placeholder";
import { QuoteRotator } from "@/components/QuoteRotator";
import { SideNav } from "@/components/SideNav";
import { WorkStrip } from "@/components/WorkStrip";
import { clients, home, person, projects, testimonials } from "@/content/site";

const r = (i: number) => ({ ["--i" as string]: i });

export default function Home() {
  const { intro } = home;
  return (
    <>
      <SideNav items={home.nav} />

      {/* 1 — The hook: who, what, belief, signature, contact. All above the fold. */}
      <section id="overview" aria-label="Introduction" className="col pt-16 sm:pt-24">
        <div className="reveal" style={r(1)}>
          <AvatarPlaceholder />
        </div>
        <h1 className="reveal mt-6 text-[15px] font-medium" style={r(2)}>
          {intro.identity}
        </h1>
        <p className="reveal mt-3 max-w-[520px] text-[14.5px] text-ink-2" style={r(3)}>
          {intro.what.before}
          <Circled href="/studio/">{intro.what.circled}</Circled>
          {intro.what.after}
        </p>
        <p className="reveal mt-4 max-w-[520px] text-[14.5px] text-ink-2" style={r(4)}>
          {intro.belief.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </p>
        <div className="reveal mt-4 text-ink-2" style={r(4)}>
          <HandText text={`— ${person.name}`} size={24} delay={1500} label="Signed, Sadath" />
        </div>
        <div className="reveal mt-5" style={r(5)}>
          <ContactChips />
        </div>
        {person.status.show && (
          <p className="reveal mt-4 inline-flex items-center gap-2 text-[12px] text-ink-3 sm:hidden" style={r(5)}>
            <span className="pulse relative h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
            {person.status.label}
          </p>
        )}
      </section>

      {/* 2 — Selected work */}
      <section id="work" aria-label={home.workHeading} className="mt-[var(--gap-section)]">
        <WorkStrip projects={projects} heading={home.workHeading} />
      </section>

      {/* 3 — Own products */}
      <section id="building" aria-labelledby="building-h" className="col mt-[var(--gap-section)]">
        <h2 id="building-h" className="mb-3 text-[14px] text-ink-3">
          {home.buildingHeading}
        </h2>
        <ProductList />
      </section>

      {/* 4 — Experience */}
      <section id="experience" aria-labelledby="experience-h" className="col mt-[var(--gap-section)]">
        <h2 id="experience-h" className="mb-3 text-[14px] text-ink-3">
          {home.experienceHeading}
        </h2>
        <ExperienceList />
      </section>

      {/* 5 — Proof: Outline's clients and what they say */}
      <section id="proof" aria-labelledby="proof-h" className="col mt-[var(--gap-section)]">
        <div className="mb-4 flex items-baseline justify-between">
          <h2 id="proof-h" className="text-[14px] text-ink-3">
            {home.proofHeading}
          </h2>
          <a href="/studio/" className="link text-[13px] text-ink-2">
            About the studio
          </a>
        </div>
        {/* PLACEHOLDER: client names as text until logo SVGs are added. */}
        <ul className="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius)] border border-line bg-line sm:grid-cols-5">
          {clients.map((c) => (
            <li key={c} className="flex h-14 items-center justify-center bg-bg px-2 text-center text-[13px] font-medium tracking-tight text-ink-3">
              {c}
            </li>
          ))}
        </ul>
        <QuoteRotator quotes={testimonials} />
      </section>

      {/* 6 — The ask */}
      <div className="mt-[var(--gap-section)]">
        <Contact id="contact" />
      </div>
    </>
  );
}
