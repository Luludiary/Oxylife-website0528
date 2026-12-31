import { ProductCollectionPage } from "../ProductCollectionPage";
import { newArrivals } from "../product-collections";

export const metadata = {
  title: "New Arrivals | Custom Drinkware",
  description: "Explore OxyDiary's latest glass cups and kids' drinkware. Compare sizes and find your next wholesale or private-label drinkware model.",
  alternates: { canonical: "/products/new-arrivals" },
};

export default function Page() {
  return <ProductCollectionPage collection={newArrivals} />;
}
