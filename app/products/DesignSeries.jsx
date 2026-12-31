import Link from "next/link";
import { designStudies } from "./design-studies";
import "./design-series.css";

const baseModels = {
  CF261009: ["20oz-waisted-insulated-tumbler", "20 oz Waisted Tumbler"],
  TB261202: ["32oz-slim-handle-straw-tumbler-tb261202", "32 oz Slim-Handle Tumbler"],
  SP261208: ["46oz-insulated-carry-handle-sports-bottle-sp261208", "46 oz Carry-Handle Sports Bottle"],
  CF261002: ["custom-20oz-stainless-steel-coffee-tumbler", "420 ml Dual-Drink Tumbler"],
  CF261014: ["4oz-ceramic-lined-espresso-mug-with-slider-lid-cf261014", "4 oz Ceramic-Lined Espresso Mug"],
  WB261207: ["20oz-two-part-lid-insulated-water-bottle-wb261207", "20 oz Two-Part Lid Water Bottle"],
  TB261203: ["900ml-dual-drink-open-handle-tumbler-tb261203", "900 ml Dual-Drink Tumbler"],
};

function DesignStudy({ study, className = "" }) {
  const { id, number, name, direction, image, alt, tagline, description, buyers, occasions, palette, models } = study;
  const titleId = `${id}-title`;

  return (
    <article className={`design-series-study ${className}`} id={id} aria-labelledby={titleId}>
      <figure className="design-series-photo">
        <img
          src={`/images/products/design-series/${image}`}
          alt={alt}
          width={1600}
          height={900}
          loading={number === "01" ? "eager" : "lazy"}
        />
        <figcaption>
          <span>OxyDiary / Design study {number}</span>
          <span>Collection concept</span>
        </figcaption>
      </figure>
      <div className="design-series-copy">
        <div>
          <div className="design-series-label"><i>{number}.</i>{direction}</div>
          <h2 id={titleId}>{name}</h2>
        </div>
        <div className="design-series-story">
          <p className="design-series-tagline">{tagline}</p>
          <p>{description}</p>
        </div>
        <div>
          <dl className="design-series-details">
            <div><dt>Designed for</dt><dd>{buyers}</dd></div>
            <div><dt>Occasions</dt><dd>{occasions}</dd></div>
          </dl>
          <div className="design-series-palette">
            {palette.map((colour) => (
              <span key={colour} role="img" aria-label={`Colour ${colour}`} style={{ backgroundColor: colour }} />
            ))}
            <small>Colour direction</small>
          </div>
          <ul className="design-series-models" aria-label="Explore base models">
            {models.map((sku) => {
              const [slug, title] = baseModels[sku];
              return <li key={sku}><Link href={`/products/${slug}`} title={title}>{sku}</Link></li>;
            })}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function DesignSeries() {
  const [earth, quiet, spectrum, rhythm, bloom, luminous] = designStudies;

  return (
    <section className="design-series" id="design" aria-labelledby="design-series-title">
      <div className="design-series-wrap">
        <header className="design-series-intro">
          <div>
            <p className="design-series-eyebrow">New Design Series / 2027 Design Edit</p>
            <h1 id="design-series-title">Designed to<br /><em>feel different.</em></h1>
          </div>
          <p className="design-series-lead">Six design directions for your next collection. Thoughtfully developed around existing OxyDiary silhouettes, with original colour, surface and pattern concepts for brands that want to create something of their own.</p>
        </header>
        <nav className="design-series-index" aria-label="Explore design collections">
          {designStudies.map(({ id, number, name }) => (
            <a key={id} href={`#${id}`}><i>{number}</i>{name}</a>
          ))}
        </nav>
        <DesignStudy study={earth} className="design-series-feature" />
        <div className="design-series-pair">
          <DesignStudy study={quiet} />
          <DesignStudy study={spectrum} className="design-series-offset" />
        </div>
      </div>
      <div className="design-series-band">
        <DesignStudy study={rhythm} className="design-series-wrap design-series-motion" />
      </div>
      <div className="design-series-wrap">
        <div className="design-series-pair design-series-pair-reversed">
          <DesignStudy study={bloom} className="design-series-offset" />
          <DesignStudy study={luminous} />
        </div>
        <div className="design-series-cta">
          <div>
            <p className="design-series-eyebrow">Made for your brand</p>
            <h2>Make a collection your own.</h2>
            <p>These collection concepts are design inspiration, not stock availability. Colours, finishes, print production, component compatibility and minimum quantities are confirmed by model and approved sample.</p>
          </div>
          <Link href="/contact">Develop your collection</Link>
        </div>
      </div>
    </section>
  );
}
