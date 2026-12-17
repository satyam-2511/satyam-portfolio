import Image from "next/image";
import { ImageAsset } from "@/types/portfolio";

interface PortfolioImageProps {
  image: ImageAsset;
  sizes?: string;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
}

export function PortfolioImage({
  image,
  sizes = "(max-width: 743px) 92vw, 45vw",
  className = "object-cover",
  priority = false,
  fill = true,
  width,
  height,
}: PortfolioImageProps) {
  const hasBlur = Boolean(image.blurDataUrl);

  if (!fill) {
    return (
      <Image
        src={image.url}
        alt={image.alt}
        width={width || image.width || 1200}
        height={height || image.height || 900}
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "eager"}
        placeholder={hasBlur ? "blur" : "empty"}
        blurDataURL={image.blurDataUrl}
        className={className}
      />
    );
  }

  return (
    <Image
      src={image.url}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      loading={priority ? undefined : "eager"}
      placeholder={hasBlur ? "blur" : "empty"}
      blurDataURL={image.blurDataUrl}
      className={className}
    />
  );
}
