import Image from "next/image";
import Link from "next/link";
import { roles } from "./partner-roles.json";
import content from "./overview-content.json";
import styles from "./Overview.module.css";

const { seo, hero, rolePhoto } = content;
const legacyRole = {
  brands: "solutions-brand",
  wholesale: "solutions-wholesale",
  retail: "solutions-retail",
  gifting: "solutions-gifts",
};
const sampleChecks = [
  ["Appearance", "Color, texture and artwork proof."],
  ["Configuration", "Body, lid, accessories and function."],
  ["Presentation", "Unit pack, insert and carton requirements."],
];

export const metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: seo.canonical },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.canonical,
    type: "website",
    siteName: "OxyDiary",
    images: [{ url: hero.src, width: hero.width, height: hero.height, alt: hero.alt }],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description, images: [hero.src] },
};

function SectionTitle({ title, eyebrow, intro }) {
  return (
    <header className={styles.sectionTitle}>
      <div>
        <p className={styles.eyebrow}>{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <p>{intro}</p>
    </header>
  );
}

function ProjectCard({ project, featured = false }) {
  return (
    <article>
      <Link className={featured ? styles.caseFeature : styles.caseSmall} href={project.href}>
        <div className={styles.photo}>
          <Image {...project.image} sizes={featured ? "(max-width: 760px) 90vw, 54vw" : "(max-width: 760px) 40vw, 18vw"} />
        </div>
        <div>
          <p className={styles.eyebrow}>{project.label}</p>
          <h3>{project.name}</h3>
          <p>{project.text}</p>
          <span className={styles.textLink}>Read project</span>
        </div>
      </Link>
    </article>
  );
}

export default function SolutionsOverview() {
  const [featured, ...secondary] = content.cases;

  return (
    <main className={styles.theme} id="solutions-overview">
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(seo.jsonLd).replace(/</g, "\\u003c"),
      }} />
      <div className={styles.wrap}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span aria-hidden="true"> / </span><span aria-current="page">Solutions Overview</span>
        </nav>
        <section className={styles.hero} aria-labelledby="overview-title">
          <div>
            <p className={styles.eyebrow}>{content.hero_eyebrow}</p>
            <h1 id="overview-title">{content.hero_title}</h1>
            <p className={styles.heroLead}>{content.hero_copy}</p>
            <div className={styles.actions}>
              <a className={styles.button} href="#partner-routes">Find your solution</a>
              <Link className={styles.textLink} href={content.cta_link}>Discuss your project</Link>
            </div>
          </div>
          <figure>
            <div className={styles.photo}>
              <Image {...hero} sizes="(max-width: 760px) 90vw, (max-width: 1440px) 49vw, 704px" priority />
            </div>
            <figcaption>OxyDiary / Product development concept</figcaption>
          </figure>
        </section>
      </div>

      <section className={styles.section} id="partner-routes">
        <div className={styles.wrap} id="who">
          <SectionTitle eyebrow="By business type" title={content.role_title} intro={content.role_intro} />
          <div className={styles.rolesLayout}>
            <div className={styles.roleGrid}>
              {roles.map((role) => (
                <article className={styles.ruleCard} key={role.key} id={`role-${role.key}`}>
                  <span id={legacyRole[role.key]} />
                  <h3>{role.name}</h3>
                  <p className={styles.buyerNeed}>{role.buyer_need}</p>
                  <p>{role.overview_copy}</p>
                  <ul className={styles.focusList}>
                    {role.focus.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                  <Link className={styles.textLink} href={role.link}>{role.link_text}</Link>
                </article>
              ))}
            </div>
            <aside className={styles.sample}>
              <figure>
                <div className={styles.photo}>
                  <Image {...rolePhoto} sizes="(max-width: 760px) 90vw, 32vw" />
                </div>
                <figcaption>
                  <strong>Make the sample the starting point.</strong>
                  {content.role_photo_caption} An illustrative sample-review scene.
                </figcaption>
              </figure>
              <dl>
                {sampleChecks.map(([label, text]) => (
                  <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
                ))}
              </dl>
            </aside>
          </div>
        </div>
      </section>

      <section className={styles.section} id="industry-routes">
        <div className={styles.wrap} id="markets">
          <SectionTitle eyebrow="By market" title={content.markets_title} intro={content.markets_intro} />
          <div className={styles.marketGrid}>
            {content.markets.map((market) => (
              <article key={market.key}>
                <Link className={styles.market} href={market.href}>
                  <div className={`${styles.photo} ${styles.marketPhoto}`}>
                    <Image {...market.image} sizes="(max-width: 760px) 45vw, (max-width: 1440px) 18vw, 240px" />
                  </div>
                  <h3>{market.name}</h3>
                  <p>{market.sub}</p>
                  <span className={styles.textLink}>Explore industry</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section} id="development">
        <div className={styles.wrap}>
          <SectionTitle eyebrow="Development route" title={content.routes_title} intro={content.routes_intro} />
          <div className={styles.routes}>
            {content.routes.map(({ label, title, text, link, cta }) => (
              <article className={styles.ruleCard} key={label}>
                <p className={styles.eyebrow}>{label.replace(/^\d+ \/ /, "")}</p>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link className={styles.textLink} href={link}>{cta}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.band}`} id="process">
        <div className={styles.wrap} id="factory">
          <SectionTitle eyebrow="Project process" title={content.process_title} intro={content.process_intro} />
          <ol className={styles.steps}>
            {content.steps.map(({ title, text }, index) => (
              <li className={styles.ruleCard} key={title}>
                <p className={styles.eyebrow}>Step {String(index + 1).padStart(2, "0")}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.actions}>
            <Link className={styles.textLink} href={content.process_link}>How we customize</Link>
            <Link className={styles.textLink} href={content.quality_link}>Quality &amp; compliance</Link>
          </div>
        </div>
      </section>

      <section className={styles.section} id="project-stories">
        <div className={styles.wrap} id="cases">
          <SectionTitle eyebrow="Selected project stories" title={content.proof_title} intro={content.proof_intro} />
          <div className={styles.caseGrid}>
            <ProjectCard project={featured} featured />
            <div>{secondary.map((project) => <ProjectCard key={project.key} project={project} />)}</div>
          </div>
          <div className={styles.sectionFooter}>
            <p>Published OxyDiary project story imagery.</p>
            <Link className={styles.textLink} href="/project-stories">View all project stories</Link>
          </div>
        </div>
      </section>

      <section className={styles.section} id="faq">
        <div className={`${styles.wrap} ${styles.faqLayout}`}>
          <div>
            <p className={styles.eyebrow}>Buyer questions</p>
            <h2>Let’s start with the right brief.</h2>
            <p className={styles.faqLead}>Practical questions to help you prepare your inquiry, whatever your business type.</p>
            <Link className={styles.textLink} href="/faq">More sourcing questions</Link>
          </div>
          <div className={styles.faqs}>
            {content.faqs.map(({ q, a }, index) => (
              <details name="overview-faq" key={q} open={index === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.band} ${styles.quote}`} id="cta">
        <div className={`${styles.wrap} ${styles.sectionTitle}`}>
          <div>
            <p className={styles.eyebrow}>Your project · Our next conversation</p>
            <h2>{content.cta_title}</h2>
          </div>
          <div>
            <p>{content.cta_copy}</p>
            <Link className={styles.button} href={content.cta_link}>Request a quote</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
