import Image from "next/image";
import Link from "next/link";
import markets from "./home-markets.json";
import { industryLinks } from "../solutions/industry-links";
import styles from "./HomeMarket.module.css";

const featured = markets.slice(0, 2);
const secondary = markets.slice(2);
const imageSizes = {
  coffee: "(max-width: 720px) calc(100vw - 40px), (max-width: 1440px) 51vw, 734px",
  fitness: "(max-width: 720px) calc(100vw - 40px), (max-width: 1440px) 34vw, 486px",
  secondary: "(max-width: 720px) calc(100vw - 40px), (max-width: 1440px) 28vw, 407px",
};

function MarketCard({ market, sizes }) {
  const linkLabel = `home-market-${market.key}-link`;

  return (
    <article className={styles.card}>
      <Link className={styles.cardLink} href={industryLinks.find(({ key }) => key === market.industry).href} aria-labelledby={linkLabel}>
        <div className={styles.image} style={{ aspectRatio: `${market.w} / ${market.h}` }}>
          <Image
            src={`/images/home/markets/${market.key}.webp`}
            width={market.w}
            height={market.h}
            alt={market.alt}
            sizes={sizes}
            loading="lazy"
          />
        </div>
        <div className={styles.copy}>
          <p className={styles.kicker}>{market.type}</p>
          <h3 id={linkLabel}>{market.title}</h3>
          <p className={styles.description}>{market.desc}</p>
        </div>
      </Link>
    </article>
  );
}

export default function HomeMarket() {
  return (
    <section className={styles.section} id="explore-by-market" aria-labelledby="market-heading">
      <div className={styles.wrap}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Industries we serve</p>
            <h2 id="market-heading">Explore by market</h2>
          </div>
          <p className={styles.lead}>From daily rituals to memorable gifts, discover drinkware made for your customers, your brand and your next collection.</p>
        </header>
        <div className={styles.feature}>
          {featured.map((market) => (
            <MarketCard key={market.key} market={market} sizes={imageSizes[market.key]} />
          ))}
        </div>
        <div className={styles.secondary}>
          {secondary.map((market) => (
            <MarketCard key={market.key} market={market} sizes={imageSizes.secondary} />
          ))}
        </div>
        <div className={styles.footer}>
          <p>Different markets. One dedicated drinkware manufacturing partner.</p>
          <Link className={styles.action} href="/project-stories">View project stories</Link>
        </div>
      </div>
    </section>
  );
}
