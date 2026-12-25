import Link from 'next/link';
import { notFound } from 'next/navigation';
import { solutions } from '../data';
import '../solutions.css';
export function generateStaticParams(){return solutions.map(s=>({slug:s.slug}))}
export async function generateMetadata({params}){const {slug}=await params;const s=solutions.find(s=>s.slug===slug);return s?{title:s.label+' Drinkware Solutions',description:s.intro,alternates:{canonical:'/solutions/'+s.slug}}:{title:'Solution not found'}}
export default async function SolutionDetail({params}){const {slug}=await params;const s=solutions.find(s=>s.slug===slug);if(!s)notFound();return <main className="solutions-page sol-detail"><nav className="sol-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/solutions">Solutions</Link><span>/</span><span>{s.label}</span></nav>
<section className="sol-hero"><div><p className="sol-eyebrow">{s.label}</p><h1>{s.title}</h1><p>{s.intro}</p><Link className="sol-button" href="/contact">Discuss your project</Link> <a href="#solution-process" className="sol-text-link">Explore the approach</a></div><img src={s.image} alt={s.alt} fetchPriority="high"/></section><div id="solution-process" className="sol-detail-body">
<h2>Plan your {s.label.toLowerCase()} project.</h2>
<div className="solution-steps">{s.sections.map(([title,body],i)=>
<section key={title}><p className="sol-eyebrow">{String(i+1).padStart(2,'0')}</p><h3>{title}</h3><p>{body}</p></section>)}</div></div>
<section className="solution-next">
  <img src="/images/solutions/private-label-design.png" alt="Color samples and drinkware components" loading="lazy" />
  <div><h2>From concept to sample.</h2><p>{s.summary}</p><nav><Link href="/products">Compare products</Link><Link href="/oem-odm">Customization options</Link><Link href="/factory">Production</Link><Link href="/quality">Quality checks</Link><Link href="/project-stories">Customer projects</Link></nav></div></section>
<aside className="sol-related"><h2>Explore Other Directions</h2><nav>{solutions.filter(x=>x.slug!==slug).map(x=><Link key={x.slug} href={'/solutions/'+x.slug}><img src={x.image} alt={x.alt} loading="lazy" />{x.label}</Link>)}</nav></aside>
<section className="sol-cta"><p className="sol-eyebrow">Your next project</p><h2>Start with a Clear Brief</h2><p>Share the product direction, quantities and destination, together with the desired timing and any artwork or packaging requirements.</p><Link className="sol-button" href="/contact">Discuss Your Project</Link></section></main>}
