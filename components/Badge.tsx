/** Small muted status badge, e.g. "Discontinued" on retired products. */
export function StatusBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="ml-2 inline-flex translate-y-[-1px] items-center rounded-full border border-line px-1.5 py-px align-middle text-[10.5px] font-normal leading-4 text-ink-3">
      {children}
    </span>
  );
}
