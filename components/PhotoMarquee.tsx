import { about } from "@/content/site";
import images from "@/content/work-images.json";

type Info = { w: number; h: number; widths: number[] };
const manifest = images as Record<string, Info>;

function Photo({ image, alt, eager }: { image: string; alt: string; eager: boolean }) {
  const info = manifest[image];
  const set = (ext: string) => info.widths.map((w) => `/work/${image}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes="(min-width: 640px) 280px, 220px" />
      <source type="image/webp" srcSet={set("webp")} sizes="(min-width: 640px) 280px, 220px" />
      { }
      <img
        src={`/work/${image}-${info.widths[0]}.webp`}
        alt={alt}
        width={info.w}
        height={info.h}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover"
      />
    </picture>
  );
}

/**
 * Photos drifting right to left in a seamless loop: the list is rendered twice and the track
 * slides by exactly one copy. Hover or keyboard focus pauses it; with reduced motion it stops
 * and becomes a plain scrollable row.
 */
export function PhotoMarquee() {
  const copy = (hidden: boolean) => (
    <ul className="marquee-copy flex shrink-0 gap-4 pr-4" aria-hidden={hidden || undefined}>
      {about.photos.map((ph, i) => (
        <li
          key={ph.image}
          data-sound
          className="w-[220px] shrink-0 overflow-hidden rounded-[var(--radius)] bg-surface shadow-[0_12px_30px_-18px_rgb(0_0_0/0.45)] sm:w-[280px]"
          style={{ aspectRatio: "4 / 3", transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)` }}
        >
          <Photo image={ph.image} alt={hidden ? "" : ph.alt} eager={!hidden && i < 4} />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee py-6" tabIndex={0} aria-label="Photos (placeholder stock photos)" role="region">
      <div className="marquee-track flex w-max">
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}
