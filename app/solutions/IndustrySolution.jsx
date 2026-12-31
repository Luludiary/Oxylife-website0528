import Image from "next/image";
import Link from "next/link";
import { industryLinks } from "./industry-links";
import styles from "./IndustrySolution.module.css";

const process = ["Share your brief", "Refine the spec", "Approve samples", "Produce & ship"];
const featureSizes = "(max-width: 760px) calc(100vw - 40px), (max-width: 1440px) 52vw, 700px";

function SectionHeading({ eyebrow, title, intro }) {
  return (
    <div className={styles.sectionHeading}>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <p>{intro}</p>
    </div>
  );
}

function Story({ story, proof, reverse, productsAnchor }) {
  return (
    <section className={styles.section}>
      <div className={`${styles.wrap} ${styles.story} ${reverse ? styles.reverse : ""}`}>
        <figure>
          <Image {...story.image} sizes={featureSizes} />
          <figcaption>Illustrative design &amp; application concept</figcaption>
        </figure>
        <div className={styles.storyCopy}>
          <p className={styles.eyebrow}>In practice</p>
          <h2>{story.title}</h2>
          <p>{story.text}</p>
          <a className={styles.textLink} href={productsAnchor}>Find the right products</a>
          {proof && (
            <aside className={styles.proof}>
              <p>{proof.summary}</p>
              <Link className={styles.textLink} href={proof.url}>{proof.title}</Link>
            </aside>
          )}
        </div>
      </div>
    </section>
  );
}

function TextGrid({ entries }) {
  return (
    <div className={styles.textGrid}>
      {entries.map(({ title, text }) => (
        <div key={title}>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

export function IndustrySolution({ page }) {
  const productsId = `products-${page.key}`;
  const quoteHref = `/contact?industry=${page.key}`;
  const reverseFirstStory = page.key === "coffee" || page.key === "gifting";

  return (
    <main className={styles.page} data-market={page.key}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(page.seo.jsonLd).replace(/</g, "\\u003c"),
      }} />
      <nav className={styles.marketNav} aria-label="Industry solutions">
        <div className={styles.wrap}>
          {industryLinks.map(({ key, label, href }) => (
            <Link key={key} href={href} aria-current={key === page.key ? "page" : undefined}>{label}</Link>
          ))}
        </div>
      </nav>
      <div className={styles.wrap}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true"> / </span>
          <Link href="/solutions">Solutions</Link><span aria-hidden="true"> / </span>
          <span aria-current="page">{page.label}</span>
        </nav>
        <section className={styles.hero} aria-labelledby="industry-title">
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{page.eyebrow}</p>
            <h1 id="industry-title">{page.title}</h1>
            <p className={styles.lead}>{page.intro}</p>
            <div className={styles.actions}>
              <Link className={styles.button} href={quoteHref}>Let’s discuss your project</Link>
              <a className={styles.textLink} href={`#${productsId}`}>Explore selected products</a>
            </div>
          </div>
          <figure className={styles.heroMedia}>
            <Image {...page.hero} sizes={featureSizes} priority />
            <figcaption>OxyDiary / {page.label} design concept</figcaption>
          </figure>
        </section>
      </div>

      <section className={`${styles.section} ${styles.paper}`}>
        <div className={styles.wrap}>
          <SectionHeading eyebrow="Build something customers want" title={page.opportunityTitle} intro={page.opportunityIntro} />
          <TextGrid entries={page.benefits} />
        </div>
      </section>

      <Story story={page.stories[0]} proof={page.proof} reverse={reverseFirstStory} productsAnchor={`#${productsId}`} />

      <section className={`${styles.section} ${styles.products}`} id={productsId}>
        <div className={styles.wrap}>
          <SectionHeading eyebrow="Selected from our catalog" title={page.productsTitle} intro={page.productsIntro} />
          <div className={styles.productGrid}>
            {page.products.map((product) => (
              <article className={styles.product} key={product.href}>
                <Link className={styles.productLink} href={product.href}>
                  <div className={styles.productImage}>
                    <Image {...product.image} sizes="(max-width: 760px) 45vw, (max-width: 1440px) 22vw, 302px" />
                  </div>
                  {product.sku && <p className={styles.sku}>{product.sku}</p>}
                  <h3>{product.name}</h3>
                  <p>{product.why}</p>
                  <span className={styles.textLink}>View specifications</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.band}`}>
        <div className={`${styles.wrap} ${styles.procurement}`}>
          <div>
            <p className={styles.eyebrow}>Procurement, made clearer</p>
            <h2>{page.procurementTitle}</h2>
            <p className={styles.bandLead}>Before we start production, we work through the details that affect your program, from the approved model and finish to the final pack-out.</p>
          </div>
          <div className={styles.concerns}>
            {page.procurement.map(({ concern, solution }) => (
              <div key={concern}>
                <h3>{concern}</h3>
                <p>{solution}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Story story={page.stories[1]} reverse={!reverseFirstStory} productsAnchor={`#${productsId}`} />

      <section className={`${styles.section} ${styles.paper}`} id="solution-process">
        <div className={styles.wrap}>
          <SectionHeading eyebrow="Make it yours" title={page.customTitle} intro={page.customIntro} />
          <TextGrid entries={page.customOptions} />
          <ol className={styles.process} aria-label="Our development process">
            {process.map((step, i) => <li key={step}><span>Step {i + 1}</span>{step}</li>)}
          </ol>
          <div className={styles.actions}>
            <Link className={styles.textLink} href="/oem-odm">All customization options</Link>
            <Link className={styles.textLink} href="/quality">Quality &amp; compliance</Link>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${styles.faq}`}>
          <div>
            <p className={styles.eyebrow}>Buyer questions</p>
            <h2>Before your first order.</h2>
            <p className={styles.faqLead}>We’ll confirm the exact specification, order quantity and delivery plan for your project.</p>
            <Link className={styles.textLink} href="/faq">More sourcing questions</Link>
          </div>
          <div className={styles.answers}>
            {page.faqs.map(({ q, a }, i) => (
              <details key={q} name="industry-faq" open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.band} ${styles.quote}`}>
        <div className={styles.wrap}>
          <div>
            <p className={styles.eyebrow}>Let’s work together</p>
            <h2>{page.quoteTitle}</h2>
          </div>
          <div>
            <p>{page.quoteCopy}</p>
            <Link className={styles.button} href={quoteHref}>Request a quote</Link>
          </div>
        </div>
      </section>

      <div className={styles.wrap}>
        <nav className={styles.related} aria-label="Related industry solutions">
          <p>Explore more industries</p>
          <ul>
            {industryLinks.filter(({ key }) => key !== page.key).map(({ key, label, href }) => (
              <li key={key}><Link className={styles.textLink} href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}
