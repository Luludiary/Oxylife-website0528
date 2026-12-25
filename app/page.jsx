import Link from "next/link";
import { QuoteForm } from "./components/QuoteForm";
import Customization from "./components/HomeCustomization";

export const metadata = {
  title: "Custom Stainless Steel Drinkware Manufacturer",
  description: "Explore private-label coffee cups, tumblers and bottles from OxyDiary. Compare models, customize colors and packaging, and request a wholesale quote.",
};

const featured = [
  ["coffee", "cf261009-waisted-coffee-tumbler", "20oz-waisted-insulated-tumbler", "Cream 20 oz waisted coffee tumbler", "CF261009"],
  ["sport", "sp261208-insulated-sports-bottle", "46oz-insulated-carry-handle-sports-bottle-sp261208", "Green 46 oz sports bottle with carry handle", "SP261208"],
  ["straw", "tb261203-dual-drink-tumbler", "900ml-dual-drink-open-handle-tumbler-tb261203", "Ivory 900 ml dual-drink tumbler with coral handle", "TB261203"],
  ["mug", "cf261014-espresso-mug", "4oz-ceramic-lined-espresso-mug-with-slider-lid-cf261014", "Sage 4 oz ceramic-lined espresso mug", "CF261014"],
];

const categories = [
  ["Coffee Cups", "coffee-cups", "cf261009-waisted-coffee-tumbler", "Cream coffee cup with a contoured waist", 76],
  ["Tumblers", "tumblers", "tb261205-navy-tumbler", "Glossy navy handled tumbler with a bent straw", 94],
  ["Water Bottles", "water-bottles", "wb261206-insulated-water-bottle", "Pistachio bottle with an aqua cap", 100],
  ["Sports Bottles", "sports-bottles", "sp261209-sports-bottle", "Navy sports bottle with a carry loop", 82],
  ["Kids Bottles", "kids-bottles", "kb261201-duck-bottle", "Yellow kids bottle with a duck cap", 85],
  ["Glass Drinkware", "glass-drinkware", "/images/products/alibaba-bulk/16oz-frosted-tumbler-8009-1.avif", "Frosted glass tumblers with bamboo lids", 100],
];

const highlights = [
  ["16+", "Years in drinkware"],
  ["~30,000", "Daily production capacity"],
  ["500,000+", "Units in ready stock"],
  ["60+", "Countries served"],
];

const collections = [
  ["New arrivals", "Explore new models", "new", "kb261206/kb261206-kids-drinkware-picnic-lifestyle.webp", "A lavender rabbit-ear bottle at a family picnic"],
  ["Best sellers", "Browse popular styles", "popular", "sp261208/sp261208-outdoor-track-training-lifestyle.webp", "A green insulated sports bottle beside a runner on the track"],
  ["New design series", "Discover new finishes", "design", "tb261208/tb261208-pearlescent-tumbler-creative-studio-lifestyle.webp", "A lavender and mint tumbler on a studio worktable"],
];

const solutions = [
  ["Brands & private label", "Choose a body and lid, match your brand colors and approve a decorated sample.", "brands-private-label", "private-label", "Drinkware samples, lid options and color swatches"],
  ["Wholesale", "Plan quantities by model and color, with carton specifications for repeat orders.", "wholesale", "wholesale", "Bottles and tumblers beside cartons in a warehouse"],
  ["Corporate gifts", "Pair a logo tumbler with a printed card and a gift box made for the occasion.", "corporate-gifts", "gift-set", "A branded bottle and tumbler in a ribboned gift set"],
  ["Retail & e-commerce", "Build a shelf-ready range with coordinated packaging, labels and inserts.", "retail", "retail", "A retail display of color-coordinated bottles and boxes"],
];

const stories = [
  ["Space Beans", "Café merchandise", "One astronaut emblem ties together three colors of coffee tumbler.", "space-beans", "Red, black and white Space Beans tumblers on a café counter"],
  ["UJIGAMI", "Trade show drinkware", "Signature blue bottles carry the booth’s wave motif beyond the exhibition floor.", "ujigami", "Blue UJIGAMI bottles with silver clips and wave graphics"],
  ["NOVA", "Customer gifts", "A custom blue tumbler, matching box and referral card make a thank-you gift for customers.", "nova-customer-gifts", "NOVA tumblers, gift boxes and printed customer cards"],
];

