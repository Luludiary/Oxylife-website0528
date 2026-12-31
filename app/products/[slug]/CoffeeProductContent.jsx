import { WhyChooseDiary } from "./WhyChooseDiary";
import { CoffeeEditorial } from "./CoffeeEditorial";
import Image from "next/image";

const benefits = [
  ["17 years' Stable Supply", "M3 21V9l6 3V5l6 4V3h6v18H3ZM7 16h1m4 0h1m4 0h1"],
  ["Food-grade Stainless Steel", "M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-4 9 3 3 5-6"],
  ["Custom Branding (OEM/ODM)", "m3 12 9-9h8v8l-9 10-8-9ZM16 7h.01"],
  ["Free design and mockup", "m4 16 12-12 4 4L8 20H4v-4Zm10-10 4 4M3 3h6M3 3v6"],
  ["Long lasting insulation", "M5 10h12v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-8Zm12 1h2a3 3 0 0 1 0 6h-2M8 7c-3-3 3-3 0-6m5 6c-3-3 3-3 0-6"],
];
const audiences = [
  ["Cafés & Coffee Brands", "Build a reusable cup collection with your own brand identity."],
  ["Retailers & Distributors", "Develop drinkware collections for retail and wholesale programs."],
  ["Corporate Gift Buyers", "Create branded gifts for employees, clients and promotional events."],
  ["Private-label Brands", "Explore OEM/ODM options for your logo, colors, packaging and accessories."],
];
export function CoffeeProductContent({item, images}) {
  const stories = item.stories || [
    {title: "Best Use Cases", text: "Retail drinkware collections, corporate gifts, promotional projects and everyday hydration.", image: images[4] || images[1] || images[0]},
    {title: "What Buyers Should Know", text: "Confirm lid compatibility, capacity, logo placement, packaging and project quantity before ordering.", image: images[5] || images[2] || images[0]},
    {title: "Custom Logo & Design Examples", text: "Explore available decoration positions, custom colors and logo treatments. Request a free design and mockup for your brand.", image: images[3] || images[0]},
  ];
  const options = item.editorialCustomization?.options || [
    ["Custom Colors", "/images/coffee-programs/custom-colors-v2.png"],
    ["Custom Packaging", "/images/coffee-programs/custom-packaging-v2.png"],
    ["Logo Methods", "/images/coffee-programs/logo-methods-v2.png"],
  ];
  return <div className="coffee-content">
    <CoffeeEditorial item={item} images={images} />
    <section className="coffee-custom-details"><h2 className="coffee-rule-title">Customization Options</h2><p className="coffee-custom-intro">{item.editorialCustomization?.intro || "From custom body and lid mold development to 10 surface finish options, logo and artwork design, personalized packaging, and accessories, we offer complete OEM & ODM solutions tailored to your brand."}</p>
      <div className="coffee-options">{options.map(([title, image]) => <figure key={title}><Image src={image} alt={title} width={420} height={420} sizes="(max-width: 700px) 90vw, 28vw" quality={86}/><figcaption>{title}</figcaption></figure>)}</div>
    </section>
    <WhyChooseDiary />
  </div>;
}
