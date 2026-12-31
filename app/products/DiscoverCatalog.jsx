import { glassProducts } from "./[slug]/glassProducts";
import { sportsProducts } from "./[slug]/sportsProducts";
import { waterProducts } from "./[slug]/waterProducts";
import { generatedCoffeeProducts } from "./[slug]/generatedCoffeeProducts";
import { bulkProductDetails } from "./[slug]/bulkProducts";
import {
  redirectedProductSlugs,
  verifiedProductDetails,
} from "./[slug]/verifiedProducts";
import { ProductCatalogList } from "./ProductCatalogList";

const featuredProducts = [
  {
    category: "Tumblers",
    title: "Leak Proof Tumbler with Straw",
    specs: "380ml / 500ml - Custom Logo",
    image: "/images/products/alibaba/leak-proof-tumbler-1.actual-png.png",
    href: "/products/custom-leak-proof-stainless-steel-tumbler-with-straw",
  },
  {
    category: "Coffee Cups",
    title: "20oz Coffee Tumbler",
    specs: "20oz / 600ml - Custom Logo",
    image: "/images/products/alibaba/coffee-tumbler-20oz-1.actual-png.png",
    href: "/products/custom-20oz-stainless-steel-coffee-tumbler",
  },
  {
    category: "Kids Bottles",
    title: "500ml Kids Water Bottle",
    specs: "500ml - BPA-Free Flip Straw",
    image: "/images/products/alibaba/kids-bottle-500ml-1.actual-png.png",
    href: "/products/custom-500ml-bpa-free-kids-stainless-steel-water-bottle",
  },
];

const manualProducts = featuredProducts.map((product, index) => ({
  slug: product.href.replace("/products/", ""),
  title: product.title,
  image: product.image,
  capacities: product.specs,
  primaryKeyword: product.title,
  popularityRank: index,
  latestRank: index,
  indexable: true,
}));

const bulkProducts = Object.entries(bulkProductDetails)
  .filter(([slug, product]) =>
    !redirectedProductSlugs.includes(slug) &&
    product.categorySlug !== "glass-drinkware" &&
    product.categorySlug !== "sports-bottles" &&
    product.categorySlug !== "water-bottles" &&
    product.category !== "Water Bottle Series",
  )
  .map(([slug, product], index) => ({
    slug,
    title: product.title,
    image: product.image,
    capacities: product.capacities,
    primaryKeyword: product.primaryKeyword,
    popularityRank: manualProducts.length + index,
    latestRank: manualProducts.length + index,
    indexable: false,
  }));

const verifiedProducts = Object.entries({ ...verifiedProductDetails, ...sportsProducts, ...waterProducts, ...glassProducts })
  .filter(([, product]) => product.collectionVisible !== false)
  .map(
  ([slug, product], index) => ({
    slug,
    title: product.title,
    image: product.image,
    capacities: product.capacities,
    primaryKeyword: product.primaryKeyword,
    popularityRank: manualProducts.length + index,
    latestRank: manualProducts.length + index,
    indexable: true,
  }),
);

const originalCatalogProducts = [
  ...manualProducts,
  ...verifiedProducts,
  ...bulkProducts.map((product, index) => ({
    ...product,
    popularityRank: manualProducts.length + verifiedProducts.length + index,
  })),
];

const existingSlugs = new Set(originalCatalogProducts.map(({ slug }) => slug));
const generatedTumblers = Object.entries(generatedCoffeeProducts)
  .filter(([slug, product]) => product.categorySlug === "tumblers" && product.collectionVisible !== false && !existingSlugs.has(slug))
  .map(([slug, product], index) => ({
    slug,
    ...product,
    popularityRank: originalCatalogProducts.length + index,
    latestRank: originalCatalogProducts.length + index,
  }));
const catalogProducts = [
  ...originalCatalogProducts.map(product => generatedCoffeeProducts[product.slug] ? {...product, ...generatedCoffeeProducts[product.slug]} : product),
  ...generatedTumblers,
];
export function DiscoverCatalog() {
  return (
    <section className="products-catalog-section" id="product-list">
      <div className="container">
        <h2>Browse the Product Catalog</h2>
        <ProductCatalogList products={catalogProducts} />
      </div>
    </section>
  );
}
