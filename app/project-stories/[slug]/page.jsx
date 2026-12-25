import Link from 'next/link';
import { notFound } from 'next/navigation';
import { stories } from '../stories';
import './story.css';

export const dynamicParams = false;
export function generateStaticParams() { return stories.map(({slug}) => ({slug})); }
export async function generateMetadata({params}) {
 const {slug}=await params;
 const story=stories.find(item=>item.slug===slug);
 if(!story)return {};
 const title=story.name+' | Custom Drinkware Project';
 return {title,description:story.summary,alternates:{canonical:'/project-stories/'+slug},openGraph:{title,description:story.summary,type:'article',images:[{url:story.hero.src,alt:story.hero.alt}]}};
}
function StoryImage({photo,priority=false,className=''}) {
 return <figure className={'journal-photo '+className}><img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':undefined}/><figcaption>{photo.caption}</figcaption></figure>;
}
export default async function ProjectStory({params}) {
 const {slug}=await params;
 const index=stories.findIndex(item=>item.slug===slug);
 if(index<0)notFound();
 const story=stories[index];
 const next=stories[(index+1)%stories.length];
 const url='https://oxylifediary.com/project-stories/'+story.slug;
 const schema={'@context':'https://schema.org','@graph':[
  {'@type':'Article','@id':url+'#article',headline:story.name+': '+story.headline,description:story.summary,image:[story.hero,...story.media].map(photo=>'https://oxylifediary.com'+photo.src),mainEntityOfPage:url,author:{'@type':'Organization',name:'OxyDiary',url:'https://oxylifediary.com'},publisher:{'@type':'Organization',name:'OxyDiary',url:'https://oxylifediary.com'},articleSection:story.category},
  {'@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Project Stories',item:'https://oxylifediary.com/project-stories'},{'@type':'ListItem',position:2,name:story.name,item:url}]}
 ]};
 return <main className="project-journal">
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\u003c')}}/>
  <nav className="journal-breadcrumb" aria-label="Breadcrumb"><Link href="/project-stories">Project Stories</Link><span aria-hidden="true">/</span><span>{story.name}</span></nav>
  <article>
   <header className="journal-header"><p className="journal-eyebrow">COLLABORATION {story.id} / {story.category}</p><h1>{story.name}</h1><p className="journal-deck">{story.headline}</p></header>
   <StoryImage photo={story.hero} priority className="journal-cover"/>
   <div className="journal-prose journal-intro"><p>{story.intro}</p></div>
   {story.media[1]&&<StoryImage photo={story.media[1]} className="journal-context"/>}
   <section className="journal-prose"><h2>{story.heading}</h2><p>{story.body}</p></section>
   {story.media.length>2&&<div className={'journal-photo-pair '+(story.media.length===3?'journal-photo-single':'')}>{story.media.slice(2).map(photo=><StoryImage key={photo.src} photo={photo}/>)}</div>}
   <div className="journal-prose"><p>{story.closing}</p></div>
   <StoryImage photo={story.media[0]} className="journal-original"/>
   <aside className="journal-about"><div><p className="journal-eyebrow">ABOUT THE PROJECT</p><h2>{story.name}</h2><p>{story.about}</p></div><div><p className="journal-eyebrow">PROJECT DETAILS</p><ul>{story.scope.map(item=><li key={item}>{item}</li>)}</ul></div></aside>
  </article>
  <section className="journal-contact"><h2>Your identity. An everyday object.</h2><p>Explore custom drinkware, decoration and packaging for your next project.</p><Link href="/contact">Discuss Your Project </Link></section>
  <nav className="journal-footer" aria-label="Project navigation"><Link href="/project-stories#across-industries">← All Project Stories</Link><Link href={'/project-stories/'+next.slug}>Next: {next.name} →</Link></nav>
 </main>;
}
