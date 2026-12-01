/** A website screenshot in a simple frame. It always shows the whole image, at its own shape. */
export default function Screenshot({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <img src={src} alt={alt} loading="lazy" className={`block h-auto w-full rounded-2xl border border-line/80 bg-paper ${className}`} />
  );
}
