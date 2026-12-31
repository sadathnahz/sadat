import Link from "next/link";

/** A phrase with a hand-drawn ring around it, drawn in after the intro settles. */
export function Circled({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group relative ml-1.5 mr-1 inline-block whitespace-nowrap text-ink">
      {children}
      <svg
        aria-hidden
        viewBox="0 0 300 60"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -inset-x-2.5 -inset-y-1.5 h-[calc(100%+12px)] w-[calc(100%+20px)] overflow-visible text-accent"
      >
        <path
          d="M18 44C6 33 22 10 92 6c74-4 190 0 200 20 9 19-60 30-150 30C64 56 10 50 8 32 6 20 40 10 70 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          pathLength={1}
          className="draw is-drawn"
          style={{ ["--len" as string]: 1, ["--dur" as string]: "900ms", ["--delay" as string]: "1100ms" }}
        />
      </svg>
    </Link>
  );
}
