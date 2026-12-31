import Image from "next/image";
import { generatedCoffeeProducts } from "./products/[slug]/generatedCoffeeProducts";
import { waterProducts } from "./products/[slug]/waterProducts";
import { sportsProducts } from "./products/[slug]/sportsProducts";
import { kidsProducts } from "./products/[slug]/kidsProducts";
import { glassProducts } from "./products/[slug]/glassProducts";
import { SingleProductCover } from "./products/[slug]/SingleProductCover";
import { singleProductCovers } from "./products/[slug]/singleProductCovers";
import Link from "next/link";
import { InquirySection } from "./components/InquirySection";
import Customization from "./components/HomeCustomization";
import HomeHeroVideo from "./components/HomeHeroVideo";
import HomeScrollMotion from "./components/HomeScrollMotion";
import HomeNewSections from "./components/HomeNewSections";
import HomePartners from "./components/HomePartners";
import HomeQuality from "./components/HomeQuality";
import { bestSellers, newArrivals } from "./products/product-collections";

export const metadata = {
  title: "Custom Stainless Steel Drinkware Manufacturer",
  description: "Explore private-label coffee cups, tumblers and bottles from OxyDiary. Compare models, customize colors and packaging, and request a wholesale quote.",
};

const sportsSlug = "push-button-insulated-sports-bottle-sp261210";
const categories = [
  ["Coffee Cups", "coffee-cups", generatedCoffeeProducts["450ml-insulated-coffee-mug-with-handle"]],
  ["Tumblers", "tumblers", generatedCoffeeProducts["32oz-slim-handle-straw-tumbler-tb261202"]],
  ["Water Bottles", "water-bottles", waterProducts["500ml-glossy-ombre-insulated-water-bottle-wb261202"]],
  ["Sports Bottles", "sports-bottles", sportsProducts[sportsSlug], singleProductCovers[sportsSlug]],
  ["Kids Bottles", "kids-bottles", kidsProducts["300ml-animal-cap-insulated-kids-water-bottle-kb261203"]],
  ["Glass Drinkware", "glass-drinkware", glassProducts["20oz-bear-borosilicate-glass-cup-gc261201"]],
];

const categoryImageSizes = "(max-width: 760px) 45vw, 30vw";

const highlights = [
  ["16+", "Years in drinkware"],
  ["30,000", "Daily production capacity"],
  ["500,000+", "Units in ready stock"],
  ["60+", "Countries served"],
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
        <HomeHeroVideo />
      </section>

      <HomeScrollMotion />
      <section className="od-stats" aria-label="Manufacturing at a glance">
        <div className="od-wrap"><dl>
          {highlights.map(([number, text]) => <div className="od-metric" key={text}><dt>{text}</dt><dd aria-label={number}>
            <span className="od-count" aria-hidden="true">
              {[...number].map((digit, index) => /[0-9]/.test(digit) ? (
                <span className="od-count-digit" key={index} style={{ "--digit": digit, "--digit-delay": (index * 65) + "ms" }}>
                  <span className="od-count-reel">
                    {Array.from({ length: Number(digit) + 1 }, (_, value) => <span key={value}>{value}</span>)}
                  </span>
                </span>
              ) : <span key={index}>{digit}</span>)}
            </span>
          </dd></div>)}
        </dl></div>
      </section>

      <section className="od-wrap od-section od-product-range" id="products">
        <Heading label="Product range" title="Find your next collection." href="/products" action="View all products" />
        <div className="od-categories" id="categoryGrid">
          {categories.map(([name, slug, product, cover]) => (
            <Link key={slug} className="od-category" href={"/products/" + slug}>
              <div className="od-cover">
                <div className="od-category-primary">
                  {cover ? <SingleProductCover cover={cover} /> : (
                    <Image src={product.image} alt={product.imageMetadata?.[product.image]?.alt || product.title}
                      width={600} height={600} sizes={categoryImageSizes} />
                  )}
                </div>
                <Image className="od-category-scene" src={product.applicationImage} alt=""
                  width={960} height={720} sizes={categoryImageSizes} />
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

      <HomeNewSections
        arrivals={newArrivals.products}
        bestSellers={bestSellers.products.filter((product) => !newArrivals.products.some((arrival) => arrival.sku === product.sku))}
      />

      <section className="od-custom od-section" id="customization">
        <div className="od-wrap">
          <Customization />
        </div>
      </section>

      <HomePartners />

      <section className="od-factory" id="factory">
        <div className="od-cover od-factory-media">
          <video
            aria-label="OxyDiary drinkware production"
            poster="/images/home/oxydiary-drinkware-production-poster-07.webp"
            controls
            playsInline
            preload="none"
          >
            <source src="/videos/oxydiary-drinkware-production.mp4" type="video/mp4" />
          </video>
        </div>
            <div className="od-factory-copy">
              <div className="od-kicker">Manufacturing capabilities</div>
              <h2>From prototype to production.</h2>
              <p>Start with an existing model or develop a new body and lid. The Yongkang factory handles metal forming, finishing, assembly and inspection, with export support from Shanghai.</p>
          <Link className="od-btn od-light" href="/factory">Inside the factory</Link>
          <Action href="/about">About OxyDiary</Action>
        </div>
      </section>

      <HomeQuality />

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
      <InquirySection id="quote" eyebrow="Start your project" title="Let’s create something for your brand.">
        <p>Tell us what you’re looking for and we’ll help you choose the right drinkware for your business. We will reply within 24 hours.</p>
        <div className="od-quote-links">
          <details>
            <summary className="od-quote-link">Reliable export delivery +</summary>
            <p>We support ocean freight, land transport, air freight, and global delivery coordination for wholesale and promotional orders.</p>
          </details>
          <Link href="/contact" className="od-quote-link">Contact us</Link>
        </div>
      </InquirySection>
    </main>
  );
}