/** Renders a date range; a "TODO" part shows as a small "TBC" chip instead of raw text. */
export function Dates({ value }: { value: string }) {
  if (!value.includes("TODO")) return <>{value}</>;
  return (
    <>
      <span
        className="mr-1 rounded-full border border-dashed border-wire-strong px-1.5 py-px font-mono text-[10px] uppercase tracking-wider"
        title="To be confirmed"
      >
        TBC
      </span>
      {value.replace(/TODO\s*/, "")}
    </>
  );
}
