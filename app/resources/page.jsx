import ResourceKnowledge from "./ResourceKnowledge";
import "./knowledge-layout.css";
import { resourceList } from "../_data/editorialContent";

export const metadata = {
  title: "Drinkware Knowledge Center",
  description:
    "Original B2B guides organized by drinkware engineering, materials, OEM/ODM, sourcing, quality, customization, packaging, and product use.",
  alternates: { canonical: "/resources" },
};

const resourceModules = [
  {
    id: "engineering-manufacturing-quality",
    label: "Engineering & Quality",
    description: "Design rules, factory processes, insulation science, testing standards, inspection, and connected-product engineering.",
    categories: new Set([
      "Manufacturing",
      "Product Engineering",
      "Quality Assurance",
      "Quality and Compliance",
      "Product Education",
      "Smart Drinkware Engineering",
    ]),
  },
  {
    id: "materials-safety-compliance",
    label: "Materials & Compliance",
    description: "Stainless steel, plastics, silicone, ceramic linings, food-contact evidence, care, and destination-market compliance.",
    categories: new Set([
      "Materials and Safety",
      "Materials and OEM",
      "Materials and Sourcing",
      "Materials and Product Design",
      "Compliance and Evidence",
      "Care and Product Support",
    ]),
  },
  {
    id: "oem-odm-customization-packaging",
    label: "Customization & Development",
    description: "Development routes, tooling, private label, coatings, decoration, branding, intellectual property, and packaging execution.",
    categories: new Set([
      "Product Development",
      "OEM/ODM Engineering",
      "Tooling and Cost",
      "Private Label",
      "IP and Procurement",
      "Customization",
      "Decoration Engineering",
      "Color and Finishing",
      "Tactile Branding",
      "Packaging and Fulfillment",
      "Luxury Packaging",
    ]),
  },
  {
    id: "sourcing-suppliers-commercial",
    label: "Sourcing & Procurement",
    description: "Supplier qualification, country comparison, global sourcing, cost structures, MOQ, and purchase-risk controls.",
    categories: new Set([
      "Supplier Evaluation",
      "Global Sourcing",
      "Global Sourcing Strategy",
      "Supplier Due Diligence",
      "Plastic Bottle Sourcing",
    ]),
  },
  {
    id: "selection-use-cases-gifting",
    label: "Product & Buying Guides",
    description: "Format selection for commuting, coffee, outdoor use, corporate programs, and customer-specific buying scenarios.",
    categories: new Set([
      "Product Selection",
      "Coffee Drinkware",
      "Outdoor Drinkware",
      "Corporate Gifting",
    ]),
  },
];

const groupedResources = resourceModules.map((module) => ({
  ...module,
  items: resourceList.filter((item) => module.categories.has(item.category)),
}));

export default function ResourcesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "OXYDIARY Custom Drinkware Buyer Resources",
    url: "https://oxylifediary.com/resources",
    hasPart: groupedResources.map((module) => ({
      "@type": "ItemList",
      name: module.label,
      itemListElement: module.items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.title,
        url: `https://oxylifediary.com/resources/${item.slug}`,
      })),
    })),
  };


  const topics = groupedResources.map(({ id, label, description, items }) => ({
    id, label, description,
    items: items.map(({ slug, title, category, description }) => ({ slug, title, category, description })),
  }));

  return (
    <main className="knowledge-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <ResourceKnowledge topics={topics} />
    </main>
  );
}
