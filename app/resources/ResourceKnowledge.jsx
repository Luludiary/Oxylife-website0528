"use client";

import Link from "next/link";
import { useRef, useState } from "react";

const PAGE_SIZE = 8;
const featured = [
  {
    slug: "201-vs-304-vs-316-stainless-steel",
    category: "Materials",
    title: "201 vs 304 vs 316 Stainless Steel",
    description: "Compare grades by component, corrosion resistance and sourcing needs.",
    image: "/images/detail-features/food-grade-steel.png",
    alt: "Stainless steel drinkware interior",
  },
  {
    slug: "custom-water-bottle-mold-tooling-moq-cost-guide",
    category: "Tooling",
    title: "Custom Water Bottle Molds, MOQ & Cost",
    description: "Plan tooling investment, ownership, quantities and unit economics.",
    image: "/images/solutions/manufacturing/bottle-body-tooling.png",
    alt: "Tooling for forming stainless steel bottle bodies",
  },
  {
    slug: "stainless-steel-bottle-supplier-checklist",
    category: "Supplier evaluation",
    title: "10 Checks Before Choosing a Bottle Supplier",
    description: "Evaluate suppliers using product fit, evidence, capacity and risk.",
    image: "/images/solutions/manufacturing/production-floor-overview.jpg",
    alt: "Equipment on a drinkware production floor",
  },
];

