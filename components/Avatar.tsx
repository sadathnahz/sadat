/** Sadath's headshot (self-hosted, 112/200px sources so it stays crisp on 2× screens without upscaling). */
export function Avatar({ size = 56, className = "", rounded = "rounded-[14px]" }: { size?: number; className?: string; rounded?: string }) {
  const src = size * 2 > 112 ? 200 : 112;
  return (
    <picture>
      <source type="image/avif" srcSet={`/people/sadath-${src}.avif`} />
      <source type="image/webp" srcSet={`/people/sadath-${src}.webp`} />
      { }
      <img
        src={`/people/sadath-${src}.jpg`}
        alt="Sadath"
        width={size}
        height={size}
        decoding="async"
        className={`${rounded} border border-line object-cover ${className}`}
        style={{ width: size, height: size }}
      />
    </picture>
  );
}