const guides = [
  ["Materials", "201, 304 or 316 stainless steel?", "201-vs-304-vs-316-stainless-steel"],
  ["Manufacturing", "How vacuum bottles are made", "stainless-steel-vacuum-bottle-manufacturing"],
  ["Customization", "Surface finishes and logo techniques", "stainless-steel-water-bottle-surface-finishes"],
];

const questions = [
  ["What is the minimum order quantity?", "Minimums vary by model and decoration. For example, the CF261009 coffee tumbler starts at 200 pieces. Custom colors and printed packaging each start at 500 pieces."],
  ["Can I add my own logo and packaging?", "Yes. Send your artwork and preferred logo size to compare laser engraving, screen printing and UV printing. A custom box, insert or gift card can complete the set."],
  ["Can I review a sample before production?", "Yes. Review the finish, lid and logo placement by video or request a physical sample by air. The approved sample guides the production run."],
  ["Which food-contact test reports are available?", "Reports depend on the materials and destination market. Include the model, sales country and any retailer testing requirements in your inquiry so the quotation covers the right checks."],
];

function Action({ href, children, primary = false }) {
  return <Link className={primary ? "od-btn" : "od-link"} href={href}>{children}</Link>;
}

function Heading({ label, title, href, action }) {
  return <div className="od-section-head">
    <div><div className="od-kicker">{label}</div><h2>{title}</h2></div>
    <Action href={href}>{action}</Action>
  </div>;
}

