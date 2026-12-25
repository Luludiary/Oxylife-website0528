import Image from "next/image";
export function CoffeeScenarios() { return (
    <section className="coffee-scenarios">
      <h2 className="coffee-rule-title">SCENARIOS</h2>
      <div className="coffee-scenario-grid">{[
        ["E-commerce Brands", "ecommerce"], ["Retail Collections", "retail-v2"],
        ["Corporate Gifts", "corporate-gifts-v2"], ["Wholesale Supply", "wholesale"],
      ].map(([title, name]) => <figure key={name}><Image src={"/images/coffee-programs/" + name + ".png"} alt={title} width={620} height={620} sizes="(max-width: 700px) 90vw, 23vw" quality={86}/><figcaption>{title}</figcaption></figure>)}</div>
    </section>
); }
