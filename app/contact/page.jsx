import { InquirySection } from "../components/InquirySection";
import { industryLinks } from "../solutions/industry-links";

export const metadata = {
  title: "Contact",
  description: "Request a model-specific quote for custom stainless steel, plastic, or glass drinkware and lunch boxes.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }) {
  const { model, industry } = await searchParams;
  const selectedIndustry = industryLinks.find(({ key }) => key === industry)?.label ?? "";
  const selected = typeof model === "string" ? model.slice(0, 140) : "";
  return (
    <main className="contact-page">
      <InquirySection id="contact-quote" eyebrow="Request a quote" title="Tell Us What You Want to Manufacture" headingLevel="h1"
        model={selected} industry={selectedIndustry}>
        <p>Share your product category, target quantity, customization requirements, and destination market. Our export team will reply within 24 hours.</p>
        <div className="od-quote-links">
          <a className="od-quote-link" href="https://wa.me/8615102106279">WhatsApp</a>
          <a className="od-quote-link" href="mailto:shservice@oxylifediary.com">Email our team</a>
        </div>
      </InquirySection>
      <section className="inquiry-contact-details" aria-labelledby="export-sales-title">
        <img src="/images/contact-team-photo.png" alt="OxyDiary export sales team" loading="lazy" />
        <div>
          <h2 id="export-sales-title">Export Sales Team</h2>
          <p><a href="https://wa.me/8615102106279">WhatsApp +86 15102106279</a></p>
          <p><a href="mailto:shservice@oxylifediary.com">shservice@oxylifediary.com</a></p>
          <p>Address: 181 Yingbin Ave, Xiangzhu Town, Yongkang, Zhejiang 321313, P.R.China</p>
          <p>Response time: within 24 hours on business days.</p>
        </div>
      </section>
      <details className="office-map">
        <summary>View location on Google Maps</summary>
        <div className="contact-map">
              <iframe
                title="OXYDIARY location on Google Maps"
                src="https://www.google.com/maps?q=181%20Yingbin%20Ave%2C%20Xiangzhu%20Town%2C%20Yongkang%2C%20Zhejiang%20321313%2C%20P.R.China&z=14&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
      </details>
    </main>
  );
}
