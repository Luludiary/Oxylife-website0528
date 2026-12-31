import { QuoteForm } from "./QuoteForm";
import "./inquiry.css";

export function InquirySection({
  id, eyebrow, title, headingLevel: Heading = "h2", children, formIntro, model, industry,
}) {
  return (
    <section className="od-quote" id={id} aria-labelledby={`${id}-title`}>
      <div className="od-quote-grid">
        <div className="od-quote-copy">
          {eyebrow && <p className="od-quote-kicker">{eyebrow}</p>}
          <Heading id={`${id}-title`} className="od-quote-title">{title}</Heading>
          {children}
        </div>
        <div className="od-quote-fields">
          {formIntro}
          <QuoteForm model={model} industry={industry} key={JSON.stringify([model, industry])} />
        </div>
      </div>
    </section>
  );
}
