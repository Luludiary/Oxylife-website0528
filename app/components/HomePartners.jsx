import Image from "next/image";
import Link from "next/link";
import { roles } from "../solutions/partner-roles.json";
import styles from "./HomePartners.module.css";

const steps = ["Body forming", "Color finishing", "Logo printing", "Packing"];
const airShipping = ["Air to US", "4–7 working days"];

function Stage({ title, durations, shipping }) {
  return (
    <div className={styles.stage}>
      <h3>{title}</h3>
      <ol className={styles.timeline}>
        {steps.map((step, i) => (
          <li key={step}><span>{step}</span><strong>{durations[i]}</strong></li>
        ))}
      </ol>
      <dl className={styles.shipping}>
        {shipping.map(([method, duration]) => (
          <div key={method}><dt>{method}</dt><dd>{duration}</dd></div>
        ))}
      </dl>
    </div>
  );
}

export default function HomePartners() {
  return (
    <section className={styles.section} id="solutions" aria-labelledby="who-we-help">
      <div className={styles.grid}>
        <header className={styles.heading}>
          <p className={styles.eyebrow}>How we work</p>
          <h2 id="who-we-help">From sample to shipment.</h2>
        </header>
        <nav className={styles.roles} aria-label="Business solutions">
          {roles.map(({ key, link, name, image }) => (
            <Link className={styles.role} key={key} href={link}>
              <Image {...image} sizes="(max-width: 680px) 45vw, (max-width: 1440px) 21vw, 283px" />
              <span className={styles.caption}>{name}</span>
            </Link>
          ))}
        </nav>
        <div className={styles.process}>
          <Stage title="Sample development"
            durations={["1–3 days", "1 day", "1 day", "1 day"]}
            shipping={[["Express", "3–5 days"], airShipping]} />
          <p className={styles.approval}>Sample approval</p>
          <Stage title="Average bulk production"
            durations={["9–11 days", "2–3 days", "2–3 days", "2–3 days"]}
            shipping={[airShipping, ["Sea to US", "15–40 days"]]} />
          <Link className={styles.cta} href="/solutions">Explore our solutions</Link>
          <p className={styles.note}>Estimated lead times vary by order.</p>
        </div>
      </div>
    </section>
  );
}
