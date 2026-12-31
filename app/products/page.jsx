import Link from "next/link";
import { DesignSeries } from "./DesignSeries";
import "./reference-layout.css";

export const metadata = {
  title: "Custom Drinkware & Lunch Boxes",
  description:
    "Custom stainless steel, plastic, and glass drinkware plus lunch boxes for B2B buyers. Compare verified models, materials, capacities, customization, and compliance scope.",
  alternates: { canonical: "/products" },
};

export default function Page() {
  return (
    <main className="design-products" id="top">
      <DesignSeries />
      <section className="design-products-cta" id="quote">
        <div className="design-products-wrap">
          <div>
            <div className="design-products-tag">
              Product sourcing
            </div>
            <h2>Find your next collection.</h2>
            <p>Tell us about your target market, customers and product requirements. Let's explore the right drinkware options for your business.</p>
          </div>
          <div className="design-products-actions">
            <Link className="design-products-btn" href="/contact">Request Product Recommendations</Link>
            <Link className="design-products-btn design-products-alt" href="/contact">Request a Catalog</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
