const benefits = [
  [
    "Consistent Quality, Controlled at Every Stage",
    "Our quality control process covers metal forming, polishing, surface finishing, color consistency, vacuum insulation, and final packaging to help maintain consistency from sample to bulk production."
  ],
  [
    "Fast Turnaround & Flexible Orders",
    "Keep your business moving with 500,000+ ready-stock units, 3–7 day dispatch for eligible stock orders, and 5–10 day production for selected customization projects."
  ],
  [
    "Complete OEM & ODM Customization",
    "From custom molds and Pantone colors to logo printing, surface finishes, accessories, and retail packaging, we provide integrated solutions to bring your drinkware designs to life."
  ],
  [
    "Low MOQ, More Room to Grow",
    "Start small and scale confidently. Selected ready-stock products are available from 50 pcs, with customization starting from 100 pcs on eligible models."
  ],
  [
    "Factory-Direct Value & Scalable Production",
    "With 16+ years of manufacturing experience and daily production capacity of approximately 30,000 units, we combine factory-direct pricing with the capacity to support growing order volumes."
  ],
  [
    "Experienced in Global Markets",
    "Serving buyers across 60+ countries, we understand the needs of international brands, importers, wholesalers, and promotional gift businesses, from product specifications and customization to export coordination."
  ]
];
const iconPaths = [
 "M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Zm-4 9 3 3 5-6",
 "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 4v5h5",
 "M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-4 2 2 0 0 1 1-4h3a3 3 0 0 0 3-3c0-4-4-7-9-7ZM7 9h.01M11 6h.01M16 7h.01M6 14h.01",
 "m12 3 9 5v9l-9 5-9-5V8l9-5Zm-9 5 9 5 9-5M12 13v9",
 "M3 21V3h4v11l6-5v5l8-5v12H3Zm4-4h1m4 0h1m4 0h1",
 "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-4 1 1 5-3 3 4 2 1 6m4-16-1 5 4 2-2 4 3 2"
];
export function WhyChooseDiary() {
 return <section className="why-diary" aria-labelledby="why-diary-title">
   <h2 className="coffee-rule-title" id="why-diary-title">Why Choose Oxylife Diary</h2>
   <div className="why-diary-intro"><h3>Reliable Manufacturing. Flexible Customization. Built for Your Business.</h3><p>From private-label drinkware to large-scale wholesale programs, we help brands, importers, and promotional product distributors bring their ideas to market with confidence.</p></div>
   <div className="why-diary-grid">{benefits.map(([title,text],index)=><article key={title}><svg className="why-diary-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={iconPaths[index]}/></svg><h3>{title}</h3><p>{text}</p></article>)}</div>
 <div className="why-diary-stats">{[["16+","Years Experience"],["30K","Approx. Daily Capacity"],["500K+","Ready-Stock Units"],["60+","Countries Served"]].map(([value,label])=><div key={label}><strong>{value}</strong><span>{label}</span></div>)}</div>
 </section>;
}
