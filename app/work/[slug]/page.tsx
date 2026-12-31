import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BeforeAfter } from "@/components/BeforeAfter";
import { CaseMedia } from "@/components/CaseMedia";
import { CopyEmail } from "@/components/Chips";
import { ArrowLeft, ArrowUpRight } from "@/components/icons";
import { QuoteCard } from "@/components/Quote";
import { caseStudies, getProject, person } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p?.caseStudy) return {};
  return {
    title: p.name,
    description: p.caseStudy.title,
    alternates: { canonical: `/work/${p.slug}/` },
  };
}

const r = (i: number) => ({ ["--i" as string]: i });

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const cs = project?.caseStudy;
  if (!project || !cs) notFound();
  const more = caseStudies.filter((p) => p.slug !== slug);

  return (
    <article className="mx-auto mt-12 grid max-w-[1180px] gap-x-16 gap-y-12 px-6 sm:mt-16 lg:grid-cols-[minmax(0,400px)_minmax(0,1fr)]">
      {/* Story */}
      <div className="lg:col-start-1 lg:row-start-1">
        <Link href="/work/" className="reveal inline-flex items-center gap-1.5 text-[13px] text-ink-2 hover:text-ink" style={r(1)}>
          <ArrowLeft /> All work
        </Link>
        <p className="reveal mt-8 text-[13px] text-ink-3" style={r(2)}>
          {project.name}
        </p>
        <h1 className="reveal mt-1 text-[19px] font-medium leading-snug tracking-[-0.015em]" style={r(2)}>
          {cs.title}
        </h1>
        {cs.links.length > 0 && (
          <p className="reveal mt-3 flex flex-wrap gap-3" style={r(3)}>
            {cs.links.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noreferrer" className="link inline-flex items-center gap-1 text-ink-2">
                {l.label} <ArrowUpRight />
              </a>
            ))}
          </p>
        )}
        <ul className="reveal mt-4 flex flex-wrap gap-1.5" style={r(3)} aria-label="Tags">
          {project.tags.map((t) => (
            <li key={t} className="rounded-md border border-line bg-surface px-2 py-0.5 text-[12px] text-ink-2">
              {t}
            </li>
          ))}
        </ul>

        <dl className="reveal mt-8 grid grid-cols-2 gap-6 text-[13px]" style={r(4)}>
          <div>
            <dt className="text-ink-3">Time</dt>
            <dd className="mt-1">{cs.time}</dd>
          </div>
          <div>
            <dt className="text-ink-3">Role</dt>
            <dd className="mt-1">{cs.role}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-ink-3">Team</dt>
            <dd className="mt-2 flex -space-x-1.5">
              {cs.team.map((m) => (
                <span
                  key={m.name}
                  title={m.name}
                  className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-bg bg-raised text-[10.5px] font-medium text-ink-2"
                >
                  <span aria-hidden>{m.initials}</span>
                  <span className="sr-only">{m.name}</span>
                </span>
              ))}
              {cs.teamExtra ? (
                <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-bg bg-surface text-[11px] text-ink-3">
                  +{cs.teamExtra}
                </span>
              ) : null}
            </dd>
          </div>
        </dl>

        <div className="mt-10 space-y-8 text-[14.5px] text-ink-2">
          <Beat title="Challenge" body={cs.challenge} i={5} />
          <Beat title="How we worked" body={cs.approach} i={6} />
          <Beat title="Outcome" body={cs.outcome} i={7} />
        </div>
        <ul className="reveal mt-4 grid grid-cols-3 gap-2" style={r(7)} aria-label="Outcome metrics">
          {cs.metrics.map((m) => (
            <li
              key={m.label}
              className={`rounded-lg p-3 ${m.value ? "bg-surface" : "border border-dashed border-wire-strong"}`}
            >
              <p className={`text-[17px] font-medium ${m.value ? "text-ink" : "text-ink-3"}`}>{m.value ?? "—"}</p>
              <p className="mt-0.5 text-[11.5px] leading-tight text-ink-3">
                {m.label}
                {!m.value && <span className="sr-only"> (placeholder)</span>}
              </p>
            </li>
          ))}
        </ul>
      </div>

      {/* Evidence */}
      <div className="reveal space-y-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:pt-[52px]" style={r(5)}>
        <CaseMedia media={cs.media} project={project.name} />
        {cs.beforeAfter && <BeforeAfter before={cs.beforeAfter.before} after={cs.beforeAfter.after} />}
      </div>

      {/* Quote, ask, more work */}
      <div className="lg:col-start-1 lg:row-start-2">
        {cs.quote && <QuoteCard quote={cs.quote} />}

        <div className="mt-10">
          <p className="text-[15px] font-medium">Building something similar? Let’s talk.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <a
              href={person.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-8 items-center rounded-full bg-ink px-3.5 text-[13px] font-medium text-bg hover:opacity-85"
            >
              Book a call
            </a>
            <CopyEmail className="h-8" />
          </div>
        </div>

        <nav aria-labelledby="more-h" className="mt-12">
          <h2 id="more-h" className="mb-2 text-[13px] text-ink-3">
            More work
          </h2>
          <ul className="-mx-2">
            {more.map((p) => (
              <li key={p.slug}>
                <Link href={`/work/${p.slug}/`} className="block rounded-lg px-2 py-1.5 transition-colors hover:bg-surface">
                  <span className="text-ink">{p.name}</span> <span className="text-ink-3">{p.descriptor}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}

function Beat({ title, body, i }: { title: string; body: string; i: number }) {
  const isTodo = body.startsWith("TODO");
  return (
    <section className="reveal" style={r(i)}>
      <h2 className="mb-1.5 text-[13px] text-ink-3">{title}</h2>
      {isTodo ? (
        <p className="rounded-lg border border-dashed border-wire-strong p-3 text-[13px] text-ink-3">
          <span className="mr-2 font-mono text-[10.5px] uppercase tracking-wider">Placeholder</span>
          {body.replace(/^TODO:\s*/, "")}
        </p>
      ) : (
        <p>{body}</p>
      )}
    </section>
  );
}
