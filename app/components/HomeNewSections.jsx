import Image from "next/image";
import Link from "next/link";
import HomeMarket from "./HomeMarket";

import { designStudies } from "../products/design-studies";
import { CollectionProductCard } from "../products/ProductCollectionPage";

const [featuredDesign, ...designs] = designStudies.slice(0, 3).map((study) => ({
  title: study.name,
  direction: study.direction,
  tagline: study.tagline,
  text: study.description,
  image: "/images/products/design-series/" + study.image,
  alt: study.alt,
  href: "/products#" + study.id,
}));

function SectionHeading({ id, title, description, href, action }) {
  return (
    <div className="od-new-heading">
      <div><h2 id={id}>{title}</h2><p>{description}</p></div>
      <Link className="od-new-cta" href={href}>{action}</Link>
    </div>
  );
}

function DesignCard({ item }) {
  return (
    <Link className="od-new-card" href={item.href}>
      <div className="od-new-photo">
        <Image src={item.image} alt={item.alt} width={1600} height={900} sizes="(max-width: 899px) 90vw, 45vw" />
      </div>
      <h3>{item.title}</h3>
      <p className="od-design-tagline">{item.tagline}</p>
      <p>{item.text}</p>
    </Link>
  );
}

function ProductShelf({ id, title, description, href, action, products }) {
  return (
    <section className={"od-home-new od-home-shelf od-home-shelf-" + id} aria-labelledby={id}>
      <div className="od-home-new-wrap">
        <SectionHeading id={id} title={title} description={description} href={href} action={action} />
        <div className={"od-new-grid od-shelf-grid" + (products.length > 4 ? " od-shelf-scrolls" : "")}
          tabIndex={products.length > 4 ? 0 : undefined}
          role={products.length > 4 ? "region" : undefined}
          aria-label={products.length > 4 ? title + " product list" : undefined}>
          {products.map((product) => <CollectionProductCard key={product.sku} product={product} />)}
        </div>
      </div>
    </section>
  );
}

export default function HomeNewSections({ arrivals, bestSellers }) {
  return (
    <>
      <ProductShelf id="new-arrivals" title="New arrivals."
        description="Fresh shapes and finishes for your next collection."
        href="/products/new-arrivals" action="View all new arrivals" products={arrivals} />
      <ProductShelf id="best-sellers" title="Best sellers."
        description="Versatile drinkware formats for retail and recurring orders."
        href="/products/best-sellers" action="View all best sellers" products={bestSellers} />

      <section className="od-home-new od-home-designs" aria-labelledby="new-design-series">
        <div className="od-home-new-wrap">
          <SectionHeading id="new-design-series" title="New design series."
            description="Distinctive design directions for collections with their own identity."
            href="/products#design" action="Explore all designs" />
          <div className="od-design-feature">
            <div className="od-new-photo">
              <Image src={featuredDesign.image} alt={featuredDesign.alt} width={1600} height={900}
                sizes="(max-width: 899px) 90vw, (max-width: 1440px) 57vw, 805px" />
            </div>
            <div className="od-design-copy">
              <div>
                <span className="od-kicker">{featuredDesign.direction}</span>
                <h3>{featuredDesign.title}</h3>
                <p className="od-design-tagline">{featuredDesign.tagline}</p>
                <p>{featuredDesign.text}</p>
              </div>
              <Link className="od-link" href={featuredDesign.href}>Explore the collection</Link>
            </div>
          </div>
          <div className="od-design-grid">
            {designs.map(item => <DesignCard key={item.title} item={item} />)}
          </div>
        </div>
      </section>

      <HomeMarket />
    </>
  );
}
