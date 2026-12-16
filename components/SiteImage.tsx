import type { ImgHTMLAttributes } from "react";

type SiteImageProps = ImgHTMLAttributes<HTMLImageElement> & { src: string };

export default function SiteImage({ src, decoding, loading, ...props }: SiteImageProps) {
  const normalizedSrc = src.replace(/\/images\/new\//i, "/images/New/");
  const optimizedSrc = normalizedSrc.replace(/\.(?:png|jpe?g)(?=([?#]|$))/i, ".webp");

  return <img {...props} src={optimizedSrc} decoding={decoding ?? "async"} loading={loading ?? "lazy"} />;
}