export default function HomePage() {
  return (
    <main className="od-main">
      <section className="od-hero" aria-labelledby="home-title">
        <div className="od-wrap"><div className="od-hero-copy">
          <div className="od-kicker">OEM &amp; ODM · Private label</div>
          <h1 id="home-title">Custom drinkware, <br /><em>made for your brand.</em></h1>
          <p>Stainless steel cups, tumblers and bottles, customized from the first color sample to the final retail box.</p>
          <div className="od-actions">
            <Action href="/products" primary>Explore products</Action>
            <Action href="#quote">Start your project</Action>
          </div>
        </div></div>
        <div className="od-hero-art" role="group" aria-label="Featured products">
          {featured.map(([style, image, slug, alt, sku]) => (
                <Link key={sku} className={"od-piece od-" + style} href={"/products/" + slug} aria-label={alt + " · " + sku}>
                  <img src={"/images/home/" + image + ".webp"} alt={alt} fetchPriority="high" />
                  <span aria-hidden="true">{sku}</span>
                </Link>
              ))}
        </div>
        <div className="od-hero-caption">OxyDiary collection</div>
      </section>

      <section className="od-stats" aria-label="Manufacturing at a glance">
        <div className="od-wrap"><dl>
          {highlights.map(([number, text]) => <div className="od-metric" key={text}><dt>{text}</dt><dd>{number}</dd></div>)}
        </dl></div>
      </section>

      <section className="od-wrap od-section" id="products">
        <Heading label="Product range" title="Find your next collection." href="/products" action="View all products" />
        <div className="od-categories" id="categoryGrid">
          {categories.map(([name, slug, image, alt, scale]) => (
            <Link key={slug} className="od-category" href={"/products/" + slug}>
              <div className="od-cover">
                <img src={image.startsWith("/") ? image : "/images/home/" + image + ".webp"} alt={alt} style={{height: scale + "%"}} loading="lazy" />
              </div>
              <div className="od-caption"><h3>{name}</h3></div>
            </Link>
          ))}
        </div>
        <div className="od-other">
          <span>Also available</span>
          <Link href="/products/smart-bottles">Smart bottles</Link>
          <Link href="/products/plastic-drinkware">Plastic drinkware</Link>
          <Link href="/products/lunch-boxes">Lunch boxes</Link>
        </div>
      </section>

      <section className="od-collections od-section">
        <div className="od-wrap">
          <Heading label="Product inspiration" title="Explore the collections." href="/products" action="All collections" />
          <div className="od-collection-grid">
            {collections.map(([title, text, slug, image, alt]) => (
              <Link className="od-tile od-cover" href={"/products#" + slug} key={slug}>
                <img src={"/images/products/" + image} alt={alt} loading="lazy" />
                <div className="od-tile-content"><div><h3>{title}</h3>{slug === "new" && <p>{text}</p>}</div></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="od-section od-wrap od-solution-layout" id="solutions">
        <Link href="/solutions" className="od-cover od-solution-visual">
          <img src="/images/solutions/drinkware-business-solutions-hero.png" alt="Drinkware collections for business buyers" loading="lazy" />
        </Link>
        <div className="od-solution-copy">
          <div className="od-kicker">Who we help</div>
          <h2>Made for your business.</h2>
          <p>From a signature collection to a recurring wholesale program, build a drinkware range around your customers.</p>
          {solutions.map(([name, text, slug, image, alt]) => (
            <Link className="od-solution-item" key={slug} href={"/solutions/" + slug}>
              <img src={"/images/home/" + image + ".webp"} alt={alt} loading="lazy" />
              <div><h3>{name}</h3><p>{text}</p></div>
            </Link>
          ))}
          <Action href="/solutions">Explore all solutions</Action>
        </div>
      </section>

      <section className="od-section od-stories">
        <div className="od-wrap">
          <Heading label="Project stories" title="Drinkware in the real world." href="/project-stories" action="View all projects" />
          <div className="od-story-grid">
            {stories.map(([name, label, text, slug, alt]) => (
              <Link key={slug} href={"/project-stories/" + slug}>
                <div className="od-cover"><img src={"/images/project-stories/" + slug + "/" + slug + "-editorial-product-scene-v2.webp"} loading="lazy" alt={alt} /></div>
                <div className="od-story-category">{label}</div><h3>{name}</h3><p>{text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="od-custom od-section" id="customization">
        <div className="od-wrap">
          <Customization />
          <ol className="od-process">
              <li className="od-step"><h3>Share your brief</h3><p>Model, quantity and destination</p></li>
              <li className="od-step"><h3>Refine the design</h3><p>Colors, components and artwork</p></li>
              <li className="od-step"><h3>Approve a sample</h3><p>Finish, logo placement and fit</p></li>
              <li className="od-step"><h3>Produce and ship</h3><p>Inspection, packing and export</p></li>
            </ol>
        </div>
      </section>

      <section className="od-factory" id="factory">
        <div className="od-cover"><img src="/images/home/production-line.webp" loading="lazy" alt="Stainless steel drinkware production equipment on the factory floor" /></div>
            <div className="od-factory-copy">
              <div className="od-kicker">Manufacturing capabilities</div>
              <h2>From prototype to production.</h2>
              <p>Start with an existing model or develop a new body and lid. The Yongkang factory handles metal forming, finishing, assembly and inspection, with export support from Shanghai.</p>
          <Link className="od-btn od-light" href="/factory">Inside the factory</Link>
          <Action href="/about">About OxyDiary</Action>
        </div>
      </section>

      <section className="od-section od-wrap od-quality">
        <div>
          <div className="od-kicker">Quality &amp; compliance</div>
          <h2>Quality, in every detail.</h2>
          <p>A color sample sets the standard for the whole batch. Inspection covers materials and components, surface finish, lid function, thermal performance and final packing.</p>
            <Action href="/quality">Explore quality checks</Action>
        </div>
        <Link className="od-cover" href="/quality"><img src="/images/home/quality-inspection.webp" loading="lazy" alt="Two coral bottle finishes compared under inspection lighting" /></Link>
      </section>

      <section className="od-resources od-section">
        <div className="od-wrap od-resource-layout">
          <div className="od-resource-list">
            <div className="od-kicker">Buyer resources</div>
            <h2>Sourcing guides.</h2>
            {guides.map(([, title, slug]) => <Link href={"/resources/" + slug} key={slug}>{title}</Link>)}
            <div><Action href="/resources">All resources</Action></div>
          </div>
          <div className="od-faq" id="questions">
            <div className="od-kicker">Frequently asked questions</div>
            <h2>Your first order.</h2>
            {questions.map(([question, answer]) => (
              <details key={question}><summary>{question}</summary><p>{answer}</p></details>
            ))}
            <Action href="/faq">All FAQs</Action>
          </div>
        </div>
      </section>
      <section className="od-quote od-section" id="quote">
        <div className="od-wrap od-quote-grid">
          <div className="od-quote-copy">
            <div className="od-kicker">Start your project</div>
            <h2>Let’s create something for your brand.</h2>
            <p>Tell us what you’re looking for and we’ll help you choose the right drinkware for your business. We will reply within 24 hours.</p>
            <div className="od-actions">
              <details><summary className="od-link">Reliable export delivery +</summary>
                <p>We support ocean freight, land transport, air freight, and global delivery coordination for wholesale and promotional orders.</p>
              </details>
              <Action href="/contact">Contact us</Action>
            </div>
          </div>
          <QuoteForm home />
        </div>
      </section>
    </main>
  );
}