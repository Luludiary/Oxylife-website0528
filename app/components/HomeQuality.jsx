import Image from "next/image";
import Link from "next/link";
import styles from "./HomeQuality.module.css";

const documentGroups = [
  {
    title: "Food-contact testing",
    reports: [
      { key: "fda", label: "FDA", reference: "170426331a 001", alt: "FDA food-contact test report cover" },
      { key: "lfgb", label: "LFGB", reference: "170426331e 001", alt: "LFGB food-contact test report cover" },
    ],
  },
  {
    title: "Social compliance",
    reports: [
      { key: "bsci", label: "BSCI", reference: "25-0320324-1", alt: "BSCI site monitoring report cover" },
      { key: "sedex", label: "Sedex", reference: "ZS1000030737", alt: "Sedex document cover" },
    ],
  },
];

export default function HomeQuality() {
  return (
    <section className={styles.section} id="quality" aria-labelledby="quality-title">
      <header className={styles.heading}>
        <p className={styles.kicker}>Quality &amp; compliance</p>
        <h2 id="quality-title">Quality, in every detail.</h2>
        <p className={styles.intro}>We check materials, finish, lid function, thermal performance and final packing against your approved sample.</p>
      </header>
      <Link className={styles.hero} href="/quality" aria-label="Explore quality and compliance">
        <Image
          src="/images/home/quality-v3/metalworking-inspection.webp"
          width={1254} height={1254}
          alt="Quality inspector measures a stainless steel bottle opening with a dial caliper"
          sizes="(max-width: 760px) calc(100vw - 40px), 43vw"
        />
      </Link>
      <div className={styles.documents}>
        <div className={styles.groups}>
          {documentGroups.map(({ title, reports }) => (
            <div key={title} className={styles.group}>
              <h3>{title}</h3>
              <div className={styles.cards}>
                {reports.map(({ key, label, reference, alt }) => (
                  <figure key={key} className={styles.card}>
                    <div className={styles.slot}>
                      <Image src={`/images/home/quality-v3/${key}-report.webp`} alt={alt}
                        width={800} height={1132} sizes="(max-width: 760px) 44vw, 160px" />
                    </div>
                    <figcaption><strong>{label}</strong><span>{reference}</span></figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className={styles.note}>Documentation is specific to the product, material or audit site.</p>
        <Link className={styles.action} href="/quality">Explore quality &amp; compliance</Link>
      </div>
    </section>
  );
}
