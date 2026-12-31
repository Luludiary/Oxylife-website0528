import { generatedCoffeeProducts } from "./[slug]/generatedCoffeeProducts";
import { glassProducts } from "./[slug]/glassProducts";
import { kidsProducts } from "./[slug]/kidsProducts";
import { sportsProducts } from "./[slug]/sportsProducts";

const catalog = { ...glassProducts, ...kidsProducts, ...generatedCoffeeProducts, ...sportsProducts };
const productsBySku = new Map(
  Object.entries(catalog).map(([slug, product]) => [product.sku, { slug, product }]),
);

function selectProducts(skus) {
  return skus.map((sku) => {
    const { slug, product } = productsBySku.get(sku);
    return {
      sku,
      href: "/products/" + slug,
      title: product.title,
      image: product.image,
      alt: product.imageMetadata?.[product.image]?.alt || product.title,
      capacity: product.capacities,
    };
  });
}

export const newArrivals = {
  title: "New arrivals",
  description: "Fresh shapes and finishes for your next collection.",
  products: selectProducts(["GC261201", "KB261208", "KB261207", "KB261206"]),
};

export const bestSellers = {
  title: "Best sellers",
  description: "Versatile drinkware formats for retail and recurring orders.",
  products: selectProducts(["CF261001", "CF261007", "CF261014", "SP261203", "GC261201"]),
};
