import { ContactChips } from "@/components/Chips";
import { Circled } from "@/components/Circled";
import { Contact } from "@/components/Contact";
import { ExperienceList, ProductList } from "@/components/Lists";
import { Avatar } from "@/components/Avatar";
import { HeroIdentity, Signature } from "@/components/Signature";
import { SideNav } from "@/components/SideNav";
import { WorkStrip } from "@/components/WorkStrip";
import { featuredProjects, home, person } from "@/content/site";

const r = (i: number) => ({ ["--i" as string]: i });

export default function Home() {
  const { intro } = home;
  return (
    <>
      <SideNav items={home.nav} />

      {/* 1 — The hook: who, what, belief, signature, contact. All above the fold. */}
      <section id="overview" aria-label="Introduction" className="col pt-16 sm:pt-24">
        <HeroIdentity
          avatar={<Avatar size={56} />}
          before={intro.identity.before}
          name={intro.identity.name}
          after={intro.identity.after}
          revealAvatar={r(1)}
          revealTitle={r(2)}
        />
        <p className="reveal mt-3 max-w-[520px] text-[14.5px] text-ink-2" style={r(3)}>
          {intro.what.before}
          <Circled href={intro.what.circledHref}>{intro.what.circled}</Circled>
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
          <span className="inline-flex items-center gap-2">
            <span aria-hidden>—</span>
            <Signature height={30} delay={1400} label="Signed, Sadath" />
          </span>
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
        <WorkStrip projects={featuredProjects} heading={home.workHeading} />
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

      {/* 5 — The ask */}
      <div className="mt-[var(--gap-section)]">
        <Contact id="contact" />
      </div>
    </>
  );
}
