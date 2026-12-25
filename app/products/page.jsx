import Link from "next/link";
import { ShippingQuoteSection } from "../components/Sections";
import { DiscoverCatalog } from "./DiscoverCatalog";
import "./reference-layout.css";

export const metadata = {
  title: "Custom Drinkware & Lunch Boxes",
  description:
    "Custom stainless steel, plastic, and glass drinkware plus lunch boxes for B2B buyers. Compare verified models, materials, capacities, customization, and compliance scope.",
  alternates: { canonical: "/products" },
};

export default function Page() {
  return (
    <main className="design-products" id="top">
      <section className="design-products-hero">
        <div className="design-products-hero-copy">
          <div className="design-products-tag">
            Product inspiration · Custom drinkware collections
          </div>
          <h1>Discover our<br /><em>collections.</em></h1><p>Explore thoughtfully designed drinkware, from everyday essentials to distinctive new concepts. Find the right products for your brand, retail range or next business opportunity.</p>
          <div className="design-products-actions">
            <a className="design-products-btn" href="/products/coffee-cups">Explore coffee cups</a><a className="design-products-btn design-products-alt" href="#categories">Browse by Category</a>
          </div>
        </div>
        <div className="design-products-photo design-products-loaded">
          <img src="/images/solutions/drinkware-business-solutions-hero.png" alt="Terracotta, cream and sage drinkware collection" fetchPriority="high" />
        </div>
      </section>
      <nav className="design-products-anchors" aria-label="Collections">
        <div className="design-products-wrap">
          <a href="#categories">Categories</a><a href="#new">New arrivals</a><a href="#popular">Best sellers</a><a href="#design">New design series</a>
        </div>
      </nav>
      <section className="design-products-section design-products-categories design-products-jump" id="categories">
        <div className="design-products-wrap">
          <div className="design-products-head">
            <div>
              <div className="design-products-tag">
                Browse by category
              </div>
              <h2>Find the right product.</h2><p>Explore our core stainless steel drinkware categories and selected complementary products.</p>
            </div>
          </div>
          <div className="design-products-six">
            <Link className="design-products-tile" href="/products/coffee-cups">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/category-coffee-cups-quote-update.png" alt="Coffee Cups" loading="lazy" />
            </div>
            <h3>Coffee Cups</h3></Link><Link className="design-products-tile" href="/products/tumblers">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/category-tumblers.png" alt="Tumblers" loading="lazy" />
            </div>
            <h3>Tumblers</h3></Link><Link className="design-products-tile" href="/products/water-bottles">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/category-water-bottles.png" alt="Water Bottles" loading="lazy" />
            </div>
            <h3>Water Bottles</h3></Link><Link className="design-products-tile" href="/products/sports-bottles">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/category-sports-bottles.png" alt="Sports Bottles" loading="lazy" />
            </div>
            <h3>Sports Bottles</h3></Link><Link className="design-products-tile" href="/products/kids-bottles">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/category-kids-bottles.png" alt="Kids Bottles" loading="lazy" />
            </div>
            <h3>Kids Bottles</h3></Link><Link className="design-products-tile" href="/products/glass-drinkware">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/alibaba-bulk/16oz-frosted-tumbler-8009-1.avif" alt="Glass Drinkware" loading="lazy" />
            </div>
            <h3>Glass Drinkware</h3></Link>
          </div>
          <div className="design-products-others">
            <Link className="design-products-tile" href="/products/smart-bottles">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/category-smart-bottles.png" alt="Smart Bottles" loading="lazy" />
            </div>
            <h3>Smart Bottles</h3></Link>
            <Link className="design-products-tile" href="/products/plastic-drinkware">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/alibaba-bulk/sports-bottle-7648-1.avif" alt="Plastic Drinkware" loading="lazy" />
            </div>
            <h3>Plastic Drinkware</h3></Link><Link className="design-products-tile" href="/products/lunch-boxes">
            <div className="design-products-photo design-products-square design-products-loaded">
              <img src="/images/products/lunch-boxes/pp-lunch-box-1.avif" alt="Lunch Boxes" loading="lazy" />
            </div>
            <h3>Lunch Boxes</h3></Link>
          </div>
        </div>
      </section>
      <section className="design-products-section design-products-jump" id="new">
        <div className="design-products-wrap">
          <div className="design-products-head">
            <div>
              <div className="design-products-tag">
                New arrivals
              </div>
              <h2>Fresh ideas for your next collection.</h2><p>Discover new directions in drinkware design, color and functionality, curated for B2B sourcing.</p>
            </div>
            <a className="design-products-arrow" href="#categories">Browse product categories</a>
          </div>
          <div className="design-products-newgrid">
            <div className="design-products-editorial">
              <div className="design-products-photo design-products-loaded">
                <img src="/images/solutions/retail-drinkware-collection.png" alt="Coordinated drinkware and retail packaging" loading="lazy" />
              </div>
              <div className="design-products-editorial-copy">
                <div className="design-products-tag">
                  Collection spotlight
                </div>
                <h3>Everyday, reimagined.</h3><p>Fresh shapes and versatile palettes for your next range.</p>
              </div>
            </div>
            <div className="design-products-newitems">
              <Link className="design-products-tile" href="/products/coffee-cups">
              <div className="design-products-photo design-products-square design-products-loaded">
                <img src="/images/products/category-coffee-cups.png" alt="Compact coffee cups" loading="lazy" />
              </div>
              <h3>Compact Coffee Cups</h3><p>Compact formats · Brand customization</p></Link><Link className="design-products-tile" href="/products/sports-bottles">
              <div className="design-products-photo design-products-square design-products-loaded">
                <img src="/images/products/category-sports-bottles.png" alt="Sports bottles" loading="lazy" />
              </div>
              <h3>Sports Bottles</h3><p>Active lifestyle · Functional lids</p></Link><Link className="design-products-tile" href="/products/tumblers">
              <div className="design-products-photo design-products-square design-products-loaded">
                <img src="/images/products/category-tumblers.png" alt="Everyday tumblers" loading="lazy" />
              </div>
              <h3>Everyday Tumblers</h3><p>Daily use · Color and logo options</p></Link><Link className="design-products-tile" href="/products/kids-bottles">
              <div className="design-products-photo design-products-square design-products-loaded">
                <img src="/images/products/category-kids-bottles.png" alt="Kids drinkware" loading="lazy" />
              </div>
              <h3>Kids Drinkware</h3><p>Playful palettes · Model-specific features</p></Link>
            </div>
          </div>
        </div>
      </section>
      <section className="design-products-section design-products-popular design-products-jump" id="popular">
        <div className="design-products-wrap">
          <div className="design-products-head">
            <div>
              <div className="design-products-tag">
                Best Sellers
              </div>
              <h2>Everyday styles, lasting appeal.</h2><p>Explore versatile formats for retail collections, brand programs and wholesale assortments.</p>
            </div>
            <a className="design-products-arrow" href="#categories">Browse all categories</a>
          </div>
          <div className="design-products-four">
            <Link className="design-products-tile" href="/products/coffee-cups">
            <div className="design-products-photo design-products-portrait design-products-loaded">
              <img src="/images/products/category-coffee-cups.png" alt="Coffee cups" loading="lazy" />
            </div>
            <h3>Coffee Cups</h3><p>Explore formats and branding options</p></Link><Link className="design-products-tile" href="/products/tumblers">
            <div className="design-products-photo design-products-portrait design-products-loaded">
              <img src="/images/products/category-tumblers.png" alt="Tumblers" loading="lazy" />
            </div>
            <h3>Tumblers</h3><p>Explore formats and branding options</p></Link><Link className="design-products-tile" href="/products/sports-bottles">
            <div className="design-products-photo design-products-portrait design-products-loaded">
              <img src="/images/products/category-sports-bottles.png" alt="Sports bottles" loading="lazy" />
            </div>
            <h3>Sports Bottles</h3><p>Explore formats and branding options</p></Link><Link className="design-products-tile" href="/products/water-bottles">
            <div className="design-products-photo design-products-portrait design-products-loaded">
              <img src="/images/products/category-water-bottles.png" alt="Water bottles" loading="lazy" />
            </div>
            <h3>Water Bottles</h3><p>Explore formats and branding options</p></Link>
          </div>
        </div>
      </section>
      <section className="design-products-section design-products-jump" id="design">
        <div className="design-products-wrap">
          <div className="design-products-head">
            <div>
              <div className="design-products-tag">
                New design series
              </div>
              <h2>Designed to stand out.</h2><p>Explore design directions that help brands build a collection with its own identity.</p>
            </div>
          </div>
          <div className="design-products-three design-products-series">
            <article>
              <div className="design-products-photo design-products-portrait design-products-loaded">
                <img src="/images/project-stories/christmas-bear-straw-cups-custom-holiday-gift-boxes.webp" alt="Bear-shaped cups and matching gift boxes" loading="lazy" />
              </div>
              <h3>Creative Shapes</h3><p>Character-led drinkware, imaginative forms and distinctive gift concepts.</p><Link className="design-products-arrow" href="/products/glass-drinkware">Explore glass drinkware</Link>
            </article>
            <article>
              <div className="design-products-photo design-products-portrait design-products-loaded">
                <img src="/images/products/cf261004/cf261004-custom-color-coffee-cup-gift-collection.png" alt="Compact coffee cups in a coordinated gift collection" loading="lazy" />
              </div>
              <h3>Compact Living</h3><p>Thoughtful proportions and everyday designs for cafés, travel and retail.</p><Link className="design-products-arrow" href="/products/coffee-cups">Explore coffee cups</Link>
            </article>
            <article>
              <div className="design-products-photo design-products-portrait design-products-loaded">
                <img src="/images/solutions/wholesale-sage-yellow-drinkware.png" alt="Drinkware with carry handles, straws and different lid designs" loading="lazy" />
              </div>
              <h3>Functional Design</h3><p>Purpose-led shapes, lid concepts and practical accessories for active lifestyles.</p><Link className="design-products-arrow" href="/products/sports-bottles">Explore sports bottles</Link>
            </article>
          </div>
        </div>
      </section>
      <section className="design-products-section">
        <div className="design-products-wrap design-products-customgrid">
          <div className="design-products-photo design-products-loaded">
            <img src="/images/solutions/private-label-design.png" alt="Custom drinkware colors, parts and packaging" loading="lazy" />
          </div>
          <div>
            <div className="design-products-tag">
              Made for your brand
            </div>
            <h2>Make it your own.</h2><p>Explore colors, finishes, lids, logos and retail packaging. Customization options and availability are confirmed for each selected model.</p><Link className="design-products-btn" href="/oem-odm">Explore OEM/ODM Services</Link>
          </div>
        </div>
      </section>
      <DiscoverCatalog />
      <section className="design-products-cta">
        <div className="design-products-wrap">
          <div>
            <div className="design-products-tag">
              Product sourcing
            </div>
            <h2>Find your next collection.</h2><p>Tell us about your target market, customers and product requirements. Let's explore the right drinkware options for your business.</p>
          </div>
          <div className="design-products-actions">
            <a className="design-products-btn" href="#quote">Request Product Recommendations</a><a className="design-products-btn design-products-alt" href="#quote">Request a Catalog</a>
          </div>
        </div>
      </section>
      <div id="quote">
        <ShippingQuoteSection />
      </div>
    </main>
  );
}
