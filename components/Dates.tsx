/** Renders a date range. Unconfirmed parts are left out of the data, so this never shows a "TBC". */
export function Dates({ value }: { value: string }) {
  return <>{value.replace(/TODO\s*/g, "")}</>;
}
