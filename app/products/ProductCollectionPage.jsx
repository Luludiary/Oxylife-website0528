import Image from "next/image";
import Link from "next/link";

export function CollectionProductCard({ product, heading: Heading = "h3" }) {
  return (
    <Link className="od-new-card" href={product.href}>
      <div className="od-new-photo">
        <Image
          src={product.image}
          alt={product.alt}
          width={640}
          height={640}
          sizes="(max-width: 899px) 45vw, (max-width: 1440px) 22vw, 302px"
        />
      </div>
      <Heading className="od-collection-card-title">{product.title}</Heading>
      <p>{product.capacity}</p>
    </Link>
  );
}

export function ProductCollectionPage({ collection }) {
  return (
    <main className="od-main">
      <section className="od-home-new od-home-shelf od-product-collection" aria-labelledby="collection-title">
        <div className="od-home-new-wrap">
          <div className="od-new-heading">
            <div>
              <h1 id="collection-title">{collection.title}</h1>
              <p>{collection.description}</p>
            </div>
            <Link className="od-new-cta" href="/contact">Request a quote</Link>
          </div>
          <div className="od-new-grid">
            {collection.products.map((product) => (
              <CollectionProductCard key={product.sku} product={product} heading="h2" />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
