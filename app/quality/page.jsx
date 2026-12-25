import Link from "next/link";
import { QuoteForm } from "../components/QuoteForm";
import "./reference-layout.css";

export const metadata = {
  title: "Quality & Compliance",
  description: "Model-specific quality assurance, product testing evidence, FSC packaging scope, and compliance support for drinkware and lunch box orders.",
  alternates: { canonical: "/quality" },
};

export default function Page() {
  return (
    <main className="design-quality">
      <section className="design-quality-hero design-quality-qhero" id="top">
        <div className="design-quality-hero-copy">
          <div className="design-quality-crumb">
            Home / Manufacturing / Quality
          </div>
          <div className="design-quality-tag">
            QUALITY ASSURANCE · PRODUCT COMPLIANCE
          </div>
          <h1>Drinkware Quality &amp; Compliance</h1><p><strong>Quality you can verify.</strong><br />From approved samples to final inspection, quality requirements and supporting evidence are matched to your drinkware model, intended use and destination market.</p>
          <div className="design-quality-actions">
            <a className="design-quality-btn" href="#evidence">Explore Test Evidence</a><a className="design-quality-btn design-quality-secondary" href="#request">Discuss Your Requirements</a>
          </div>
        </div>
        <div className="design-quality-photo design-quality-loaded">
          <img src="/images/heroes/quality-testing-lab-v1.png" alt="Quality testing laboratory" fetchPriority="high" />
        </div>
      </section>
      <nav className="design-quality-anchors" aria-label="Quality sections">
        <div className="design-quality-wrap">
          <a href="#system">Quality System</a><a href="#inspection">QC Checkpoints</a><a href="#testing">Performance Testing</a><a href="#evidence">Test Evidence</a><a href="#markets">Market Compliance</a><a href="#traceability">Traceability</a><a href="#request">Request Documents</a>
        </div>
      </nav>
      <section id="system" className="design-quality-section">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                QUALITY MANAGEMENT
              </div>
              <h2>A quality plan for your order.</h2>
            </div>
            <p>Agree these four checkpoints with your team before production.</p>
          </div>
          <div className="design-quality-pillars">
            <article className="design-quality-pillar">
              <small>01</small><h3>Approved specifications</h3><p>Materials, artwork, color, function and packing requirements agreed before bulk production.</p>
            </article>
            <article className="design-quality-pillar">
              <small>02</small><h3>Defined inspection plan</h3><p>Agree checks, methods, sample sizes and acceptance criteria for the selected model.</p>
            </article>
            <article className="design-quality-pillar">
              <small>03</small><h3>Relevant test evidence</h3><p>Match laboratory documents to sample identity, components and intended market.</p>
            </article>
            <article className="design-quality-pillar">
              <small>04</small><h3>Controlled release</h3><p>Review inspection findings and agree disposition before dispatch.</p>
            </article>
          </div>
          <div className="design-quality-proof">
            Scope: inspection methods, frequency, records and acceptance criteria are confirmed per order.
          </div>
        </div>
      </section>
      <section id="inspection" className="design-quality-section design-quality-paper">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                IN-PROCESS &amp; FINAL QC
              </div>
              <h2>Details make the difference.</h2>
            </div>
            <p>Six existing quality checkpoints, reorganized by manufacturing stage.</p>
          </div>
          <div className="design-quality-quality-grid">
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/02-metalworking-inspection.png" alt="Metalworking Inspection" loading="lazy" />
              </div>
              <h3>01. Metalworking Inspection</h3><p>Review body dimensions, threads, mouth geometry and visible forming defects.</p><p className="design-quality-methods">Dimensions · Thread fit</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/03-polishing-inspection.png" alt="Polishing Inspection" loading="lazy" />
              </div>
              <h3>02. Polishing Inspection</h3><p>Check burrs, scratches, surface smoothness and visible metal defects.</p><p className="design-quality-methods">Finish · Burrs · Scratches</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/01-spray-painting-inspection.png" alt="Spray coating operation" loading="lazy" />
              </div>
              <h3>03. Coating Inspection</h3><p>Review coverage, dust marks and finish; agree adhesion checks where applicable.</p><p className="design-quality-methods">Coverage · Adhesion · Appearance</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/04-color-difference-check.png" alt="Color Consistency" loading="lazy" />
              </div>
              <h3>04. Color Consistency</h3><p>Compare finished color to the approved sample under agreed lighting.</p><p className="design-quality-methods">Approved sample · Color tolerance</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/05-thermal-insulation-performance-test.png" alt="Vacuum &amp; Thermal Checks" loading="lazy" />
              </div>
              <h3>05. Vacuum &amp; Thermal Checks</h3><p>Review insulation performance against the model-specific test protocol.</p><p className="design-quality-methods">Temperature · Time · Sample size</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/06-packaging-line-inspection.png" alt="Assembly &amp; Packing Inspection" loading="lazy" />
              </div>
              <h3>06. Assembly &amp; Packing Inspection</h3><p>Check lid fit, branding, accessories, unit packaging, carton labels and quantities.</p><p className="design-quality-methods">Function · Artwork · Pack-out</p>
            </article>
          </div>
        </div>
      </section>
      <section id="testing" className="design-quality-section">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                PRODUCT PERFORMANCE
              </div>
              <h2>Test what matters in daily use.</h2>
            </div>
            <p>For each test, agree on the equipment, method and whether a third-party lab is required.</p>
          </div>
          <div className="design-quality-quality-grid">
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/05-thermal-insulation-performance-test.png" alt="Thermal performance inspection" loading="lazy" />
              </div>
              <h3>Thermal Performance</h3><p>Record initial temperature, ambient conditions, test duration and final temperature.</p><p className="design-quality-methods">For vacuum-insulated models</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/lids/straw-lid.png" alt="Drinkware lid and seal components" loading="lazy" />
              </div>
              <h3>Seal &amp; Leakage</h3><p>Test in agreed orientations and conditions for designs with a leakproof claim.</p><p className="design-quality-methods">For suitable lid designs</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/products/cf261005/cf261005-flip-open-direct-sip-lid.png" alt="Flip lid shown in its open position" loading="lazy" />
              </div>
              <h3>Lid &amp; Component Function</h3><p>Check assembly, threads, opening, closure and accessory fit against the specification.</p><p className="design-quality-methods">For relevant components</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/04-color-difference-check.png" alt="Color difference inspection equipment" loading="lazy" />
              </div>
              <h3>Coating &amp; Logo Durability</h3><p>Agree adhesion, abrasion or wash testing according to the finish and intended claims.</p><p className="design-quality-methods">For selected finishes</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/products/cf261002/cf261002-420ml-tumbler-dimensions-size-chart.webp" alt="Tumbler dimension and capacity reference" loading="lazy" />
              </div>
              <h3>Dimensions &amp; Capacity</h3><p>Verify dimensions, capacity method and tolerances against the approved model.</p><p className="design-quality-methods">For selected models</p>
            </article>
            <article>
              <div className="design-quality-photo design-quality-loaded">
                <img src="/images/inspection/06-packaging-line-inspection.png" alt="Inspection at the packaging line" loading="lazy" />
              </div>
              <h3>Packaging Protection</h3><p>Agree carton, packing and transport validation where required.</p><p className="design-quality-methods">For fragile or retail programs</p>
            </article>
          </div>
          <div className="design-quality-proof">
            Leak resistance, dishwasher suitability, temperature retention and durability depend on the specific model and its test results.
          </div>
        </div>
      </section>
      <section id="release" className="design-quality-section design-quality-dark">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                INSPECTION &amp; RELEASE
              </div>
              <h2>A clear path to shipment approval.</h2>
            </div>
            <p>Agree on the release process and how to handle exceptions before placing the order.</p>
          </div>
          <div className="design-quality-qflow">
            <article className="design-quality-step">
              <div className="design-quality-n">
                01
              </div>
              <h3>Define</h3><p>Agree the approved sample, inspection method and acceptance limits.</p>
            </article>
            <article className="design-quality-step">
              <div className="design-quality-n">
                02
              </div>
              <h3>Inspect</h3><p>Record sample size, measurements and observed nonconformities.</p>
            </article>
            <article className="design-quality-step">
              <div className="design-quality-n">
                03
              </div>
              <h3>Correct</h3><p>Hold affected goods; agree corrective action and reinspection where required.</p>
            </article>
            <article className="design-quality-step">
              <div className="design-quality-n">
                04
              </div>
              <h3>Release</h3><p>Review inspection results and shipment authorization with agreed records.</p>
            </article>
          </div>
          <p className="design-quality-note">Sampling (including AQL when agreed) and full inspection are different approaches. Inspection levels and acceptance limits must be agreed for the order.</p>
        </div>
      </section>
      <section id="evidence" className="design-quality-section design-quality-paper">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                TEST REPORTS &amp; DOCUMENTATION
              </div>
              <h2>Evidence, not just logos.</h2>
            </div>
            <p>Review the documentation available for the selected model, materials and destination market.</p>
          </div>
          <div className="design-quality-evidence">
            <article>
              <div>
                <span className="design-quality-status">Report · November 2024</span><h3>Space Pot — Third-party test file</h3><p>Selected food-contact and material tests for named samples and components.</p><p className="design-quality-limits">Not blanket evidence for all drinkware.</p><a className="design-quality-smalllink" href="#request">Request relevant evidence</a>
              </div>
            </article>
            <article>
              <div>
                <span className="design-quality-status">Certificate · scope-limited</span><h3>FSC Chain of Custody</h3><p>Eligible wood/paper materials and activities; listed expiry March 21, 2027.</p><p className="design-quality-limits">Verify holder, scope and current status; not bottle certification.</p><a className="design-quality-smalllink" href="#request">Request relevant evidence</a>
              </div>
            </article>
            <article>
              <div>
                <span className="design-quality-status">Supplier documentation</span><h3>FDA-related silicone material file</h3><p>Named silicone masterbatch documentation from the material supplier.</p><p className="design-quality-limits">Not FDA approval of the finished product.</p><a className="design-quality-smalllink" href="#request">Request relevant evidence</a>
              </div>
            </article>
            <article>
              <div>
                <span className="design-quality-status design-quality-old">Historical audit · May 2022</span><h3>BSCI social-audit file</h3><p>Historical social-audit evidence for the identified site.</p><p className="design-quality-limits">Covers the identified site and audit period.</p><a className="design-quality-smalllink" href="#request">Request relevant evidence</a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section id="markets" className="design-quality-section">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                MARKET-SPECIFIC COMPLIANCE
              </div>
              <h2>The right evidence for your market.</h2>
            </div>
            <p>Check requirements for your destination market. Each report applies only to its stated samples and test scope.</p>
          </div>
          <div className="design-quality-three">
            <article className="design-quality-market">
              <div className="design-quality-tag">
                USA
              </div>
              <h3>United States</h3><p>Applicable food-contact requirements; relevant FDA regulatory basis by material and use. Consider California Proposition 65 separately when applicable.</p>
            </article>
            <article className="design-quality-market">
              <div className="design-quality-tag">
                EU / DE
              </div>
              <h3>European Union &amp; Germany</h3><p>Applicable food-contact framework and material-specific rules; German LFGB-related requirements and testing as relevant.</p>
            </article>
            <article className="design-quality-market">
              <div className="design-quality-tag">
                GLOBAL
              </div>
              <h3>Other markets</h3><p>Review local food-contact, labeling, age-related, packaging and buyer-program requirements for the destination.</p>
            </article>
          </div>
          <p className="design-quality-qa-note"><Link className="design-quality-smalllink" href="/resources/drinkware-compliance-usa-eu-reach-prop65">Read the USA &amp; EU drinkware compliance guide</Link></p>
        </div>
      </section>
      <section id="traceability" className="design-quality-section design-quality-paper">
        <div className="design-quality-wrap">
          <div className="design-quality-head">
            <div>
              <div className="design-quality-tag">
                TRACEABILITY &amp; CORRECTIVE ACTION
              </div>
              <h2>Keep every decision traceable.</h2>
            </div>
            <p>Recommended records to connect the approved specification with inspection and shipment.</p>
          </div>
          <div className="design-quality-records">
            <article>
              <span className="design-quality-recordnum">01</span><h3>Approved sample</h3><p>SKU, BOM, artwork and reference sample.</p>
            </article>
            <article>
              <span className="design-quality-recordnum">02</span><h3>Inspection record</h3><p>Order/lot reference, method, findings and disposition.</p>
            </article>
            <article>
              <span className="design-quality-recordnum">03</span><h3>Change control</h3><p>Document material, component and artwork changes.</p>
            </article>
            <article>
              <span className="design-quality-recordnum">04</span><h3>Shipment record</h3><p>Quantity, carton marks and release documentation.</p>
            </article>
          </div>
          <div className="design-quality-split" style={{"marginTop":"35px"}}>
            <div className="design-quality-photo design-quality-loaded">
              <img src="/images/process/sampling.png" alt="Drinkware sample preparation" loading="lazy" />
            </div>
            <div>
              <h3>When a defect is found</h3><p>Record the issue, identify the affected batch, agree the disposition, verify corrective action and communicate the result. Third-party pre-shipment inspection can be discussed for the order.</p><Link className="design-quality-textlink" href="/factory">Explore Factory &amp; Capabilities</Link>
            </div>
          </div>
        </div>
      </section>
      <section id="faq" className="design-quality-section">
        <div className="design-quality-wrap">
          <div className="design-quality-faq">
            <div>
              <div className="design-quality-tag">
                QUALITY FAQ
              </div>
              <h2>Questions before you approve an order.</h2><p>Clear expectations help reduce quality and compliance risks.</p>
            </div>
            <div>
              <details open>
                <summary>Can one report cover all drinkware models?</summary><p>No. Match the report to the tested sample, materials, components, methods and conditions.</p>
              </details>
              <details >
                <summary>Can I request a third-party inspection?</summary><p>Discuss the inspection provider, scope, acceptance criteria, timing and cost before production approval.</p>
              </details>
              <details >
                <summary>Do you use AQL inspection?</summary><p>Sampling plans and acceptance criteria can be agreed for the specific order. Confirm the applicable standard, inspection level and defect classes; do not assume a universal AQL.</p>
              </details>
              <details >
                <summary>Are all bottles leakproof or dishwasher safe?</summary><p>These claims depend on the selected model, lid, finish and supporting test evidence.</p>
              </details>
              <details >
                <summary>Can you arrange additional food-contact testing?</summary><p>Discuss the exact SKU, intended use, destination, laboratory, sample quantity, cost and timeline before approval.</p>
              </details>
              <details >
                <summary>How are defects handled?</summary><p>Agree how defects are recorded, held, corrected or otherwise disposed of, and how reinspection and approval are documented.</p>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section id="request" className="design-quality-section design-quality-quote design-quality-request">
        <div className="design-quality-wrap">
          <div className="design-quality-split">
            <div>
              <div className="design-quality-tag">
                REQUEST DOCUMENTS
              </div>
              <h2>Let’s confirm the quality requirements for your product.</h2><p>Share your model, quantity, destination and required test scope. We can discuss relevant documentation and the inspection plan before approval.</p>
              <div className="design-quality-checks">
                <div className="design-quality-check">
                  <strong>Product evidence</strong><span>SKU-specific reports</span>
                </div>
                <div className="design-quality-check">
                  <strong>Inspection planning</strong><span>Methods &amp; acceptance criteria</span>
                </div>
                <div className="design-quality-check">
                  <strong>Independent testing</strong><span>Scope, timing &amp; cost</span>
                </div>
              </div>
              <a className="design-quality-textlink" href="#request">Contact our team</a>
            </div>
            <div className="quote-panel">
              <h2>Request a Quote</h2><QuoteForm />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
