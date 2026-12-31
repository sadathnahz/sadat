import { products } from "@/content/site";
import { ArrowUpRight } from "./icons";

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

export { ExperienceList } from "./Experience";
