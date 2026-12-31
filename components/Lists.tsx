import { experience, products, recognition } from "@/content/site";
import { Dates } from "./Dates";
import { ArrowUpRight } from "./icons";

/**
 * Company mark tile. Logos are drawn as a CSS mask filled with the current text colour,
 * so the same file works in light and dark themes. Falls back to a monogram.
 */
export function LogoTile({ logo, mark, label }: { logo?: string; mark: string; label: string }) {
  return (
    <span
      aria-hidden
      title={logo ? `${label} logo` : `${label} (logo to come)`}
      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-line bg-surface text-[12px] font-medium text-ink-2"
    >
      {logo ? (
        <span
          className="block h-4 w-4 bg-current"
          style={{
            maskImage: `url(${logo})`,
            WebkitMaskImage: `url(${logo})`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      ) : (
        mark
      )}
    </span>
  );
}

/** A product's own app icon (full colour), or a monogram until one exists. */
function ProductIcon({ icon, name }: { icon?: string; name: string }) {
  const box = "flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-[7px] border border-line bg-surface";
  const iconBox = box.replace("bg-surface", "bg-white");
  if (!icon) {
    return (
      <span aria-hidden title={`${name} (icon to come)`} className={`${box} text-[12px] font-medium text-ink-2`}>
        {name[0]}
      </span>
    );
  }
  const svg = icon.endsWith(".svg");
  return (
    <span aria-hidden className={iconBox}>
      <picture>
        {!svg && <source type="image/webp" srcSet={`${icon}.webp`} />}
        { }
        <img src={svg ? icon : `${icon}.png`} alt="" width={28} height={28} className="h-7 w-7 object-cover" />
      </picture>
    </span>
  );
}

export function ProductList() {
  return (
    <ul className="-mx-2">
      {products.map((p) => {
        const todo = p.line.startsWith("TODO");
        const body = (
          <>
            <span className="flex min-w-0 items-center gap-3">
              <ProductIcon icon={p.icon} name={p.name} />
              <span className="min-w-0">
              <span className="text-ink">{p.name}</span>{" "}
              {todo ? (
                <span className="text-ink-3">
                  <span className="mr-1 rounded-full border border-dashed border-wire-strong px-1.5 py-px font-mono text-[10px] uppercase tracking-wider">
                    Placeholder
                  </span>
                  Description to come
                </span>
              ) : (
                <span className="text-ink-3">{p.line}</span>
              )}
              </span>
            </span>
            <span className="flex shrink-0 items-center gap-1 text-[12px] text-ink-3">
              <span className="hidden sm:inline">{p.note}</span>
              {p.href && (
                <ArrowUpRight className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              )}
            </span>
          </>
        );
        const cls = "group flex items-center justify-between gap-4 rounded-lg px-2 py-1.5";
        return (
          <li key={p.name}>
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                data-sound
                className={`${cls} transition-colors duration-150 hover:bg-surface`}
              >
                {body}
              </a>
            ) : (
              <div className={cls}>{body}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function ExperienceList() {
  const rows = [
    ...experience.map((e) => ({
      key: e.company,
      title: e.company,
      sub: e.location ? `${e.role} · ${e.location}` : e.role,
      subMobile: e.role,
      dates: e.dates,
      href: e.href,
      logo: e.logo,
      mark: e.mark,
    })),
    ...recognition.map((r) => ({
      key: r.title,
      title: r.title,
      sub: r.detail,
      subMobile: r.detail,
      dates: r.dates,
      href: r.href,
      logo: r.logo,
      mark: "★",
    })),
  ];
  return (
    <ul className="space-y-1">
      {rows.map((e) => {
        const inner = (
          <>
            <LogoTile logo={e.logo} mark={e.mark} label={e.title} />
            <span className="min-w-0 flex-1">
              <span className="block text-ink">{e.title}</span>
              <span className="block text-ink-3">
                <span className="sm:hidden">{e.subMobile}</span>
                <span className="hidden sm:inline">{e.sub}</span>
              </span>
            </span>
            <span className="shrink-0 pt-px text-right text-[13px] text-ink-3 tabular-nums">
              <Dates value={e.dates} />
            </span>
          </>
        );
        const cls = "-mx-2 flex items-start gap-3 rounded-lg px-2 py-2.5";
        return (
          <li key={e.key}>
            {e.href ? (
              <a
                href={e.href}
                target="_blank"
                rel="noreferrer"
                data-sound
                className={`${cls} transition-colors duration-150 hover:bg-surface`}
              >
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
