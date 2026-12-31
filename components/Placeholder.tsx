import type { Media, PlaceholderKind } from "@/content/site";
import workImages from "@/content/work-images.json";

type ImageInfo = { w: number; h: number; widths: number[] };
const images = workImages as Record<string, ImageInfo>;

function parseRatio(ratio: string) {
  const [a, b] = ratio.split("/").map((n) => Number(n.trim()));
  return b ? a / b : 4 / 3;
}

/**
 * A media stage. Renders an optimised image (`media.image`, AVIF + WebP srcsets) or a raw `src`,
 * otherwise a quiet wireframe composition with a clearly-marked "Placeholder" label.
 * Images close to the stage's aspect ratio fill it; others sit centred on the grey stage.
 */
export function MediaStage({
  media,
  ratio = "4 / 3",
  className = "",
  showLabel = true,
  priority = false,
  sizes = "(min-width: 640px) 520px, 82vw",
  fit,
}: {
  media: Media;
  ratio?: string;
  className?: string;
  showLabel?: boolean;
  priority?: boolean;
  sizes?: string;
  /** Overrides `media.fit`: "cover" always fills and crops the stage. */
  fit?: "cover" | "contain";
}) {
  const alt = media.alt ?? media.caption;
  const info = media.image ? images[media.image] : undefined;
  const hasImage = Boolean(info || media.src);
  const mode = fit ?? media.fit;
  const fill =
    mode === "cover" || (mode !== "contain" && (info ? Math.abs(info.w / info.h / parseRatio(ratio) - 1) < 0.08 : true));

  return (
    <div
      className={`relative overflow-hidden rounded-[var(--radius)] bg-surface ${className}`}
      style={{ aspectRatio: ratio }}
    >
      {info && media.image ? (
        <div className={`absolute inset-0 flex items-center justify-center ${fill ? "" : "p-[5%]"}`}>
          <picture className={fill ? "h-full w-full" : "contents"}>
            <source type="image/avif" srcSet={srcSet(media.image, info, "avif")} sizes={sizes} />
            <source type="image/webp" srcSet={srcSet(media.image, info, "webp")} sizes={sizes} />
            <img
              src={`/work/${media.image}-${info.widths.at(-1)}.webp`}
              alt={alt}
              width={info.w}
              height={info.h}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
              className={
                fill
                  ? `h-full w-full object-cover ${fit === "cover" ? "object-top" : ""}`
                  : "max-h-full max-w-full rounded-[6px] object-contain shadow-[0_10px_30px_-18px_rgb(0_0_0/0.45)]"
              }
            />
          </picture>
        </div>
      ) : media.src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={media.src}
          alt={alt}
          className="absolute inset-0 h-full w-full object-cover"
          loading={priority ? "eager" : "lazy"}
          decoding="async"
        />
      ) : null}
      {!hasImage && (
        <>
          <div className="stage-dots absolute inset-0 opacity-60" aria-hidden />
          <div className="absolute inset-0 flex items-center justify-center p-[9%]" aria-hidden>
            <Wire kind={media.kind} />
          </div>
          <span className="sr-only">Placeholder image: {alt}</span>
          {showLabel && (
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 text-[11px] leading-tight text-ink-3">
              <span className="rounded-full border border-dashed border-wire-strong px-2 py-0.5 font-mono uppercase tracking-wider">
                Placeholder
              </span>
              <span className="truncate">{media.todo ?? media.caption}</span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function srcSet(key: string, info: ImageInfo, ext: "avif" | "webp") {
  return info.widths.map((w) => `/work/${key}-${w}.${ext} ${w}w`).join(", ");
}

const bar = "rounded-full bg-wire";
const block = "rounded-md bg-wire";

function Wire({ kind }: { kind: PlaceholderKind }) {
  switch (kind) {
    case "phone":
      return (
        <div className="flex h-full items-center gap-4">
          {[0, 1].map((i) => (
            <div
              key={i}
              className={`flex h-full max-h-[92%] aspect-[9/19] flex-col gap-2 rounded-[22px] border border-wire-strong bg-bg p-3 ${i ? "hidden translate-y-6 sm:flex" : ""}`}
            >
              <div className={`${bar} mx-auto h-1.5 w-10`} />
              <div className={`${block} mt-2 h-1/3`} />
              <div className={`${bar} h-2 w-3/4`} />
              <div className={`${bar} h-2 w-1/2`} />
              <div className="mt-auto grid grid-cols-2 gap-2">
                <div className={`${block} h-8`} />
                <div className={`${block} h-8`} />
              </div>
            </div>
          ))}
        </div>
      );
    case "components":
      return (
        <div className="grid h-full w-full grid-cols-6 grid-rows-4 gap-2.5">
          <div className={`${block} col-span-2 row-span-2 bg-wire-strong/60`} />
          <div className="col-span-4 flex items-center gap-2 rounded-md border border-wire-strong bg-bg px-3">
            <div className="h-3 w-3 rounded-full bg-wire-strong" />
            <div className={`${bar} h-2 w-1/2`} />
          </div>
          <div className="col-span-2 rounded-full border border-wire-strong bg-bg" />
          <div className="col-span-2 rounded-full bg-wire-strong/70" />
          <div className="col-span-3 row-span-2 flex flex-col gap-2 rounded-md border border-wire-strong bg-bg p-3">
            <div className={`${bar} h-2 w-2/3`} />
            <div className={`${bar} h-2 w-1/2`} />
            <div className="mt-auto flex gap-2">
              <div className="h-5 w-12 rounded-full bg-wire-strong/70" />
              <div className="h-5 w-12 rounded-full border border-wire-strong" />
            </div>
          </div>
          <div className="col-span-3 flex items-center justify-between rounded-md border border-wire-strong bg-bg px-3">
            <div className={`${bar} h-2 w-1/3`} />
            <div className="h-4 w-7 rounded-full bg-wire-strong/70" />
          </div>
          <div className="col-span-3 flex items-center gap-1.5 px-1">
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="h-6 flex-1 rounded-md bg-wire" style={{ opacity: 1 - i * 0.15 }} />
            ))}
          </div>
        </div>
      );
    case "tokens":
      return (
        <div className="flex h-full w-full flex-col justify-center gap-4">
          {[0, 1, 2].map((r) => (
            <div key={r} className="flex gap-2">
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square flex-1 rounded-md bg-wire-strong"
                  style={{ opacity: 0.25 + i * 0.11 - r * 0.05 }}
                />
              ))}
            </div>
          ))}
          <div className="flex items-end gap-3 pt-2">
            {[28, 20, 15, 12].map((s) => (
              <div key={s} className="font-medium leading-none text-wire-strong" style={{ fontSize: s }}>
                Aa
              </div>
            ))}
          </div>
        </div>
      );
    case "flow":
      return (
        <div className="relative flex h-full w-full items-center justify-between">
          <div className="absolute left-[12%] right-[12%] top-1/2 h-px bg-wire-strong" />
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="relative flex aspect-[4/5] w-[26%] flex-col gap-2 rounded-lg border border-wire-strong bg-bg p-3"
              style={{ transform: `translateY(${(i - 1) * 10}%)` }}
            >
              <div className="h-4 w-4 rounded-full bg-wire-strong/70" />
              <div className={`${bar} h-2 w-4/5`} />
              <div className={`${bar} h-2 w-3/5`} />
              <div className={`${block} mt-auto h-6`} />
            </div>
          ))}
        </div>
      );
    case "dashboard":
      return (
        <Browser>
          <div className="flex h-full gap-3">
            <div className="flex w-1/5 flex-col gap-2">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className={`${bar} h-2`} style={{ width: `${90 - i * 12}%` }} />
              ))}
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className={`${block} h-10`} />
                ))}
              </div>
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-2 border-b border-wire py-1">
                  <div className="h-3 w-3 rounded-full bg-wire-strong/70" />
                  <div className={`${bar} h-2 flex-1`} />
                  <div className="h-3 w-10 rounded-full bg-wire" />
                </div>
              ))}
            </div>
          </div>
        </Browser>
      );
    case "brand":
      return (
        <div className="flex h-full w-full items-center justify-center gap-[8%]">
          <svg viewBox="0 0 100 100" className="h-3/4 text-wire-strong" fill="none" stroke="currentColor" strokeWidth="1.5">
            <circle cx="50" cy="50" r="34" />
            <path d="M28 62 50 22l22 40H28Z" />
            <circle cx="50" cy="50" r="10" />
          </svg>
          <div className="flex w-1/3 flex-col gap-2">
            <div className={`${bar} h-3 w-full bg-wire-strong/70`} />
            <div className={`${bar} h-2 w-4/5`} />
            <div className={`${bar} h-2 w-3/5`} />
          </div>
        </div>
      );
    case "photo":
      return (
        <svg viewBox="0 0 100 100" className="h-1/2 text-wire-strong" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="10" y="20" width="80" height="60" rx="8" />
          <circle cx="36" cy="42" r="8" />
          <path d="m14 76 24-22 16 14 12-10 20 18" />
        </svg>
      );
    case "browser":
    default:
      return (
        <Browser>
          <div className="flex h-full flex-col gap-2.5">
            <div className={`${bar} h-3 w-1/2 bg-wire-strong/70`} />
            <div className={`${bar} h-2 w-2/3`} />
            <div className="mt-1 flex gap-2">
              <div className="h-5 w-16 rounded-full bg-wire-strong/70" />
              <div className="h-5 w-16 rounded-full border border-wire-strong" />
            </div>
            <div className="mt-auto grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`${block} aspect-[4/3]`} />
              ))}
            </div>
          </div>
        </Browser>
      );
  }
}

function Browser({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-lg border border-wire-strong bg-bg">
      <div className="flex items-center gap-1.5 border-b border-wire px-3 py-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-2 w-2 rounded-full bg-wire-strong" />
        ))}
        <div className="ml-3 h-2 w-1/3 rounded-full bg-wire" />
      </div>
      <div className="flex-1 p-4">{children}</div>
    </div>
  );
}

/** Square avatar placeholder (PLACEHOLDER: swap for a real photo at /public/sadath.webp). */
export function AvatarPlaceholder({ initials = "SN", size = 56 }: { initials?: string; size?: number }) {
  return (
    <div
      role="img"
      aria-label="Placeholder for Sadath's photo"
      title="Placeholder — add a photo"
      className="relative flex items-center justify-center overflow-hidden rounded-[14px] border border-dashed border-wire-strong bg-surface font-medium text-ink-3"
      style={{ width: size, height: size, fontSize: size * 0.3 }}
    >
      {initials}
    </div>
  );
}
