"use client";

import Link from "next/link";
import { useState } from "react";

const options = [
  ["Colors & finishes", "Match a Pantone reference across the body, handle and straw, or pair contrasting colors for a seasonal collection.", "cup-colors", "Seven color options for the TB261206 handled tumbler"],
  ["Lids & handles", "Compare straw lids, direct-sip openings and carry handles. Choose existing components or develop a custom mold.", "tumbler-lid", "The coral cover lifted to show the direct-sip opening on TB261203"],
  ["Logo decoration", "Choose subtle laser engraving, a solid screen print or full-color UV artwork to suit the design and finish.", "decoration", "An OxyDiary logo engraved on a light travel cup"],
  ["Packaging", "Coordinate printed boxes, inserts and accessories with the product, then specify the carton for delivery.", "packaging", "A navy bottle beside matching private-label packaging"],
];

export default function HomeCustomization() {
  const [selected, select] = useState(0);
  const [, , image, alt] = options[selected];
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
        <img key={image} src={"/images/home/" + image + ".webp"} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}