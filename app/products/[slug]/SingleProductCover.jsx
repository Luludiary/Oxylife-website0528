import { useId } from "react";

export function SingleProductCover({ cover }) {
  const clipId = useId();
  return (
    <svg
      className="single-product-cover"
      viewBox={`${cover.left} 0 ${cover.width} 1000`}
      role="img"
      aria-label={cover.alt}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x={cover.left} width={cover.width} height="1000" />
        </clipPath>
      </defs>
      <image href={cover.src} width="1000" height="1000" clipPath={`url(#${clipId})`} />
    </svg>
  );
}
