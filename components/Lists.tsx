import { Dates } from "./Dates";
import { experience, products, recognition } from "@/content/site";
import { ArrowUpRight } from "./icons";

export function ProductList() {
  return (
    <ul className="-mx-2">
      {products.map((p) => (
        <li key={p.name}>
          <a
            href={p.href}
            target="_blank"
            rel="noreferrer"
            className="group flex items-baseline justify-between gap-4 rounded-lg px-2 py-2 transition-colors duration-150 hover:bg-surface"
          >
            <span className="min-w-0">
              <span className="text-ink">{p.name}</span> <span className="text-ink-3">{p.line}</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[12px] text-ink-3">
              <span className="hidden sm:inline">{p.note}</span>
              <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ExperienceList() {
  return (
    <ul className="space-y-1">
      {experience.map((e) => {
        const inner = (
          <>
            <span
              aria-hidden
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-[12px] font-medium text-ink-2"
              title="Placeholder logo"
            >
              {e.mark}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-ink">{e.company}</span>
              <span className="block text-ink-3">
                {e.role}
                {e.location ? <span className="hidden sm:inline"> · {e.location}</span> : null}
              </span>
            </span>
            <span className="shrink-0 pt-px text-[13px] text-ink-3 tabular-nums">
              <Dates value={e.dates} />
            </span>
          </>
        );
        const cls = "-mx-2 flex items-start gap-3 rounded-lg px-2 py-2.5";
        return (
          <li key={e.company}>
            {e.href ? (
              <a href={e.href} target="_blank" rel="noreferrer" className={`${cls} transition-colors duration-150 hover:bg-surface`}>
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
      {recognition.map((r) => (
        <li key={r.title}>
          <a href={r.href} target="_blank" rel="noreferrer" className="-mx-2 flex items-start gap-3 rounded-lg px-2 py-2.5 transition-colors duration-150 hover:bg-surface">
            <span aria-hidden className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-[12px] text-ink-2">
              ★
            </span>
            <span className="flex-1">
              <span className="block text-ink">{r.title}</span>
              <span className="block text-ink-3">{r.detail}</span>
            </span>
            <span className="text-[13px] text-ink-3">Mentor</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
