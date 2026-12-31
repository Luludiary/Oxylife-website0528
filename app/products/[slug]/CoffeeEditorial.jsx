import Image from "next/image";
export function CoffeeHighlights({item}) {
 const flip=item.sku === "CF261003";
 const labels=item.highlights || [flip ? "Flip-top PP drinking lid" : "Straw & direct-sip lid", "304 stainless steel inner", flip ? "Textured silicone grip" : "Compact 420 ml capacity", "8h hot / 12h cold"];
 return <div className="editorial-highlights">
    <dl className="model-facts">
      {item.capacities && <div><dt>Capacity</dt><dd>{item.capacities}</dd></div>}
      {item.summaryRows.filter(([label]) => ["Material","Temperature retention","Insulation","MOQ"].includes(label)).map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}
    </dl>
    <p>Custom Options: {item.customOptionsSummary || "Logo, Box, Color, Accessories"}</p><h2>Highlights</h2><div>{labels.map((label,index)=><span key={label}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true"><circle cx="12" cy="12" r="10"/>{index === 1 ? <path d="m7 12 3 3 7-7"/> : index === 3 ? <path d="M12 5v14M5 12h14m-12-5 14 14M5 19 19 5"/> : <path d="M7 7h10v11H7zM6 5h12M17 9h3v6h-3"/>}</svg>{label}</span>)}</div></div>;
}
export function CoffeeEditorial({item,images}) {
 const flip=item.sku === "CF261003";
 const rows=item.technicalRows || [
 ["Model",item.sku,"Capacity",item.capacities + " / " + ((flip ? 360 : 420) / 29.5735295625).toFixed(2) + " US fl oz"],
 ["Body material","304 stainless steel inner / 201 stainless steel outer","Qty / Carton","50 pcs"],
 ["Lid material",item.lidMaterial,"Carton Size",flip ? "50 × 48 × 34 cm\n19.69 × 18.90 × 13.39 inch" : "48.5 × 48.5 × 37.5 cm\n19.09 × 19.09 × 14.76 inch"],
 ["Finish","Powder coating","Gross Weight",flip ? "15.3 kg / carton" : "16 kg / carton"],
 ["Unit Net Weight",flip ? "208.6 g (including lid)" : "244 g (including accessories)","Custom Options","Logo, Box, Color, Accessories"],
 ["Dimensions",flip ? "Height: 14.8 cm · Mouth: 8 cm · Base: 6.7 cm\nHeight: 5.83 inch · Mouth: 3.15 inch · Base: 2.64 inch" : "Height: 16.3 cm · Mouth: 8.2 cm · Base: 6.8 cm\nHeight: 6.42 inch · Mouth: 3.23 inch · Base: 2.68 inch","Average lead time","Sample 3–7 days · Bulk order 5–15 days"],
 ];
 const scenes=item.applicationBuyers || [["Everyday Coffee & Tea","Compact, comfortable drinkware for office and daily routines."],["Brand Merchandise","Custom drinkware for cafés, lifestyle brands and promotional collections."],["Corporate Gifting","Personalized gifts for events, employee kits and company programs."],["Retail & Wholesale","Coordinated color collections for stores and distributors."]];
 const stories=item.editorialStories || [
 [flip ? "A comfortable grip for everyday routines" : "Two drinking styles, one compact tumbler",flip ? "A chevron-textured silicone sleeve adds a comfortable tactile surface to the compact 360 ml body. A practical companion for café visits, office routines and short commutes." : "Choose the matching straw or direct-sip spout to suit your drink. The compact 420 ml body fits naturally into desk, café and everyday drinkware collections.",images[6]],
 [flip ? "Flip open. Sip comfortably." : "Designed around your daily drink",flip ? "The flip-top PP lid opens to reveal a direct-sip opening. Remove the lid for access to the wider stainless steel mouth. Confirm sealing performance with your approved sample." : "The PP lid combines straw access with a separate sip spout. Review the lid positions and sealing behavior with a production sample for your intended use.",images[3]],
 ["Stainless steel, inside and out","A 304 stainless steel inner wall and 201 stainless steel exterior form the insulated body. The powder-coated finish supports coordinated colors and custom branding. Supplier-stated retention is up to 8 hours hot and 12 hours cold; results depend on test conditions.",images[4]],
 ];
 return <div className="coffee-editorial">
 <section className="editorial-technical"><p className="editorial-eyebrow">TECHNICAL DETAILS</p><h2>Product Dimensions &amp; Specifications</h2><div className="editorial-table-wrap"><table><tbody>{rows.map(row=><tr key={row[0]}><th scope="row">{row[0]}</th><td>{row[1]}</td><th scope="row">{row[2]}</th><td>{row[3]}</td></tr>)}</tbody></table></div></section>
 <section className="editorial-applications"><p className="editorial-eyebrow">APPLICATIONS &amp; OPPORTUNITIES</p><h2>{item.applicationHeadline || "Designed for Everyday Use. Ready for Your Brand."}</h2><p>{item.applicationIntro || "From everyday coffee routines to branded merchandise, corporate gifting, and retail collections."}</p><Image src={item.applicationImage || images[1]} alt={item.imageMetadata?.[item.applicationImage]?.alt || item.title + " in everyday use"} width={1200} height={700} sizes="100vw"/>{item.imageMetadata?.[item.applicationImage]?.caption && <p className="visually-hidden">{item.imageMetadata[item.applicationImage].caption}</p>}{item.featureAssets && <p className="editorial-image-caption">{item.featureAssets[0].caption}</p>}<div className="editorial-use-grid">{scenes.map(([title,text],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></section>
 <div className="editorial-stories">{stories.map(([title,text,image],index)=><section className={"editorial-story"+(index%2 ? " reverse" : "")} key={title}><Image src={item.editorialImages?.[index] || image} alt={item.imageMetadata?.[image]?.alt || item.title + " — " + title} width={700} height={700} sizes="(max-width:700px) 90vw, 45vw"/>{item.imageMetadata?.[image]?.caption && <p className="visually-hidden">{item.imageMetadata[image].caption}</p>}<div><h3>{title}</h3><p>{item.editorialDescriptions?.[index] || text}</p></div></section>)}</div>
 </div>;
}
