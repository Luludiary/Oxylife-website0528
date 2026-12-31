import { ProductCollectionPage } from "../ProductCollectionPage";
import { bestSellers } from "../product-collections";

export const metadata = {
  title: "Best Sellers | Custom Drinkware",
  description: "Browse OxyDiary's best-seller selection of coffee cups, sports bottles and glass drinkware for retail and wholesale orders.",
  alternates: { canonical: "/products/best-sellers" },
};

export default function Page() {
  return <ProductCollectionPage collection={bestSellers} />;
}
