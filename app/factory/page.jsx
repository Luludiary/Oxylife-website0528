import Link from "next/link";
import { ShippingQuoteSection } from "../components/Sections";
import "./reference-layout.css";

export const metadata = {
  title: "Factory",
  description: "Drinkware manufacturing coordination, sampling, inspection, packaging, and export service for confirmed B2B orders.",
  alternates: { canonical: "/factory" },
};

export default function Page() {
  return (
    <main className="design-factory" id="top">
      <section className="design-factory-hero">
        <div className="design-factory-hero-copy">
          <div className="design-factory-crumb">
            Home / Manufacturing / Factory
          </div>
          <div className="design-factory-tag">
            MANUFACTURING CAPABILITIES · YONGKANG, CHINA
          </div>
          <h1>Stainless Steel Drinkware Manufacturing</h1><p>From stainless steel forming to surface finishing, assembly and packing, we coordinate the manufacturing scope for each confirmed model and support repeatable B2B supply.</p>
          <div className="design-factory-actions">
            <a className="design-factory-btn" href="#equipment">Explore Our Production</a><a className="design-factory-btn design-factory-secondary" href="#quote">Request a Factory Visit</a>
          </div>
        </div>
        <div className="design-factory-photo design-factory-loaded">
          <img src="/images/solutions/manufacturing/production-floor-overview.jpg" alt="Drinkware factory production floor" fetchPriority="high" />
        </div>
      </section>
      <div className="design-factory-anchors">
        <div className="design-factory-wrap">
          <a href="#overview">Factory Overview</a><a href="#equipment">Equipment</a><a href="#process">Production Process</a><a href="#capacity">Capacity &amp; Delivery</a><a href="#responsibility">Responsible Manufacturing</a><a href="#visit">Factory Visit</a>
        </div>
      </div>
      <div className="factory-proof"><div className="design-factory-wrap">
        {[[ "16+", "Years in drinkware" ], ["~30,000","Daily production capacity"], ["500,000+","Units in ready stock"], ["60+","Countries served"]].map(([value,label]) => <div key={label}><strong>{value}</strong>{label}</div>)}
      </div></div>
      <section className="design-factory-section design-factory-intro" id="overview">
        <div className="design-factory-wrap">
          <div className="design-factory-split">
            <div className="design-factory-photo design-factory-loaded">
              <img src="/images/solutions/manufacturing/factory-campus.jpg" alt="Factory campus and building exterior" loading="lazy" />
            </div>
            <div>
              <div className="design-factory-tag">
                FACTORY OVERVIEW
              </div>
              <h2>Manufacturing rooted in Yongkang.</h2><p>OxyDiary focuses on stainless steel drinkware, supporting product development, qualified manufacturing and export programs from Yongkang and Shanghai. Plastic and glass drinkware and lunch boxes are supplied according to the confirmed production scope.</p>
              <div className="design-factory-factline">
                <span>Yongkang · Production coordination</span><span>Shanghai · Sales support</span>
              </div>
              <div className="design-factory-proof">
                Ask our team to confirm the company, site address and production steps for your specific order.
              </div>
              <Link className="design-factory-textlink" href="/about">More about OxyDiary</Link>
            </div>
          </div>
          
        </div>
      </section>
      <section className="design-factory-section design-factory-paper" id="equipment">
        <div className="design-factory-wrap">
          <div className="design-factory-head">
            <div>
              <div className="design-factory-tag">
                PRODUCTION WORKSHOPS
              </div>
              <h2>Equipment behind every order.</h2>
            </div>
            <p>The equipment used depends on the cup body, lid and surface finish.</p>
          </div>
          <div className="design-factory-equipment">
            <div className="design-factory-photo design-factory-loaded">
              <img src="/images/solutions/manufacturing/production-machine-workshop.jpg" alt="Production machinery in the workshop" loading="lazy" />
            </div>
            <div className="design-factory-equipment-grid">
              <article>
                <div className="design-factory-photo design-factory-loaded">
                  <img src="/images/solutions/manufacturing/cup-body-processing-equipment.png" alt="Cup body processing equipment" loading="lazy" />
                </div>
                <h3>Metal forming</h3><p>Drawing, shaping and trimming</p>
              </article>
              <article>
                <div className="design-factory-photo design-factory-loaded">
                  <img src="/images/solutions/manufacturing/industrial-chamber-equipment.png" alt="Industrial chamber equipment" loading="lazy" />
                </div>
                <h3>Welding &amp; vacuum</h3><p>Joining and vacuum processing</p>
              </article>
              <article>
                <div className="design-factory-photo design-factory-loaded">
                  <img src="/images/inspection/01-spray-painting-inspection.png" alt="Spray coating operation" loading="lazy" />
                </div>
                <h3>Surface finishing</h3><p>Polishing and coating</p>
              </article>
              <article>
                <div className="design-factory-photo design-factory-loaded">
                  <img src="/images/inspection/06-packaging-line-inspection.png" alt="Drinkware packing line" loading="lazy" />
                </div>
                <h3>Assembly &amp; packing</h3><p>Components and packaging</p>
              </article>
            </div>
          </div>
          <div className="design-factory-proof">
            Image requirements: real equipment, actual workshop context, machine or process name, site identification and verified equipment quantity where available.
          </div>
        </div>
      </section>
      <section className="design-factory-section" id="process">
        <div className="design-factory-wrap">
          <div className="design-factory-head">
            <div>
              <div className="design-factory-tag">
                HOW IT IS MADE
              </div>
              <h2>From stainless steel to finished drinkware.</h2>
            </div>
            <p>A representative vacuum-insulated bottle workflow. Exact process and sequence depend on the model and qualified site.</p>
          </div>
          <div className="design-factory-flow-grid">
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/solutions/manufacturing/cup-body-machine-operation.png" alt="Cup body machine in operation" loading="lazy" />
              </div>
              <div className="design-factory-numline">
                <span>01</span><h3>Metal forming</h3>
              </div>
              <p>Stainless steel sheets or tubes are shaped into the inner and outer bodies for the selected design.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/inspection/02-metalworking-inspection.png" alt="Inspection of metalworking operations" loading="lazy" />
              </div>
              <div className="design-factory-numline">
                <span>02</span><h3>Joining &amp; trimming</h3>
              </div>
              <p>Body components are joined and openings or threads are finished to approved dimensions.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/inspection/05-thermal-insulation-performance-test.png" alt="Testing thermal insulation" loading="lazy" />
              </div>
              <div className="design-factory-numline">
                <span>03</span><h3>Vacuum insulation</h3>
              </div>
              <p>For vacuum-insulated models, the double-wall cavity is processed and sealed.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/inspection/03-polishing-inspection.png" alt="Surface polishing inspection" loading="lazy" />
              </div>
              <div className="design-factory-numline">
                <span>04</span><h3>Surface preparation</h3>
              </div>
              <p>Grinding, polishing and cleaning prepare the body for the specified appearance.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/inspection/01-spray-painting-inspection.png" alt="Spray coating operation" loading="lazy" />
              </div>
              <div className="design-factory-numline">
                <span>05</span><h3>Coating &amp; decoration</h3>
              </div>
              <p>Approved color, finish and logo are applied using the specified process.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/inspection/06-packaging-line-inspection.png" alt="Packing line and finished drinkware" loading="lazy" />
              </div>
              <div className="design-factory-numline">
                <span>06</span><h3>Assembly &amp; packaging</h3>
              </div>
              <p>Lids, seals and accessories are assembled; approved packaging is prepared for dispatch.</p>
            </article>
          </div>
          <div className="design-factory-labelrow">
            <span>Representative workflow · Stainless steel vacuum drinkware</span><Link className="design-factory-textlink" href="/oem-odm">Explore customization services</Link>
          </div>
        </div>
      </section>
      <section className="design-factory-section design-factory-dark" id="capacity">
        <div className="design-factory-wrap">
          <div className="design-factory-head">
            <div>
              <div className="design-factory-tag">
                CAPACITY &amp; ORDER READINESS
              </div>
              <h2>Built for repeatable supply.</h2>
            </div>
            <p>We confirm the production slot, stock availability and delivery plan against the exact model, decoration and order quantity.</p>
          </div>
          <div className="design-factory-stats">
            <div className="design-factory-stat">
              <b>~30,000</b><span>Units per day</span><small>Approximate production capacity</small>
            </div>
            <div className="design-factory-stat">
              <b>500K+</b><span>Stock units</span><small>Availability varies by model</small>
            </div>
            <div className="design-factory-stat">
              <b>50 pcs</b><span>Selected stock MOQ</span><small>Subject to model availability</small>
            </div>
            <div className="design-factory-stat">
              <b>100 pcs</b><span>Selected custom MOQ</span><small>Subject to decoration &amp; model</small>
            </div>
          </div>
        </div>
      </section>
      <section className="design-factory-section" id="fulfillment">
        <div className="design-factory-wrap">
          <div className="design-factory-head">
            <div>
              <div className="design-factory-tag">
                PACKING &amp; EXPORT
              </div>
              <h2>Prepared for the next shipment.</h2>
            </div>
            <p>Follow the order from carton preparation to shipment handover.</p>
          </div>
          <div className="design-factory-gallery">
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/solutions/manufacturing/product-box-labeling.png" alt="Product carton labeling" loading="lazy" />
              </div>
              <h3>Packing &amp; carton preparation</h3><p>Unit pack, accessories, cartons and marks are confirmed per order.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/solutions/manufacturing/carton-storage-racks.jpg" alt="Packed cartons in warehouse racks" loading="lazy" />
              </div>
              <h3>Inventory &amp; storage</h3><p>Stock status and warehouse allocation are confirmed by model and date.</p>
            </article>
            <article>
              <div className="design-factory-photo design-factory-loaded">
                <img src="/images/shipping/land-shipping.png" alt="Freight truck representing land transport" loading="lazy" />
              </div>
              <h3>Shipment handover</h3><p>Quantity, inspection status and export documents are reviewed before dispatch.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="design-factory-section design-factory-paper" id="quality-link">
        <div className="design-factory-wrap">
          <div className="design-factory-split">
            <div className="design-factory-photo design-factory-loaded">
              <img src="/images/inspection/05-thermal-insulation-performance-test.png" alt="Drinkware thermal test equipment" loading="lazy" />
            </div>
            <div>
              <div className="design-factory-tag">
                QUALITY AT EVERY STAGE
              </div>
              <h2>Manufacturing is only half the story.</h2><p>Inspection checkpoints are aligned with the approved model, sample and order. Our dedicated Quality &amp; Compliance page explains test scope, inspection methods and supporting documents.</p>
              <div className="design-factory-checks">
                <div className="design-factory-check">
                  <strong>Incoming materials</strong><span>Material and components</span>
                </div>
                <div className="design-factory-check">
                  <strong>In-process inspection</strong><span>Dimensions and finish</span>
                </div>
                <div className="design-factory-check">
                  <strong>Final release</strong><span>Function, pack-out and records</span>
                </div>
              </div>
              <Link className="design-factory-btn" href="/quality">Explore Quality &amp; Compliance</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="design-factory-section" id="responsibility">
        <div className="design-factory-wrap">
          <div className="design-factory-head">
            <div>
              <div className="design-factory-tag">
                RESPONSIBLE MANUFACTURING
              </div>
              <h2>Responsible production, documented.</h2>
            </div>
            <p>Describe site-specific environmental and workplace practices with current supporting records.</p>
          </div>
          <div className="design-factory-cards2">
            <article>
              <h3>Environmental practices</h3><p>Where documented, show wastewater treatment, waste segregation, energy monitoring and material recovery.</p><ul><li>Actual equipment and process photos</li><li>Site-specific environmental records</li></ul>
            </article>
            <article>
              <h3>Workplace &amp; audit evidence</h3><p>Share current, applicable audit documentation by site and scope. Historical records must be identified as historical.</p><ul><li>Site identity and audit date</li><li>Validity and corrective action status, where applicable</li></ul>
            </article>
          </div>
        </div>
      </section>
      <section className="design-factory-section design-factory-paper" id="faq">
        <div className="design-factory-wrap">
          <div className="design-factory-faq">
            <div>
              <div className="design-factory-tag">
                BUYER FAQ
              </div>
              <h2>Planning a factory review?</h2><p>Questions buyers often ask before approving a manufacturing partner.</p>
            </div>
            <div>
              <details open>
                <summary>Where are your drinkware production sites located?</summary><p>Our published contact address is in Yongkang, Zhejiang, China. The qualified production site and scope are confirmed for the selected model and order.</p>
              </details>
              <details >
                <summary>Can I visit the factory?</summary><p>Contact our team to discuss visit availability, relevant production areas and any site access requirements.</p>
              </details>
              <details >
                <summary>Is every product manufactured at the same site?</summary><p>No single-site assumption should be made. Confirm the exact production site and applicable manufacturing scope for each model.</p>
              </details>
              <details >
                <summary>How is production capacity confirmed?</summary><p>Capacity and scheduling are reviewed against model, quantity, decoration, packaging and the requested delivery window.</p>
              </details>
              <details >
                <summary>Can you provide factory and inspection documents?</summary><p>Available records are shared subject to their scope, validity, confidentiality and the requirements of the buyer.</p>
              </details>
            </div>
          </div>
        </div>
      </section>
      <section className="design-factory-section design-factory-quote design-factory-visit" id="visit">
        <div className="design-factory-wrap">
          <div className="design-factory-split">
            <div className="design-factory-photo design-factory-loaded">
              <img src="/images/solutions/manufacturing/factory-campus.jpg" alt="Drinkware manufacturing site exterior" loading="lazy" />
            </div>
            <div>
              <div className="design-factory-tag">
                VISIT &amp; FACTORY REVIEW
              </div>
              <h2>See how your next collection is made.</h2><p>Share your product brief, estimated quantity and target delivery date. Ask for a factory visit, video tour or relevant production documentation, subject to availability and site access.</p>
              <div className="design-factory-actions">
                <a className="design-factory-btn" href="#quote">Discuss Your Order</a><a className="design-factory-btn design-factory-secondary" href="#quote">Request a Visit</a>
              </div>
              <p className="design-factory-note">Published contact address: 181 Yingbin Ave, Xiangzhu Town, Yongkang, Zhejiang 321313, China. Confirm the actual visit location with the team.</p>
            </div>
          </div>
        </div>
      </section>
      <div id="quote">
        <ShippingQuoteSection />
      </div>
    </main>
  );
}
