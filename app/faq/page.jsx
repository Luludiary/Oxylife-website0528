import BuyerFaq from "./BuyerFaq";
import "./buyer-faq-layout.css";
import { faqGroups, faqItems } from "../_data/faqContent.mjs";

export const metadata = {
  title: "Drinkware Manufacturer FAQ",
  description:
    "Answers about OXYDIARY, drinkware materials, OEM and ODM customization, quality control, MOQ, samples, payment, production, shipping, and after-sales support.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };


  const keywords = {
  "company-1": "experience history company years",
  "company-2": "manufacturer supplier factory",
  "company-3": "address location China",
  "company-4": "catalog cups products",
  "company-5": "catalog pdf certificate video",
  "products-1": "201 304 316 steel grades",
  "products-2": "bpa plastic safety",
  "products-3": "thermal vacuum insulation hours hot cold",
  "products-4": "leak proof spill seal",
  "products-5": "clean washing microwave care",
  "customization-1": "private label design OEM ODM",
  "customization-2": "logo printing silk screen UV laser branding",
  "customization-3": "pantone color coating finish",
  "customization-4": "tooling mould mold CAD prototype",
  "customization-5": "packaging retail gift box private label",
  "quality-1": "QC quality control inspection",
  "quality-2": "AQL final pre shipment inspection",
  "quality-3": "SGS FDA LFGB certification reports BPA REACH",
  "quality-4": "laboratory independent testing EU USA compliance",
  "quality-5": "NDA NNN IP copyright artwork",
  "orders-1": "minimum order quantity MOQ low minimum wholesale bulk 100",
  "orders-2": "sample prototype lead time 1 3 days",
  "orders-3": "quote price RFQ budget cost",
  "orders-4": "payment TT LC incoterms EXW FOB CIF",
  "orders-5": "invoice tax duties declared value",
  "delivery-1": "production lead time delivery days 5 10",
  "delivery-2": "freight air sea express railway shipping",
  "delivery-3": "mixed SKU consolidation container",
  "delivery-4": "DDP VAT customs duties shipping cost",
  "delivery-5": "deadline delay shipment delivery schedule",
  "after-sales-1": "warranty claims service",
  "after-sales-2": "defect complaint issue damaged QC",
  "after-sales-3": "damage breakage transport claims refund",
  "after-sales-4": "repeat order reorder consistency",
  "after-sales-5": "exclusive distribution annual volume partnership"
};
  const groups = faqGroups.map(group => ({
    ...group,
    items: group.items.map((item, index) => {
      const id = `${group.id}-${index + 1}`;
      return { ...item, id, keywords: keywords[id] };
    }),
  }));

  return (
    <main className="buyer-faq-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <BuyerFaq groups={groups} />
    </main>
  );
}
