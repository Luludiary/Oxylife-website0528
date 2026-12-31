"use client";

import Link from "next/link";
import { useState } from "react";

const options = [
  ["Colors & finishes", "Match a Pantone reference across the body, handle and straw, or pair contrasting colors for a seasonal collection.", "/images/home/surface-finishes-overview.png", "Ten surface finish examples: Powder Coating, Electroplating, Hydro Dipping, Soft-Touch Coating, Gradient Finish, Glitter Powder, Rubber Coating, Rhinestone, Spray Painting and Water Transfer"],
  ["Lids & handles", "Compare straw lids, direct-sip openings and carry handles. Choose existing components or develop a custom mold.", "/images/home/custom-lids-and-handles.png", "Twelve drinkware lids and handles with carry loops, sliders and animal-shaped caps"],
  ["Logo decoration", "Choose subtle laser engraving, a solid screen print or full-color UV artwork to suit the design and finish.", "/images/coffee-programs/logo-methods-v2.png", "OxyDiary logo methods: laser engraving, silk screen print, UV and 3D print, and heat transfer"],
  ["Packaging", "Coordinate printed boxes, inserts and accessories with the product, then specify the carton for delivery.", "/images/coffee-programs/custom-packaging-v2.png", "Nine custom packaging examples, including kraft boxes, display boxes, cartons and gift boxes"],
];

export default function HomeCustomization() {
  const [selected, select] = useState(0);
  const [, , imagePath, alt] = options[selected];
  const showFinishes = selected === 0;
  return (
    <div className="od-custom-grid">
      <div className="od-copy">
        <div className="od-kicker">OEM &amp; ODM customization</div>
        <h2>Make it yours.</h2>
        <p className="od-intro">Set the details that make a collection feel unmistakably yours.</p>
        <div className="od-options" role="group" aria-label="Customization options">
          {options.map(([title, text], index) => (
            <div key={title}>
              <button type="button" onClick={() => select(index)} aria-pressed={selected === index} aria-controls="od-example">
                {title}<span aria-hidden="true" />
              </button>
              {selected === index && <p>{text}</p>}
            </div>
          ))}
        </div>
        <Link href="/oem-odm" className="od-link">All customization options</Link>
      </div>
      <div className="od-cover" id="od-example" aria-live="polite">
        {selected >= 2 && (
          <svg width="0" height="0" aria-hidden="true" className="od-artwork-filter">
            <filter id="od-custom-artwork-background" colorInterpolationFilters="sRGB">
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0" />
              <feComponentTransfer><feFuncA type="linear" slope="-35" intercept="34.1" /></feComponentTransfer>
              <feMorphology operator="dilate" radius="4" />
              <feMorphology operator="erode" radius="4" result="matte" />
              <feComposite in="SourceGraphic" in2="matte" operator="in" />
            </filter>
          </svg>
        )}
        {showFinishes ? (
          <a href={imagePath} target="_blank" rel="noopener" aria-label="Open the full-size surface finishes PNG" title="View full size">
            <img src={imagePath} alt={alt} width={1200} height={1022} loading="lazy" />
          </a>
        ) : (
          <img
            key={imagePath}
            className={selected >= 2 ? "od-artwork-cutout" : undefined}
            src={imagePath}
            alt={alt}
            width={selected === 1 ? 1448 : 1254}
            height={selected === 1 ? 1086 : 1254}
            loading="lazy"
          />
        )}
      </div>
    </div>
  );
}