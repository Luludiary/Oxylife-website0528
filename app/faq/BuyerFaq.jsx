"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const quickAnswers = [
  ["orders-1", "Minimum order quantity"],
  ["orders-2", "Samples before bulk orders"],
  ["delivery-1", "Production lead time"],
  ["quality-3", "Certificates & test reports"],
];
const related = [
  ["Knowledge", "Knowledge Center", "Technical guides on materials, insulation, product development and B2B sourcing.", "/resources", "Explore buyer guides"],
  ["Customization", "OEM/ODM Services", "Review product customization, branding, tooling and packaging options.", "/oem-odm", "Explore customization"],
  ["Quality", "Quality & Compliance", "Understand inspection plans, performance testing and model-specific evidence.", "/quality", "Review quality evidence"],
];
const topicLinks = {
  company: ["/about", "Explore About Us"],
  products: ["/products", "Explore products"],
  customization: ["/oem-odm", "Explore customization"],
  quality: ["/quality", "Review quality and compliance"],
  orders: ["/contact", "Request a quote"],
  delivery: ["/contact", "Discuss delivery requirements"],
  "after-sales": ["/contact", "Contact our team"],
};

export default function BuyerFaq({ groups }) {
  const [topic, setTopic] = useState("company");
  const [query, setQuery] = useState("");
  const [target, setTarget] = useState(null);
  const library = useRef(null);
  const total = groups.reduce((count, group) => count + group.items.length, 0);
  const tokens = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const searching = tokens.length > 0;
  const visibleTopic = searching ? "all" : topic;
  const matches = groups.map(group => group.items.filter(item =>
    searching
      ? tokens.every(token => `${group.title} ${item.question} ${item.answer} ${item.keywords || ""}`.toLowerCase().includes(token))
      : topic === "all" || topic === group.id,
  ));
  const count = matches.reduce((sum, items) => sum + items.length, 0);
  const topicsShown = matches.filter(items => items.length).length;

  function expand(shouldOpen) {
    library.current?.querySelectorAll("section:not([hidden]) details:not([hidden])").forEach(item => {
      item.open = shouldOpen;
    });
  }

  function chooseTopic(value, scroll = true) {
    setQuery("");
    setTopic(value);
    expand(false);
    if (scroll) setTarget({ id: "faq-library" });
  }

  function jumpToQuestion(id) {
    const group = groups.find(entry => entry.items.some(item => item.id === id));
    if (!group) return;
    chooseTopic(group.id, false);
    setTarget({ id, open: true });
    window.history.replaceState(null, "", "#" + id);
  }

  useEffect(() => {
    function syncHash() {
      const id = window.location.hash.slice(1).replace(/^shipping(?=-|$)/, "delivery").replace(/^materials(?=-|$)/, "products");
      const group = groups.find(entry => entry.id === id || entry.items.some(item => item.id === id));
      if (group || id === "all") {
        setTopic(group?.id ?? "all");
        setQuery("");
        setTarget({ id: group?.id === id || id === "all" ? "faq-library" : id, open: group?.id !== id && id !== "all" });
      }
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [groups]);

  useEffect(() => {
    if (!target) return;
    const element = document.getElementById(target.id);
    if (target.open && element) element.open = true;
    element?.scrollIntoView({ block: "start" });
  }, [target]);

  const quickLink = (id, label) => (
    <a key={id} href={`#${id}`} onClick={event => { event.preventDefault(); jumpToQuestion(id); }}>
      {label}
    </a>
  );

  return (
    <>
      <section className="bf-hero-faq" id="top">
        <div className="bf-wrap">
          <nav className="bf-breadcrumb" aria-label="Breadcrumb">
            <Link href="/">Home</Link> / <Link href="/resources">Resources</Link> / Buyer FAQ
          </nav>
          <div className="bf-hero-inner">
            <div>
              <p className="bf-tag">Buyer Help Center</p>
              <h1>Clear answers for<br className="bf-desktop-br" /> drinkware buyers.</h1>
              <p className="bf-intro">Find practical answers about materials, customization, minimum orders, quality, shipping and repeat orders.</p>
              <form className="bf-searchbox" role="search" onSubmit={event => {
                event.preventDefault();
                setTarget({ id: "faq-library" });
              }}>
                <label className="bf-sr" htmlFor="faqsearch">Search frequently asked questions</label>
                <input id="faqsearch" type="search" placeholder="Search MOQ, samples, lead time, materials…"
                  value={query} onChange={event => setQuery(event.target.value)} />
                <button className="bf-btn" type="submit">Search FAQs</button>
              </form>
              <p className="bf-searchhint">Try: {quickLink("orders-1", "MOQ")} {quickLink("customization-2", "Logo printing")} {quickLink("quality-3", "Test reports")} <span>· {total} questions / {groups.length} topics</span></p>
            </div>
            <aside className="bf-quickpanel">
              <p className="bf-tag">Quick Answers</p>
              <h2>Start with the essentials.</h2>
              {quickAnswers.map(([id, label]) => quickLink(id, label))}
            </aside>
          </div>
        </div>
      </section>

      <section className="bf-section" id="faq-library" ref={library} aria-label="FAQ library">
        <div className="bf-wrap bf-faq-layout">
          <aside className="bf-side" aria-label="Browse FAQ topics">
            <p className="bf-tag">Browse by topic</p>
            <nav className="bf-category-nav" aria-label="FAQ topics">
              {[{ id: "all", title: "All questions", count: total }, ...groups.map(group => ({ ...group, count: group.items.length }))].map(group => (
                <button type="button" className="bf-catlink" aria-pressed={visibleTopic === group.id} key={group.id}
                  onClick={() => chooseTopic(group.id)}>
                  <span>{group.title}</span><span className="bf-count">{group.count}</span>
                </button>
              ))}
            </nav>
            <div className="bf-side-help">
              <h3>Need a specific answer?</h3>
              <p>Send us your model, target market and requirements.</p>
              <Link href="/contact">Contact our team</Link>
            </div>
          </aside>
          <div className="bf-library">
            <div className="bf-mobile-cats">
              <label htmlFor="topic-select">Browse by topic</label>
              <select id="topic-select" value={visibleTopic} onChange={event => chooseTopic(event.target.value, false)}>
                <option value="all">All questions ({total})</option>
                {groups.map(group => <option key={group.id} value={group.id}>{group.title} ({group.items.length})</option>)}
              </select>
            </div>
            <div className="bf-library-head">
              <p className="bf-status" role="status">{count} {searching ? "matching " : ""}{count === 1 ? "question" : "questions"} · {topicsShown} {topicsShown === 1 ? "topic" : "topics"}</p>
              <div className="bf-controls">
                <button className="bf-textbtn" type="button" disabled={!count} onClick={() => expand(true)}>Expand all</button>
                <button className="bf-textbtn" type="button" disabled={!count} onClick={() => expand(false)}>Collapse all</button>
                {query && <button className="bf-textbtn" type="button" onClick={() => chooseTopic("all", false)}>Clear search</button>}
              </div>
            </div>
            {groups.map((group, index) => {
              const visible = new Set(matches[index].map(item => item.id));
              const [route, label] = topicLinks[group.id];
              const next = groups[index + 1];
              return (
                <section className="bf-group" id={group.id} key={group.id} hidden={!visible.size} aria-labelledby={`heading-${group.id}`}>
                  <div className="bf-group-heading">
                    <div>
                      <h2 id={`heading-${group.id}`}>{group.title}</h2>
                      <p className="bf-sub">{group.description}</p>
                    </div>
                  </div>
                  <div className="bf-questions">
                    {group.items.map(item => (
                      <details className="bf-question" id={item.id} key={item.id} hidden={!visible.has(item.id)}>
                        <summary>{item.question}</summary>
                        <div className="bf-answer"><p>{item.answer}</p></div>
                      </details>
                    ))}
                  </div>
                  {!searching && (
                    <div className="bf-nextrow">
                      <Link href={route}>{label}</Link>
                      {next ? <button className="bf-textbtn" type="button" onClick={() => chooseTopic(next.id)}>Next topic: {next.title}</button> : <a href="#top">Back to top ↑</a>}
                    </div>
                  )}
                </section>
              );
            })}
            {!count && (
              <div className="bf-empty">
                <h2>No matching questions.</h2>
                <p>Try a different keyword or browse all topics.</p>
                <button className="bf-btn" type="button" onClick={() => chooseTopic("all", false)}>Browse all questions</button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bf-section bf-paper bf-related">
        <div className="bf-wrap">
          <div className="bf-head">
            <div><p className="bf-tag">Go a little deeper</p><h2>More ways to find the right answer.</h2></div>
          </div>
          <div className="bf-grid3">
            {related.map(([category, title, copy, route, label]) => (
              <article key={route}>
                <p className="bf-tag">{category}</p><h3>{title}</h3><p>{copy}</p><Link className="bf-arrow" href={route}>{label}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="bf-sage bf-support">
        <div className="bf-wrap bf-cta">
          <div>
            <p className="bf-tag">We’re here to help</p><h2>Still have a question?</h2>
            <p>Tell us what you are sourcing, your estimated quantity and target market.</p>
          </div>
          <div className="bf-actions">
            <Link className="bf-btn" href="/contact">Contact Our Team</Link>
            <a className="bf-btn bf-alt" href="mailto:shservice@oxylifediary.com">Email Us</a>
          </div>
        </div>
      </section>
    </>
  );
}
