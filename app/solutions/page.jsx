import Link from "next/link";
import "./reference-layout.css";

export const metadata={title:'Drinkware Solutions for Your Business',description:'Private-label collections, wholesale supply, corporate drinkware gifts and coordinated retail ranges. Find the right starting point for your next project.',alternates:{canonical:'/solutions'}};

export default function Page() {
  return (
    <main className="reference-solutions">
      <section className="reference-solutions-hero">
        <div className="reference-solutions-wrap reference-solutions-hero-grid">
          <div className="reference-solutions-hero-copy">
            <div className="reference-solutions-eye">
              OXYDIARY / SOLUTIONS
            </div>
            <h1>Drinkware Solutions<br />Built Around<br />Your Business</h1><p>From private-label collections to wholesale supply and business gifting, we help brands and procurement teams select, customize and bring drinkware projects into production.</p>
            <div className="reference-solutions-actions">
              <a className="reference-solutions-button reference-solutions-primary" href="#who">Explore Solutions </a><a className="reference-solutions-button reference-solutions-line" href="#cases">See Real Projects </a>
            </div>
          </div>
          <div className="reference-solutions-hero-pic">
            <img src="/images/solutions/overview/neutral-stainless-steel-drinkware-collection.webp" alt="Neutral-colored stainless steel drinkware collection featuring coffee tumblers and bottles" fetchPriority="high" />
          </div>
        </div>
      </section>
      <section className="reference-solutions-proof-strip">
        <div className="reference-solutions-wrap reference-solutions-proof-row">
          <div className="reference-solutions-proof">
            <span className="reference-solutions-proof-ico">◇</span>
            <div>
              <strong>Design &amp; Differentiation</strong><small>Product, color and branding choices</small>
            </div>
          </div>
          <div className="reference-solutions-proof">
            <span className="reference-solutions-proof-ico">▤</span>
            <div>
              <strong>Order-Based Planning</strong><small>MOQ, sampling and lead times by SKU</small>
            </div>
          </div>
          <div className="reference-solutions-proof">
            <span className="reference-solutions-proof-ico">✓</span>
            <div>
              <strong>Quality Checkpoints</strong><small>Material and test scope by model</small>
            </div>
          </div>
          <div className="reference-solutions-proof">
            <span className="reference-solutions-proof-ico">→</span>
            <div>
              <strong>Business-Ready Supply</strong><small>From sample approval to shipment</small>
            </div>
          </div>
        </div>
      </section>
      <section className="reference-solutions-section" id="who">
        <div className="reference-solutions-wrap">
          <div className="reference-solutions-section-top">
            <div className="reference-solutions-section-intro">
              <div className="reference-solutions-eye">
                WHO WE HELP
              </div>
              <h2>Solutions for Different<br />Business Needs.</h2><p className="reference-solutions-sub">A tailored approach for the way you build, buy and sell.</p>
            </div>
            <div className="reference-solutions-section-aside">
              Choose your business model to explore the relevant product, customization and supply options.
            </div>
          </div>
          <div className="reference-solutions-aud-grid">
            <a className="reference-solutions-aud" href="#solutions-brand">
            <div className="reference-solutions-aud-photo">
              <img src="/images/solutions/overview/private-label-bottles-and-tumblers.webp" alt="Coordinated neutral-colored stainless steel bottles and tumblers for private label brands" loading="lazy" />
            </div>
            <div className="reference-solutions-aud-info">
              <span className="reference-solutions-number">BRAND PROGRAMS</span><h3>Brands &amp; Private Label</h3><p>Build a distinctive product line with coordinated colors, custom branding and packaging.</p>
              <div className="reference-solutions-more">
                Explore Solution →
              </div>
            </div>
            </a><a className="reference-solutions-aud" href="#solutions-wholesale">
            <div className="reference-solutions-aud-photo">
              <img src="/images/solutions/manufacturing/carton-storage-racks.jpg" alt="Packed drinkware cartons on warehouse racks" loading="lazy" />
            </div>
            <div className="reference-solutions-aud-info">
              <span className="reference-solutions-number">SUPPLY PROGRAMS</span><h3>Wholesale &amp; Import</h3><p>Source well-defined drinkware assortments with clear specifications and production milestones.</p>
              <div className="reference-solutions-more">
                Explore Solution →
              </div>
            </div>
            </a><a className="reference-solutions-aud" href="#solutions-gifts">
            <div className="reference-solutions-aud-photo">
              <img src="/images/solutions/projects/nova-custom-blue-tumbler-gift-box-cards.jpg" alt="NOVA gift tumbler, branded box and printed referral cards" loading="lazy" />
            </div>
            <div className="reference-solutions-aud-info">
              <span className="reference-solutions-number">PROMOTIONAL PROGRAMS</span><h3>Corporate Gifts</h3><p>Make business gifts feel thoughtful with custom finishes, logos and coordinated presentation.</p>
              <div className="reference-solutions-more">
                Explore Solution →
              </div>
            </div>
            </a><a className="reference-solutions-aud" href="#solutions-retail">
            <div className="reference-solutions-aud-photo">
              <img src="/images/solutions/overview/decorative-bottles-for-retail-collections.webp" alt="Decorative water bottle collection featuring coordinated patterns for retail" loading="lazy" />
            </div>
            <div className="reference-solutions-aud-info">
              <span className="reference-solutions-number">SELLING CHANNELS</span><h3>Retail &amp; E-commerce</h3><p>Create a market-ready range with cohesive products and channel-appropriate packaging.</p>
              <div className="reference-solutions-more">
                Explore Solution →
              </div>
            </div>
            </a>
          </div>
        </div>
      </section>
      <section className="reference-solutions-section reference-solutions-tailored">
        <div className="reference-solutions-wrap">
          <div className="reference-solutions-detail-header">
            <div className="reference-solutions-eye">
              TAILORED SOLUTIONS
            </div>
            <h2>Support That Fits Your Project.</h2><p>Different businesses make different purchasing decisions. Here is how we structure our drinkware support around those needs.</p>
          </div>
          <div className="reference-solutions-details">
            <article className="reference-solutions-detail" id="solutions-brand">
              <div className="reference-solutions-detail-media">
                <img src="/images/solutions/overview/coordinated-private-label-drinkware-assortment.webp" alt="Premium coordinated drinkware assortment with matching colors for custom brand collections" loading="lazy" />
              </div>
              <div className="reference-solutions-detail-copy">
                <div className="reference-solutions-label">
                  BRANDS &amp; PRIVATE LABEL
                </div>
                <h3>Create a Collection<br />That Looks Like Yours.</h3><p>Develop a consistent drinkware range from approved product models, brand colors, logo decoration and packaging. For new product concepts, we can discuss structure and tooling requirements before sampling.</p>
                <div className="reference-solutions-mini-specs">
                  <span>Product Selection</span><span>Color Matching</span><span>Logo &amp; Packaging</span>
                </div>
                <a className="reference-solutions-textlink" href="#cta">Discuss a Brand Project </a>
                <Link className="solution-path" href="/solutions/brands-private-label">Explore this solution</Link>
              </div>
            </article>
            <article className="reference-solutions-detail reference-solutions-alt" id="solutions-wholesale">
              <div className="reference-solutions-detail-copy">
                <div className="reference-solutions-label">
                  WHOLESALE &amp; IMPORT
                </div>
                <h3>A More Predictable<br />Supply Program.</h3><p>Build a sourcing plan around confirmed product specifications, purchasing quantities and delivery requirements. We support product comparisons, sampling, order milestones and packing coordination.</p>
                <div className="reference-solutions-mini-specs">
                  <span>Product Assortments</span><span>Bulk Orders</span><span>Shipping Preparation</span>
                </div>
                <a className="reference-solutions-textlink" href="#cta">Discuss Wholesale Sourcing </a>
                <Link className="solution-path" href="/solutions/wholesale">Explore this solution</Link>
              </div>
              <div className="reference-solutions-detail-media">
                <img src="/images/solutions/manufacturing/component-storage-warehouse.jpg" alt="Warehouse storage racks with stacked cartons" loading="lazy" />
              </div>
            </article>
            <article className="reference-solutions-detail" id="solutions-gifts">
              <div className="reference-solutions-detail-media">
                <img src="/images/solutions/projects/nova-custom-blue-tumbler-gift-box-cards.jpg" alt="NOVA blue tumbler with coordinated box and printed cards" loading="lazy" />
              </div>
              <div className="reference-solutions-detail-copy">
                <div className="reference-solutions-label">
                  CORPORATE GIFTS
                </div>
                <h3>A Better Way to<br />Represent Your Brand.</h3><p>For company events, teams and promotional campaigns, coordinate the cup, logo finish, gift box and printed materials as one complete presentation—then approve samples before production.</p>
                <div className="reference-solutions-mini-specs">
                  <span>Logo Decoration</span><span>Gift Sets</span><span>Event Programs</span>
                </div>
                <a className="reference-solutions-textlink" href="#cases">See a Real Gift Project </a>
                <Link className="solution-path" href="/solutions/corporate-gifts">Explore this solution</Link>
              </div>
            </article>
            <article className="reference-solutions-detail reference-solutions-alt" id="solutions-retail">
              <div className="reference-solutions-detail-copy">
                <div className="reference-solutions-label">
                  RETAIL &amp; E-COMMERCE
                </div>
                <h3>Designed for<br />the Way You Sell.</h3><p>Create cohesive drinkware assortments with coordinated appearances, packaging choices and channel-specific requirements. Choose practical models first, then refine the collection for your customer and price positioning.</p>
                <div className="reference-solutions-mini-specs">
                  <span>Retail Collections</span><span>Packaging Options</span><span>Repeat Orders</span>
                </div>
                <a className="reference-solutions-textlink" href="#cta">Explore Retail Projects </a>
                <Link className="solution-path" href="/solutions/retail">Explore this solution</Link>
              </div>
              <div className="reference-solutions-detail-media">
                <img src="/images/solutions/overview/patterned-drinkware-for-seasonal-retail.webp" alt="Coordinated patterned bottle assortment suitable for seasonal retail programs" loading="lazy" />
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="reference-solutions-factory" id="factory">
        <div className="reference-solutions-wrap">
          <div className="reference-solutions-factory-head">
            <div>
              <div className="reference-solutions-eye">
                MANUFACTURING PROOF
              </div>
              <h2>Design Backed by<br />Manufacturing Discipline.</h2><p>Products are only part of a successful order. Clear samples, documented quality checkpoints and packaging requirements support dependable production planning.</p>
            </div>
            <Link className="solution-path" href="/quality">Quality checks</Link> <Link href="/factory" className="reference-solutions-textlink">Explore Factory &amp; Capabilities </Link>
          </div>
          <div className="reference-solutions-factory-gallery">
            <div className="reference-solutions-factory-item">
              <div className="reference-solutions-photo">
                <img src="/images/solutions/manufacturing/production-floor-overview.jpg" alt="Drinkware production floor and factory equipment" loading="lazy" />
              </div>
              <div className="reference-solutions-below">
                <h3>Production</h3><p>Manufacturing processes and finishing are planned around the confirmed product model.</p>
              </div>
            </div>
            <div className="reference-solutions-factory-item">
              <div className="reference-solutions-photo">
                <img src="/images/inspection/04-color-difference-check.png" alt="Color consistency inspection equipment" loading="lazy" />
              </div>
              <div className="reference-solutions-below">
                <h3>Quality Checkpoints</h3><p>Inspect material, surface finish, assembly, logo and packing based on order requirements.</p>
              </div>
            </div>
            <div className="reference-solutions-factory-item">
              <div className="reference-solutions-photo">
                <img src="/images/solutions/manufacturing/product-box-labeling.png" alt="Product cartons prepared for labeling" loading="lazy" />
              </div>
              <div className="reference-solutions-below">
                <h3>Packaging &amp; Delivery</h3><p>Confirm carton specifications, labeling and shipment documentation before dispatch.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="reference-solutions-section reference-solutions-process" id="process">
        <div className="reference-solutions-wrap reference-solutions-process-grid">
          <div className="reference-solutions-section-intro">
            <div className="reference-solutions-eye">
              HOW TO START
            </div>
            <h2>One Clear Path.<br />Three Ways In.</h2><p>Start from the product and development stage that fits your project.</p>
          </div>
          <div className="reference-solutions-steps">
            <div className="reference-solutions-step">
              <div className="reference-solutions-circle">
                □
              </div>
              <h3>Existing Models</h3><p>Select a current product, confirm the exact specification and request an order-specific quotation.</p>
            </div>
            <div className="reference-solutions-step">
              <div className="reference-solutions-circle">
                ◈
              </div>
              <h3>Private Label</h3><p>Build your range through approved brand colors, printing, component and packaging options.</p>
            </div>
            <div className="reference-solutions-step">
              <div className="reference-solutions-circle">
                ✦
              </div>
              <h3>Custom Development</h3><p>Discuss a new product concept, technical feasibility, sample process and any tooling requirements.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="reference-solutions-section reference-solutions-cases" id="cases">
        <div className="reference-solutions-wrap">
          <div className="reference-solutions-cases-head">
            <div>
              <div className="reference-solutions-eye">
                SELECTED PROJECT STORIES
              </div>
              <h2>From Real Projects to<br />Real-World Applications.</h2><p>See how branded drinkware becomes part of a customer's events, gifting and business identity.</p>
            </div>
            <Link className="reference-solutions-textlink" href="/project-stories">View All Projects </Link>
          </div>
          <div className="reference-solutions-cases-rows">
            <article className="reference-solutions-case">
              <div className="reference-solutions-case-photo">
                <img src="/images/solutions/projects/ujigami-custom-blue-logo-bottles.jpg" alt="Blue UJIGAMI branded trade show bottles with white logos" loading="lazy" /><img src="/images/solutions/projects/ujigami-trade-show-brand-display.jpg" alt="UJIGAMI exhibition booth with blue corporate graphics" loading="lazy" />
              </div>
              <div className="reference-solutions-case-copy">
                <div className="reference-solutions-case-kicker">
                  EVENT &amp; BRAND MERCHANDISE
                </div>
                <h3>Branded Bottles for<br />a Trade Show Program.</h3><p>A distinctive blue bottle design echoes the visual identity of the UJIGAMI exhibition stand, connecting branded merchandise with its event setting.</p>
                <div className="reference-solutions-case-meta">
                  <b>Customization:</b> Customized bottle finish · Brand graphics · Trade-show application
                </div>
                <Link className="reference-solutions-textlink" href="/project-stories/ujigami">Read the UJIGAMI story</Link>
              </div>
            </article>
            <article className="reference-solutions-case reference-solutions-alt">
              <div className="reference-solutions-case-copy">
                <div className="reference-solutions-case-kicker">
                  CORPORATE GIFTS
                </div>
                <h3>A Coordinated Gift<br />for a Business Brand.</h3><p>A navy tumbler, branded presentation box and printed insert come together in a cohesive NOVA gift set. NOVA uses the set as a gift for customers.</p>
                <div className="reference-solutions-case-meta">
                  <b>Customization:</b> Tumbler branding · Gift box · Printed insert
                </div>
                <Link className="reference-solutions-textlink" href="/project-stories/nova-customer-gifts">Read the NOVA story</Link>
              </div>
              <div className="reference-solutions-case-photo">
                <img src="/images/solutions/projects/nova-team-and-branded-service-fleet.png" alt="NOVA staff and service fleet outside the company facility" loading="lazy" /><img src="/images/solutions/projects/nova-custom-blue-tumbler-gift-box-cards.jpg" alt="NOVA blue tumbler, box and customer referral cards" loading="lazy" />
              </div>
            </article>
          </div>
          <div className="reference-solutions-case-bottom">
            <Link className="reference-solutions-button reference-solutions-line" href="/project-stories">Explore All Project Stories</Link>
          </div>
        </div>
      </section>
      <section className="reference-solutions-section reference-solutions-faq" id="faq">
        <div className="reference-solutions-wrap reference-solutions-faq-grid">
          <div>
            <div className="reference-solutions-eye">
              BUYER QUESTIONS
            </div>
            <h2>Questions Before<br />You Begin?</h2><p>Short answers to the practical questions buyers ask before starting a custom drinkware project.</p>
          </div>
          <div className="reference-solutions-faq-items">
            <details>
              <summary>Can we start from an existing model?</summary><p>Yes. Start with an available model and confirm material, capacity, lid, color and packaging choices before sampling or quotation. The actual options depend on the SKU.</p>
            </details>
            <details>
              <summary>What determines the MOQ for a custom order?</summary><p>Minimum order quantities depend on the product, color, decoration method and packaging requirements. We confirm an applicable MOQ after reviewing your exact brief.</p>
            </details>
            <details>
              <summary>Can you produce a coordinated collection?</summary><p>We can evaluate a range using selected product models with harmonized colors, brand decoration and packaging. Each item requires confirmation of its own technical specifications.</p>
            </details>
            <details>
              <summary>How are quality and compliance handled?</summary><p>Inspection plans and relevant test records are matched to the product, components, required test scope and destination market. A report for one model should not be assumed to cover every item.</p>
            </details>
            <details>
              <summary>Can you support retail and gift packaging?</summary><p>Depending on the model and order, options can include individual boxes, gift sets, inserts and related brand presentation materials.</p>
            </details>
            <details>
              <summary>How much does logo decoration cost?</summary><p>For standard-size artwork, indicative per-piece costs are US$0.15–0.25 for laser engraving, US$0.10–0.25 for screen printing and US$0.20–0.40 for UV printing. Drinkware unit prices are quoted separately.</p>
            </details>
            <details>
              <summary>Are there setup fees for custom colors and packaging?</summary><p>Custom colors and finishes have a one-time setup fee of US$60–120. Custom packaging has a one-time setup fee of US$45–90. Both start from 500 pcs.</p>
            </details>
            <details>
              <summary>What are the requirements for custom molds?</summary><p>Custom bodies start from 5,000 pcs, with body tooling budgets of US$2,500–7,000. Custom lids start from 10,000 pcs, with injection tooling budgets of US$8,000–30,000 or more. Final costs depend on the design and tooling requirements.</p>
            </details>
          </div>
        </div>
      </section>
      <section className="reference-solutions-cta" id="cta">
        <div className="reference-solutions-wrap reference-solutions-cta-grid">
          <div>
            <div className="reference-solutions-eye">
              LET'S WORK TOGETHER
            </div>
            <h2>Tell Us About<br />Your Next Project.</h2><p>Share your product idea, destination market, estimated quantity and timeline. We'll help identify a practical starting point.</p><Link className="reference-solutions-button reference-solutions-primary" href="/contact">Discuss Your Project</Link>
          </div>
          <div className="reference-solutions-cta-side">
            <div>
              <strong>01 / Share Your Brief</strong><small>Product type, target market and design goals</small>
            </div>
            <div>
              <strong>02 / Review Options</strong><small>Models, customization and project requirements</small>
            </div>
            <div>
              <strong>03 / Approve Samples</strong><small>Confirm design, function and packaging</small>
            </div>
            <div>
              <strong>04 / Plan Production</strong><small>Agree milestones, quality checks and dispatch</small>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
