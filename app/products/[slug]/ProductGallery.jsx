"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { SingleProductCover } from "./SingleProductCover";

export function ProductGallery({ title, images, cover, overlayControls = false, imageMetadata = {} }) {
  const galleryImages = cover ? [cover.src, ...(images ?? [])] : (images ?? []);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeImage = galleryImages[activeIndex];
  const activeCover = activeIndex === 0 ? cover : undefined;
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [thumbStart, setThumbStart] = useState(0);
  const visibleThumbs = galleryImages.slice(thumbStart, thumbStart + 4);
  const canMoveThumbs = galleryImages.length > 4;

  useEffect(() => {
    setThumbStart(start => activeIndex < start ? activeIndex : Math.max(start, activeIndex - 3));
  }, [activeIndex]);

  const moveThumbs = (direction) => {
    setThumbStart((current) => {
      const next = current + direction;
      return Math.max(0, Math.min(next, galleryImages.length - 4));
    });
  };

  useEffect(() => {
    const syncVisibility = () => setPageHidden(document.hidden);
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !overlayControls || hovered || focused || pageHidden || galleryImages.length < 2) return;
    const timer = setInterval(() => {
      setActiveIndex(current => (current + 1) % galleryImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [overlayControls, hovered, focused, pageHidden, galleryImages.length]);

  if (!galleryImages.length) {
    return null;
  }

  return (
    <div className="product-gallery"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="product-main-image">
        {overlayControls && galleryImages.length > 1 && [-1, 1].map(direction => <button
          key={direction} type="button" className={"gallery-bubble " + (direction < 0 ? "previous" : "next")}
          aria-label={direction < 0 ? "Previous product image" : "Next product image"}
          onClick={() => setActiveIndex(current => (current + direction + galleryImages.length) % galleryImages.length)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={direction < 0 ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"}/></svg>
        </button>)}
        {overlayControls && <span className="gallery-announcement" aria-live={hovered || focused ? "polite" : "off"}>Image {activeIndex + 1} of {galleryImages.length}</span>}
        {activeCover ? (
          <SingleProductCover cover={activeCover} />
        ) : (
        <Image
          src={activeImage}
          className={[activeImage.endsWith("-cutout.png") ? "is-cutout" : "", activeIndex === 0 ? "is-hero-cover" : ""].join(" ")}
          alt={imageMetadata[activeImage]?.alt || `${title} main product image`}
          width={920}
          height={920}
          sizes="(max-width: 640px) calc(100vw - 56px), (max-width: 980px) calc(100vw - 80px), 46vw"
          quality={90}
          priority
        />
        )}
      </div>
      {(activeCover?.alt || imageMetadata[activeImage]?.caption) && <p className="product-image-caption visually-hidden">{activeCover?.alt || imageMetadata[activeImage].caption}</p>}
      {galleryImages.length > 1 && <div className="product-thumbs-wrap">
        {canMoveThumbs && (
          <button
            className="product-thumb-arrow"
            type="button"
            onClick={() => moveThumbs(-1)}
            disabled={thumbStart === 0}
            aria-label="Show previous product images"
          >
            {"<"}
          </button>
        )}
        <div className="product-thumbs" aria-label={`${title} image gallery`}>
          {visibleThumbs.map((image, index) => (
          <button
            className={`product-thumb ${activeIndex === thumbStart + index ? "is-active" : ""}`}
            key={thumbStart + index}
            type="button"
            onClick={() => setActiveIndex(thumbStart + index)}
            aria-label={`Show ${title} image ${thumbStart + index + 1}`}
            aria-pressed={activeIndex === thumbStart + index}
          >
            <Image
              src={image}
              alt={`${title} thumbnail ${thumbStart + index + 1}`}
              width={180}
              height={180}
              sizes="(max-width: 640px) 22vw, 90px"
              quality={84}
            />
          </button>
          ))}
        </div>
        {canMoveThumbs && (
          <button
            className="product-thumb-arrow"
            type="button"
            onClick={() => moveThumbs(1)}
            disabled={thumbStart >= galleryImages.length - 4}
            aria-label="Show next product images"
          >
            {">"}
          </button>
        )}
      </div>}
    </div>
  );
}
