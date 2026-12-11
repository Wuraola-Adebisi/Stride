import { media, photoUrl, type MediaKey } from "@/lib/media";

type PhotoProps = {
  name: MediaKey;
  className?: string;
  sizes?: string;
  priority?: boolean;
  decorative?: boolean;
};

const widths = [480, 800, 1200, 1600];

export function Photo({ name, className = "", sizes = "100vw", priority = false, decorative = false }: PhotoProps) {
  const item = media[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl(item.id, 1200)}
      srcSet={widths.map((w) => `${photoUrl(item.id, w)} ${w}w`).join(", ")}
      sizes={sizes}
      alt={decorative ? "" : item.alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      style={{ objectPosition: item.focus }}
      className={`photo ${className}`}
    />
  );
}
