import Link from "next/link";

export default function NotFound() {
  return (
    <section className="col pt-24">
      <h1 className="text-[15px] font-medium">This page doesn’t exist.</h1>
      <p className="mt-1 text-ink-2">
        Maybe it moved. <Link className="link text-ink" href="/">Head home</Link> or see <Link className="link text-ink" href="/work/">all work</Link>.
      </p>
    </section>
  );
}
