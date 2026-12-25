import { QuoteForm } from "../components/QuoteForm";

export const metadata = {
  title: "Contact",
  description: "Request a model-specific quote for custom stainless steel, plastic, or glass drinkware and lunch boxes.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }) {
  const { model } = await searchParams;
  const selected = typeof model === "string" ? model.slice(0, 140) : "";
  return (
    <main className="contact-page">
      <div className="contact-layout">
        <section>
          <p className="eyebrow">Request a quote</p>
          <h1>Tell Us What You Want to Manufacture</h1>
          <p>
            Share your product category, target quantity, customization
            requirements, and destination market. Our export team will reply
            within 24 hours.
          </p>
          <img src="/images/contact-team-photo.png" alt="OxyDiary export sales team" />
          <h3>Export Sales Team</h3>
            <p style={{ marginTop: 12 }}><a href="https://wa.me/8615102106279">WhatsApp +86 15102106279</a></p>
            <p><a href="mailto:shservice@oxylifediary.com">shservice@oxylifediary.com</a></p>
            <p>Address: 181 Yingbin Ave, Xiangzhu Town, Yongkang, Zhejiang 321313, P.R.China</p>
            <p>Response time: within 24 hours on business days.</p>
        </section>
        <section className="contact-form">
          <h2>Request a quote</h2>
          <QuoteForm model={selected} key={selected} />
        </section>
      </div>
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
