import { stories } from "../project-stories/stories";
import Link from "next/link";
import { QuoteForm } from "../components/QuoteForm";
import "./reference-layout.css";

export const metadata = {
  title: "OEM/ODM Customization",
  description: "OEM and ODM drinkware development with material selection, quality verification, confidential project controls, tooling, packaging, and private-label support.",
  alternates: { canonical: "/oem-odm" },
};

export default function Page() {
  return (
    <main className="design-oem-odm" id="top">
      <section className="design-oem-odm-hero">
        <div className="design-oem-odm-hero-copy">
          <div className="design-oem-odm-crumb">
            Home / OEM &amp; ODM
          </div>
          <div className="design-oem-odm-tag">
            CUSTOM DRINKWARE DEVELOPMENT
          </div>
          <h1>Custom Drinkware, Built Around Your Brand.</h1><p>OEM, ODM and private-label services for stainless steel bottles, tumblers and coffee cups. From existing-model branding to new product development, we help you define, sample and manufacture a collection for your market.</p>
          <div className="design-oem-odm-actions">
            <a className="design-oem-odm-btn" href="#quote">Start Your Project </a><a className="design-oem-odm-btn design-oem-odm-secondary" href="#customize">Explore Customization </a>
          </div>
        </div>
        <div className="design-oem-odm-photo design-oem-odm-loaded">
          <img src="/images/heroes/oem-odm-concept-to-production-v1.png" alt="Drinkware prototypes and finished products in a development environment" fetchPriority="high" />
        </div>
      </section>
      <div className="design-oem-odm-anchors">
        <div className="design-oem-odm-wrap">
          <a href="#paths">01 / Cooperation Models</a><a href="#customize">02 / Customization</a><a href="#process">03 / Development Process</a><a href="#engineering">04 / Engineering</a><a href="#ip">05 / IP Protection</a><a href="#faq">06 / FAQ</a>
        </div>
      </div>
      <section className="design-oem-odm-section" id="paths">
        <div className="design-oem-odm-wrap">
          <div className="design-oem-odm-head">
            <div>
              <div className="design-oem-odm-tag">
                CHOOSE YOUR PATH
              </div>
              <h2>Three ways to build your collection.</h2>
            </div>
            <p>Choose the development scope that fits your launch plan, budget and product differentiation goals.</p>
          </div>
          <div className="design-oem-odm-three">
            <article className="design-oem-odm-route design-oem-odm-feature">
              <span className="design-oem-odm-num">01 / COOPERATION MODEL</span><h3>Private Label</h3><p>Start with an existing model. Customize color, logo, compatible components and retail packaging.</p>
              <div className="design-oem-odm-meta">
                Best for: quicker launches and repeat orders
              </div>
            </article>
            <article className="design-oem-odm-route">
              <span className="design-oem-odm-num">02 / COOPERATION MODEL</span><h3>OEM Manufacturing</h3><p>Provide your approved drawings, specifications or reference design. We review manufacturability and produce to agreed requirements.</p>
              <div className="design-oem-odm-meta">
                Best for: buyers with defined specifications
              </div>
            </article>
            <article className="design-oem-odm-route">
              <span className="design-oem-odm-num">03 / COOPERATION MODEL</span><h3>ODM Development</h3><p>Start with a concept or product brief. Develop the structure, appearance, components and tooling as needed.</p>
              <div className="design-oem-odm-meta">
                Best for: differentiated product collections
              </div>
            </article>
          </div>
          <div className="design-oem-odm-matrix-wrap">
            <table className="design-oem-odm-matrix">
              <thead><tr><th>Decision factor</th><th>Existing model / private label</th><th>Custom specification or new development</th></tr></thead><tbody><tr><th>Starting point</th><td>Catalog model and branding brief</td><td>Drawings, sample, or concept brief</td></tr><tr><th>Tooling</th><td>Usually no new body mold; options vary</td><td>Quoted after design and DFM review</td></tr><tr><th>MOQ &amp; lead time</th><td>Confirmed by model, decoration and quantity</td><td>Confirmed after engineering and tooling review</td></tr><tr><th>Design rights</th><td>Existing geometry; brand artwork rights as agreed</td><td>Ownership, permitted use and exclusivity by written agreement</td></tr></tbody>
            </table>
          </div>
          <p className="design-oem-odm-note">Commercial terms, tooling costs, refund arrangements and development timing are quoted for the specific project. No blanket commitments apply.</p>
        </div>
      </section>
      <section className="design-oem-odm-section design-oem-odm-paper" id="customize">
        <div className="design-oem-odm-wrap">
          <div className="design-oem-odm-head">
            <div>
              <div className="design-oem-odm-tag">
                CUSTOMIZATION CAPABILITIES
              </div>
              <h2>Make every detail yours.</h2>
            </div>
            <p>Build a coherent drinkware range through six connected customization decisions.</p>
          </div>
          <div className="design-oem-odm-cap-grid">
            <article className="design-oem-odm-cap">
              <div className="design-oem-odm-photo design-oem-odm-loaded">
                <img src="/images/solutions/manufacturing/bottle-body-tooling.png" alt="Bottle body tooling" loading="lazy" />
              </div>
              <h3>Body &amp; Mold Development</h3><p>Define shape, size, capacity and ergonomics; assess new tooling or adapt an existing platform.</p>
              <div className="design-oem-odm-methods">
                Existing mold · New tooling · DFM review
              </div>
            </article>
            <article className="design-oem-odm-cap">
              <div className="design-oem-odm-photo design-oem-odm-loaded">
                <img src="/images/products/tb261101/tb261101-steel-interior.png" alt="Stainless steel tumbler interior" loading="lazy" />
              </div>
              <h3>Materials &amp; Construction</h3><p>Select body and component materials against intended use and market requirements.</p>
              <div className="design-oem-odm-methods">
                Stainless steel · Plastic · Glass · Seals
              </div>
            </article>
            <article className="design-oem-odm-cap">
              <div className="design-oem-odm-photo design-oem-odm-loaded">
                <img src="/images/process/pick-a-model.png" alt="Existing bottle models with different lids" loading="lazy" />
              </div>
              <h3>Lids &amp; Accessories</h3><p>Choose compatible drinking systems, handles, straws and functional components.</p>
              <div className="design-oem-odm-methods">
                Flip lid · Straw lid · Carry handle
              </div>
            </article>
            <article className="design-oem-odm-cap">
              <div className="design-oem-odm-photo design-oem-odm-loaded">
                <img src="/images/finish-powder-coating.png" alt="Powder coated drinkware finish" loading="lazy" />
              </div>
              <h3>Colors &amp; Surface Finishes</h3><p>Match brand colors and choose the texture, gloss and decorative treatment.</p>
              <div className="design-oem-odm-methods">
                Pantone matching · Powder coating · Gradient
              </div>
            </article>
            <article className="design-oem-odm-cap">
              <div className="design-oem-odm-photo design-oem-odm-loaded">
                <img src="/images/coffee-programs/logo-methods-v2.png" alt="Drinkware logo decoration examples" loading="lazy" />
              </div>
              <h3>Logo &amp; Graphics</h3><p>Select a decoration process based on artwork, surface and desired appearance.</p>
              <div className="design-oem-odm-methods">
                Laser engraving · Screen printing · UV · Transfer
              </div>
            </article>
            <article className="design-oem-odm-cap">
              <div className="design-oem-odm-photo design-oem-odm-loaded">
                <img src="/images/process/design-packaging-v2.png" alt="Existing custom bottle and retail packaging example" loading="lazy" />
              </div>
              <h3>Packaging &amp; Retail Presentation</h3><p>Develop the unit pack, insert, label and carton plan for your sales channel.</p>
              <div className="design-oem-odm-methods">
                Kraft box · Color box · Gift set · Insert
              </div>
            </article>
          </div>
          <div className="design-oem-odm-subhead">
            <h3>Explore surface finishes</h3><Link className="design-oem-odm-textlink" href="/resources/stainless-steel-water-bottle-surface-finishes">View finish &amp; logo guide</Link>
          </div>
          <div className="design-oem-odm-finishes" id="finishes">
            <article className="design-oem-odm-finish">
              <a href="/images/finish-powder-coating.png" target="_blank" rel="noopener" aria-label="Enlarge Powder Coating sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-powder-coating.png" alt="Powder Coating sample on a bottle" loading="lazy" /></a>
              <h3>Powder Coating</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-electroplating.png" target="_blank" rel="noopener" aria-label="Enlarge Electroplating sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-electroplating.png" alt="Electroplating sample on a bottle" loading="lazy" /></a>
              <h3>Electroplating</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-hydro-dipping.png" target="_blank" rel="noopener" aria-label="Enlarge Hydro Dipping sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-hydro-dipping.png" alt="Hydro Dipping sample on a bottle" loading="lazy" /></a>
              <h3>Hydro Dipping</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-soft-touch-coating.png" target="_blank" rel="noopener" aria-label="Enlarge Soft-Touch Coating sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-soft-touch-coating.png" alt="Soft-Touch Coating sample on a bottle" loading="lazy" /></a>
              <h3>Soft-Touch Coating</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-rainbow-paint.png" target="_blank" rel="noopener" aria-label="Enlarge Gradient Finish sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-rainbow-paint.png" alt="Gradient Finish sample on a bottle" loading="lazy" /></a>
              <h3>Gradient Finish</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-glitter-powder-coating.png" target="_blank" rel="noopener" aria-label="Enlarge Glitter Powder sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-glitter-powder-coating.png" alt="Glitter Powder sample on a bottle" loading="lazy" /></a>
              <h3>Glitter Powder</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-rubber-coating.png" target="_blank" rel="noopener" aria-label="Enlarge Rubber Coating sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-rubber-coating.png" alt="Rubber Coating sample on a bottle" loading="lazy" /></a>
              <h3>Rubber Coating</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-rhinestone-decoration.png" target="_blank" rel="noopener" aria-label="Enlarge Rhinestone sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-rhinestone-decoration.png" alt="Rhinestone sample on a bottle" loading="lazy" /></a>
              <h3>Rhinestone</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-spray-painting.png" target="_blank" rel="noopener" aria-label="Enlarge Spray Painting sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-spray-painting.png" alt="Spray Painting sample on a bottle" loading="lazy" /></a>
              <h3>Spray Painting</h3>
            </article>
            <article className="design-oem-odm-finish">
              <a href="/images/finish-water-transfer-printing.png" target="_blank" rel="noopener" aria-label="Enlarge Water Transfer sample on a bottle" className="design-oem-odm-photo design-oem-odm-loaded"><img src="/images/finish-water-transfer-printing.png" alt="Water Transfer sample on a bottle" loading="lazy" /></a>
              <h3>Water Transfer</h3>
            </article>
          </div>
        </div>
      </section>
      <section className="design-oem-odm-section design-oem-odm-dark" id="process">
        <div className="design-oem-odm-wrap">
          <div className="design-oem-odm-head">
            <div>
              <div className="design-oem-odm-tag">
                DEVELOPMENT PROCESS
              </div>
              <h2>From brief to bulk production.</h2>
            </div>
            <p>A clear approval trail keeps your project aligned before production begins.</p>
          </div>
          <div className="design-oem-odm-process">
            <article className="design-oem-odm-step">
              <div className="design-oem-odm-n">
                01
              </div>
              <h3>Project Brief</h3><p>Target market, intended use, quantity, budget and timing.</p>
              <div className="design-oem-odm-output">
                OUTPUT / Agreed project scope
              </div>
            </article>
            <article className="design-oem-odm-step">
              <div className="design-oem-odm-n">
                02
              </div>
              <h3>Design &amp; DFM</h3><p>Model selection or design review; confirm components and tooling.</p>
              <div className="design-oem-odm-output">
                OUTPUT / Specification &amp; quote
              </div>
            </article>
            <article className="design-oem-odm-step">
              <div className="design-oem-odm-n">
                03
              </div>
              <h3>Sample &amp; Test</h3><p>Review appearance, function, packaging and relevant testing needs.</p>
              <div className="design-oem-odm-output">
                OUTPUT / Approved sample
              </div>
            </article>
            <article className="design-oem-odm-step">
              <div className="design-oem-odm-n">
                04
              </div>
              <h3>Bulk Production</h3><p>Produce against approved specification; inspect according to the agreed plan.</p>
              <div className="design-oem-odm-output">
                OUTPUT / Inspection record
              </div>
            </article>
            <article className="design-oem-odm-step">
              <div className="design-oem-odm-n">
                05
              </div>
              <h3>Packing &amp; Delivery</h3><p>Confirm pack-out, carton marks and export arrangements.</p>
              <div className="design-oem-odm-output">
                OUTPUT / Shipping documents
              </div>
            </article>
          </div>
          <div className="design-oem-odm-process-photos">
            <div className="design-oem-odm-photo design-oem-odm-loaded">
              <img src="/images/process/design-packaging-v2.png" alt="Bottle and packaging sample" loading="lazy" />
            </div>
            <div className="design-oem-odm-photo design-oem-odm-loaded">
              <img src="/images/process/sampling.png" alt="Laser decoration process" loading="lazy" />
            </div>
            <div className="design-oem-odm-photo design-oem-odm-loaded">
              <img src="/images/process/mass-production.png" alt="Color-coated bottles in production" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <section className="design-oem-odm-section" id="engineering">
        <div className="design-oem-odm-wrap design-oem-odm-split">
          <div className="design-oem-odm-photo design-oem-odm-loaded">
            <img src="/images/solutions/manufacturing/bottle-body-tooling.png" alt="Tooling for drinkware development" loading="lazy" />
          </div>
          <div>
            <div className="design-oem-odm-tag">
              ENGINEERING &amp; QUALITY
            </div>
            <h2>Designed to be manufactured. Checked to be approved.</h2><p>Engineering and quality requirements are confirmed against the exact model, component set and destination market.</p>
            <div className="design-oem-odm-checks">
              <div className="design-oem-odm-check">
                <strong>Material &amp; structure</strong><span>Grade, capacity, dimensions</span>
              </div>
              <div className="design-oem-odm-check">
                <strong>Functional performance</strong><span>Leak or thermal test as applicable</span>
              </div>
              <div className="design-oem-odm-check">
                <strong>Surface &amp; decoration</strong><span>Color, finish, artwork approval</span>
              </div>
              <div className="design-oem-odm-check">
                <strong>Packaging &amp; compliance</strong><span>Test scope, sample and records</span>
              </div>
            </div>
            <p><Link className="design-oem-odm-textlink" href="/quality">Explore quality &amp; compliance</Link> &nbsp; <Link className="design-oem-odm-textlink" href="/resources/custom-water-bottle-mold-tooling-moq-cost-guide">Tooling guide</Link></p>
          </div>
        </div>
      </section>
      <section className="design-oem-odm-section design-oem-odm-paper" id="ip">
        <div className="design-oem-odm-wrap design-oem-odm-split">
          <div>
            <div className="design-oem-odm-tag">
              CONFIDENTIAL DEVELOPMENT
            </div>
            <h2>Your design. A controlled development process.</h2><p>Agree confidentiality requirements before sharing sensitive designs. Define tooling ownership, permitted use and access in writing for each project.</p>
            <div className="design-oem-odm-checks">
              <div className="design-oem-odm-check">
                <strong>Confidential intake</strong><span>Scope &amp; authorized contacts</span>
              </div>
              <div className="design-oem-odm-check">
                <strong>Controlled revisions</strong><span>Design and approval records</span>
              </div>
              <div className="design-oem-odm-check">
                <strong>Tooling agreement</strong><span>Ownership, storage, permitted use</span>
              </div>
            </div>
          </div>
          <div className="design-oem-odm-photo design-oem-odm-loaded">
            <img src="/images/process/sampling.png" alt="Drinkware sample preparation" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="design-oem-odm-section">
        <div className="design-oem-odm-wrap">
          <div className="design-oem-odm-head">
            <div>
              <div className="design-oem-odm-tag">
                PROJECT STORIES
              </div>
              <h2>See customization in action.</h2>
            </div>
            <p>See how customers chose colors, artwork and packaging for their drinkware.</p>
          </div>
          <div className="design-oem-odm-three">
            {stories.filter(story => ["space-beans", "ujigami", "nova-customer-gifts"].includes(story.slug)).map(story => (
              <Link key={story.slug} className="design-oem-odm-story" href={"/project-stories/" + story.slug}>
                <div className="design-oem-odm-photo design-oem-odm-loaded">
                  <img src={story.hero.src} alt={story.hero.alt} loading="lazy" />
                </div>
                <small>{story.category}</small><h3>{story.name}</h3><p>{story.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="design-oem-odm-section design-oem-odm-paper" id="faq">
        <div className="design-oem-odm-wrap design-oem-odm-faq">
          <div>
            <div className="design-oem-odm-tag">
              BUYER FAQ
            </div>
            <h2>Before you start.</h2><p>Practical answers for product teams and procurement buyers.</p>
          </div>
          <div>
            <details open>
              <summary>What is the difference between private label, OEM and ODM?</summary><p>Private label uses an existing model with approved branding options. OEM generally manufactures to buyer-defined specifications; ODM involves supplier-led design or development. Actual scope is agreed per project.</p>
            </details>
            <details open>
              <summary>What is the MOQ for custom drinkware?</summary><p>MOQ depends on the model, color, decoration, packaging and whether new tooling is required. Share your target quantity for a project-specific quotation.</p>
            </details>
            <details open>
              <summary>How long do samples and production take?</summary><p>Timing is confirmed after model selection, artwork, material, tooling and test requirements are reviewed. Shipping time is quoted separately.</p>
            </details>
            <details open>
              <summary>Can I customize the lid, shape or capacity?</summary><p>Compatible options can be selected on existing platforms. New structures or dimensions may require engineering review, tooling and validation.</p>
            </details>
            <details open>
              <summary>Can you match my Pantone color and logo artwork?</summary><p>We review the color reference, finish and artwork, then confirm the appearance using a decorated sample before bulk production.</p>
            </details>
            <details open>
              <summary>Who owns the custom mold and design?</summary><p>Ownership, use, exclusivity, storage and maintenance are defined in a written project agreement before tooling begins.</p>
            </details>
            <details open>
              <summary>What testing and compliance documents are available?</summary><p>Reports and testing plans are matched to the actual product, materials and destination requirements. Not every report covers every model.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="design-oem-odm-section design-oem-odm-quote" id="quote">
        <div className="design-oem-odm-wrap design-oem-odm-split">
          <div>
            <div className="design-oem-odm-tag">
              START YOUR PROJECT
            </div>
            <h2>Let’s build your next drinkware collection.</h2><p>Tell us what you want to create. Share your target quantity, market and customization requirements so we can recommend a suitable development path.</p><p><strong>Existing model or a new concept?</strong><br />Both are welcome.</p><p><a href="mailto:shservice@oxylifediary.com">shservice@oxylifediary.com</a></p>
          </div>
          <div className="quote-panel">
            <h2>Request a Quote</h2><QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
