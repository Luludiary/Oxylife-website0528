import Link from "next/link";
import "./reference-layout.css";

export const metadata = {
  title: "About Us",
  description: "About OXYDIARY, a B2B supplier of stainless steel, plastic, and glass drinkware plus lunch boxes and private-label packaging support.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <main className="reference-about">
      <section className="reference-about-hero">
        <div className="reference-about-hero-copy">
          <div className="reference-about-tag">
            About OxyDiary
          </div>
          <h1>Good products.<br />Better partnerships.</h1><p>We bring together drinkware design, manufacturing coordination and international customer service to help brands build collections with purpose.</p>
          <div className="reference-about-actions">
            <a className="reference-about-btn" href="#team">Meet Our Team</a><a className="reference-about-btn reference-about-alt" href="#story">Explore Our Story</a>
          </div>
        </div>
        <div className="reference-about-photo reference-about-loaded">
          <img src="/images/heroes/about-manufacturer-story-v1.png" alt="Drinkware development and sample review in a manufacturing workshop" fetchPriority="high" />
        </div>
      </section>
      <div className="reference-about-anchors">
        <div className="reference-about-wrap">
          <a href="#story">Our Story</a><a href="#locations">Our Locations</a><a href="#team">Our People</a><a href="#values">Our Values</a><a href="#connect">Connect With Us</a>
        </div>
      </div>
      <section className="reference-about-section" id="story">
        <div className="reference-about-wrap">
          <div className="reference-about-intro">
            <div>
              <div className="reference-about-tag">
                Who we are
              </div>
              <h2>Drinkware is our focus.<br />Partnership is our approach.</h2>
            </div>
            <div>
              <p>OxyDiary is a China-based B2B drinkware business focused on stainless steel insulated bottles, tumblers and coffee cups, supported by selected plastic and glass drinkware and lunch boxes.</p><p>From product selection to custom development, we connect customer requirements with manufacturing, inspection and export services. Our approach is to build a clear understanding of each project and work toward a product that fits its market.</p>
            </div>
          </div>
          <div className="reference-about-facts">
            <div className="reference-about-fact">
              <h3>Drinkware</h3><p>Our core product expertise</p>
            </div>
            <div className="reference-about-fact">
              <h3>Yongkang + Shanghai</h3><p>Manufacturing coordination and customer service</p>
            </div>
            <div className="reference-about-fact">
              <h3>Global B2B</h3><p>Brands, distributors and retail programs</p>
            </div>
          </div>
        </div>
      </section>
      <section className="reference-about-section reference-about-paper" id="locations">
        <div className="reference-about-wrap">
          <div className="reference-about-head">
            <div>
              <div className="reference-about-tag">
                Our locations
              </div>
              <h2>Two locations. One shared purpose.</h2>
            </div>
            <p>Connecting manufacturing knowledge with market understanding and responsive customer communication.</p>
          </div>
          <div className="reference-about-two">
            <article className="reference-about-tile">
              <div className="reference-about-photo reference-about-wide reference-about-loaded">
                <img src="/images/solutions/manufacturing/factory-campus.jpg" alt="Exterior of the drinkware manufacturing campus" loading="lazy" />
              </div>
              <h3>Yongkang, Zhejiang</h3><p>Manufacturing coordination, product sampling, production planning and quality follow-up.</p><Link className="reference-about-arrow" href="/factory">Explore manufacturing capabilities →</Link>
            </article>
            <article className="reference-about-tile">
              <div className="reference-about-photo reference-about-wide reference-about-loaded">
                <img src="/images/contact-team-photo.png" alt="People in an office reception with the OxyDiary brand on the wall" loading="lazy" />
              </div>
              <h3>Shanghai, China</h3><p>International customer communication, project coordination and market-focused product support.</p><Link className="reference-about-arrow" href="/contact">Connect with our sales team →</Link>
            </article>
          </div>
          <p className="reference-about-meta">Yongkang contact address: 181 Yingbin Avenue, Xiangzhu Town, Yongkang, Zhejiang 321313, P.R. China.</p>
        </div>
      </section>
      <section className="reference-about-section" id="team">
        <div className="reference-about-wrap">
          <div className="reference-about-head">
            <div>
              <div className="reference-about-tag">
                Our people
              </div>
              <h2>The people behind every project.</h2>
            </div>
            <p>Good collaboration starts with people who understand the product, the process and the customer's business.</p>
          </div>
          <div className="reference-about-three">
            <article className="reference-about-tile">
              <div className="reference-about-photo reference-about-loaded">
                <img src="/images/solutions/private-label-design.png" alt="Drinkware prototypes, lid options and color swatches for sample review" loading="lazy" />
              </div>
              <h3>Product &amp; Development</h3><p>Understand the brief, explore options and coordinate the approved product specifications.</p>
            </article>
            <article className="reference-about-tile">
              <div className="reference-about-photo reference-about-loaded">
                <img src="/images/solutions/manufacturing/cup-body-machine-operation.png" alt="Cup body processing equipment in operation" loading="lazy" />
              </div>
              <h3>Manufacturing &amp; Quality</h3><p>Connect production requirements with inspection plans and agreed product standards.</p>
            </article>
            <article className="reference-about-tile">
              <div className="reference-about-photo reference-about-loaded">
                <img src="/images/contact-team-photo.png" alt="OxyDiary customer support team image" loading="lazy" />
              </div>
              <h3>Sales &amp; Customer Support</h3><p>Keep project communication, order milestones and customer expectations aligned.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="reference-about-section reference-about-dark" id="values">
        <div className="reference-about-wrap">
          <div className="reference-about-head">
            <div>
              <div className="reference-about-tag">
                How we work
              </div>
              <h2>Built on practical values.</h2>
            </div>
            <p>Three principles guide product development and long-term customer relationships.</p>
          </div>
          <div className="reference-about-three">
            <article className="reference-about-rule">
              <h3>Design with purpose</h3><p>Consider function, appearance and the market before proposing a product.</p>
            </article>
            <article className="reference-about-rule">
              <h3>Communicate with clarity</h3><p>Align specifications, expectations and changes before moving to the next stage.</p>
            </article>
            <article className="reference-about-rule">
              <h3>Build for the long term</h3><p>Focus on repeatable quality, transparent cooperation and lasting customer relationships.</p>
            </article>
          </div>
        </div>
      </section>
      <section className="reference-about-section">
        <div className="reference-about-wrap reference-about-split">
          <div className="reference-about-photo reference-about-loaded">
            <img src="/images/solutions/retail-drinkware-collection.png" alt="Coordinated bottles, mugs, tumblers and retail packaging" loading="lazy" />
          </div>
          <div>
            <div className="reference-about-tag">
              Our brand philosophy
            </div>
            <h2>Thoughtful drinkware for everyday life.</h2><p>We believe drinkware can combine practical functionality, distinctive design and a brand's own identity. From everyday essentials to creative collections, the goal is to offer products that make sense for the people who use them and the businesses that sell them.</p><Link className="reference-about-arrow" href="/products">Discover our collections →</Link>
          </div>
        </div>
      </section>
      <section className="reference-about-section reference-about-paper">
        <div className="reference-about-wrap">
          <div className="reference-about-head">
            <div>
              <div className="reference-about-tag">
                Explore our capabilities
              </div>
              <h2>See how we bring ideas to life.</h2>
            </div>
            <p>Learn more about the people, processes and product evidence behind your next project.</p>
          </div>
          <div className="reference-about-path">
            <Link href="/oem-odm"><h3>Product Development →</h3><p>Custom designs, colors, structures and branding.</p></Link><Link href="/factory"><h3>Manufacturing →</h3><p>Production capabilities and order readiness.</p></Link><Link href="/quality"><h3>Quality &amp; Compliance →</h3><p>Inspection, testing and product-specific evidence.</p></Link>
          </div>
        </div>
      </section>
      <section className="reference-about-section" id="company">
        <div className="reference-about-wrap reference-about-intro">
          <div>
            <div className="reference-about-tag">
              Company information
            </div>
            <h2>Know who you<br />are working with.</h2><p style={{ marginTop: 18 }}>Clear company details help buyers verify the right business and contact the right team.</p>
          </div>
          <div>
            <div className="reference-about-detail">
              <strong>Brand</strong><span>OxyDiary</span>
            </div>
            <div className="reference-about-detail">
              <strong>Core business</strong><span>B2B drinkware development, sourcing and manufacturing coordination</span>
            </div>
            <div className="reference-about-detail">
              <strong>Location</strong><span>Yongkang, Zhejiang · Shanghai, China</span>
            </div>
            <div className="reference-about-detail">
              <strong>Contact</strong><span><a href="mailto:shservice@oxylifediary.com">shservice@oxylifediary.com</a></span>
            </div>
          </div>
        </div>
      </section>
      <section className="reference-about-cta" id="connect">
        <div className="reference-about-wrap">
          <div>
            <div className="reference-about-tag">
              Start a conversation
            </div>
            <h2>Let's build something together.</h2><p>Tell us about your business, your customers and the collection you want to create.</p>
          </div>
          <div className="reference-about-actions">
            <Link className="reference-about-btn" href="/contact">Contact Our Team</Link><a className="reference-about-btn reference-about-alt" href="mailto:shservice@oxylifediary.com">Email Us</a>
          </div>
        </div>
      </section>
    </main>
  );
}