export default function ResourceKnowledge({ topics }) {
  const [heroQuery, setHeroQuery] = useState("");
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("all");
  const [page, setPage] = useState(1);
  const library = useRef(null);
  const total = topics.reduce((count, item) => count + item.items.length, 0);
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const matches = topics.flatMap(group => {
    if (topic !== "all" && topic !== group.id) return [];
    return group.items.filter(item => {
      const text = [group.label, item.category, item.title, item.description].join(" ").toLowerCase();
      return words.every(word => text.includes(word));
    });
  });
  const pages = Math.ceil(matches.length / PAGE_SIZE);
  const start = (page - 1) * PAGE_SIZE;

  function scrollToLibrary() {
    library.current?.scrollIntoView({ block: "start" });
  }

  function updateQuery(value) {
    setQuery(value);
    setHeroQuery(value);
    setPage(1);
  }

  function selectTopic(value) {
    setTopic(value);
    setPage(1);
  }

  function searchFromHero(event) {
    event.preventDefault();
    updateQuery(heroQuery);
    selectTopic("all");
    scrollToLibrary();
  }

  function selectPage(value) {
    setPage(value);
    scrollToLibrary();
  }

  return (
    <>
      <section className="kl-resources-hero" id="top">
        <div className="kl-hero-copy">
          <nav className="kl-path" aria-label="Breadcrumb"><Link href="/">Home</Link> / Resources</nav>
          <p className="kl-tag">OxyDiary / Buyer Resources</p>
          <h1>Drinkware Knowledge Center</h1>
          <p>Practical guidance on materials, engineering, customization and sourcing for brands and B2B buyers.</p>
          <form className="kl-searchbox" onSubmit={searchFromHero}>
            <input aria-label="Search guides" placeholder="Search materials, MOQ, insulation…" type="search"
              value={heroQuery} onChange={event => setHeroQuery(event.target.value)} />
            <button className="kl-btn" type="submit">Search guides</button>
          </form>
          <div className="kl-note-small">{total} guides · {topics.length} knowledge topics</div>
        </div>
        <div className="kl-photo kl-loaded">
          <img src="/images/heroes/resources-engineering-knowledge-v1.png"
            alt="Drinkware cutaway, material samples and technical drawings" fetchPriority="high" />
        </div>
      </section>

      <section className="kl-section">
        <div className="kl-wrap">
          <div className="kl-head">
            <div><p className="kl-tag">Knowledge Topics</p><h2>Find answers by topic.</h2></div>
            <p>Choose the stage of your product or purchasing decision.</p>
          </div>
          <div className="kl-topics">
            {topics.map(group => (
              <button className="kl-topic" type="button" key={group.id} id={group.id} onClick={() => {
                updateQuery("");
                selectTopic(group.id);
                scrollToLibrary();
              }}>
                <span className="kl-count">{group.items.length} guides</span>
                <h3>{group.label}</h3>
                <p>{group.description}</p>
                <span className="kl-topiclink">Explore topic <span aria-hidden="true">→</span></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="kl-section kl-paper">
        <div className="kl-wrap">
          <div className="kl-head">
            <div><p className="kl-tag">Editor’s Picks</p><h2>Start with the essentials.</h2></div>
            <p>Three guides to help define materials, assess development costs and qualify suppliers.</p>
          </div>
          <div className="kl-grid3">
            {featured.map(item => (
              <article className="kl-feature" key={item.slug}>
                <Link className="kl-photo kl-loaded" href={`/resources/${item.slug}`}>
                  <img src={item.image} alt={item.alt} loading="lazy" />
                </Link>
                <p className="kl-tag">{item.category}</p>
                <h3><Link href={`/resources/${item.slug}`}>{item.title}</Link></h3>
                <p>{item.description}</p>
                <Link className="kl-arrow" href={`/resources/${item.slug}`}>Read guide <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="kl-section" id="library" ref={library} aria-labelledby="library-title">
        <div className="kl-wrap">
          <div className="kl-libhead">
            <div>
              <p className="kl-tag">Complete Library</p>
              <h2 id="library-title">Explore all guides.</h2>
              <p>Browse practical articles on every stage of a drinkware project.</p>
            </div>
            <div className="kl-libsearch">
              <input aria-label="Search guide titles and summaries" type="search" placeholder="Search the library"
                value={query} onChange={event => updateQuery(event.target.value)} />
              <select aria-label="Filter by topic" value={topic} onChange={event => selectTopic(event.target.value)}>
                <option value="all">All topics</option>
                {topics.map(group => <option key={group.id} value={group.id}>{group.label}</option>)}
              </select>
              <button type="button" onClick={() => { updateQuery(""); selectTopic("all"); }}>Reset</button>
            </div>
          </div>
          <div className="kl-library">
            <aside className="kl-sidebar">
              <h3>Browse by topic</h3>
              <button className="kl-sidebtn" type="button" aria-pressed={topic === "all"} onClick={() => selectTopic("all")}>
                <span>All guides</span><span>{total}</span>
              </button>
              {topics.map(group => (
                <button className="kl-sidebtn" type="button" key={group.id}
                  aria-pressed={topic === group.id} onClick={() => selectTopic(group.id)}>
                  <span>{group.label}</span><span>{group.items.length}</span>
                </button>
              ))}
              <div className="kl-helpbox">
                <strong>New to custom drinkware?</strong>
                <p>Explore the development options and find the right starting point for your project.</p>
                <Link className="kl-arrow" href="/oem-odm">OEM/ODM services</Link><br />
                <Link className="kl-arrow" href="/faq">Buyer FAQ</Link>
              </div>
            </aside>
            <div className="kl-results">
              <div className="kl-resultbar">
                <span aria-live="polite">{matches.length ? `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, matches.length)} of ${matches.length} guides` : "0 guides"}</span>
                <span>Topic order</span>
              </div>
              <div className="kl-guidegrid">
                {matches.slice(start, start + PAGE_SIZE).map(item => (
                  <article className="kl-guide" key={item.slug}>
                    <p className="kl-meta">{item.category} · Guide</p>
                    <h3><Link href={`/resources/${item.slug}`}>{item.title}</Link></h3>
                    <p>{item.description}</p>
                    <Link className="kl-arrow" href={`/resources/${item.slug}`}>Read guide <span aria-hidden="true">→</span></Link>
                  </article>
                ))}
              </div>
              {!matches.length && <p className="kl-empty">No guides match your search. Try another keyword or topic.</p>}
              {pages > 1 && (
                <nav className="kl-pagination" aria-label="Guide pages">
                  <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => selectPage(page - 1)}>‹</button>
                  {Array.from({ length: pages }, (_, index) => index + 1).map(value => (
                    <button type="button" key={value} aria-label={`Page ${value}`}
                      aria-current={page === value ? "page" : undefined} onClick={() => selectPage(value)}>{value}</button>
                  ))}
                  <button type="button" aria-label="Next page" disabled={page === pages} onClick={() => selectPage(page + 1)}>›</button>
                </nav>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="kl-expert">
        <div className="kl-wrap kl-split">
          <div>
            <p className="kl-tag">Our Editorial Approach</p>
            <h2>Knowledge that supports better decisions.</h2>
            <p>Use each guide alongside product specifications, approved samples and relevant test evidence.</p>
          </div>
          <div className="kl-editorial">
            <div><h3>Practical buyer guidance</h3><p>From materials and engineering to sourcing and packaging.</p></div>
            <div><h3>Clear technical scope</h3><p>Identify which specifications depend on the product model.</p></div>
            <div><h3>Author &amp; review details</h3><p>Find attribution and update information within individual guides.</p></div>
            <div><h3>Evidence-led decisions</h3><p><Link className="kl-arrow" href="/quality">Explore quality &amp; compliance</Link></p></div>
          </div>
        </div>
      </section>

      <section className="kl-section kl-sage">
        <div className="kl-wrap kl-cta-resource">
          <div>
            <p className="kl-tag">From Knowledge to Action</p>
            <h2>Have a product or sourcing question?</h2>
            <p>Share your product requirements, order quantity and destination market.</p>
          </div>
          <div className="kl-actions">
            <Link className="kl-btn" href="/contact">Talk to Our Team</Link>
            <Link className="kl-btn kl-alt" href="/faq">Explore FAQ</Link>
          </div>
        </div>
      </section>
    </>
  );
}
