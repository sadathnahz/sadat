/** Shown if the embed can't load (blocked script, offline, Cal.com down). */
export function CalFallback({ href }: { href: string }) {
  return (
    <div className="grid h-full place-items-center p-6 text-center">
      <div>
        <p className="text-[15px] text-ink">The booking calendar didn’t load.</p>
        <p className="mt-1 text-[13px] text-ink-3">You can book on Cal.com instead.</p>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="mt-5 inline-flex h-9 items-center rounded-full bg-ink px-4 text-[13px] font-medium text-bg transition-opacity hover:opacity-85"
        >
          Open Cal.com in a new tab ↗
        </a>
      </div>
    </div>
  );
}
