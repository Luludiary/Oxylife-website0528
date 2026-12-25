"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
export function QualityCarousel({steps}) {
 const [active,setActive]=useState(0);
 const [hovered,setHovered]=useState(false);
 const [focused,setFocused]=useState(false);
 const [paused,setPaused]=useState(false);
 const [hidden,setHidden]=useState(false);
 useEffect(()=>{ const sync=()=>setHidden(document.hidden); sync(); document.addEventListener("visibilitychange",sync); return ()=>document.removeEventListener("visibilitychange",sync); },[]);
 useEffect(()=>{if(hovered||focused||paused||hidden||steps.length<2)return; const timer=setInterval(()=>setActive(i=>(i+1)%steps.length),5000);return ()=>clearInterval(timer);},[hovered,focused,paused,hidden,steps.length]);
 if(!steps.length)return null;
 const step=steps[active % steps.length];
 const move=direction=>setActive(i=>(i+direction+steps.length)%steps.length);
 return <section className="quality-carousel" aria-label="Quality control inspections" aria-roledescription="carousel"
 onMouseEnter={()=>setHovered(true)} onMouseLeave={()=>setHovered(false)}
 onFocusCapture={event=>{if(event.target.matches(":focus-visible"))setFocused(true);}}
 onBlurCapture={event=>{if(!event.currentTarget.contains(event.relatedTarget))setFocused(false);}}>
 <div className="quality-carousel-image"><Image src={step.image} alt={step.title} fill sizes="100vw" quality={86}/>
 {steps.length>1 && [-1,1].map(direction=><button className={"gallery-bubble "+(direction<0?"previous":"next")} type="button" key={direction} aria-label={direction<0?"Previous inspection":"Next inspection"} onClick={()=>move(direction)}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={direction<0?"m14 6-6 6 6 6":"m10 6 6 6-6 6"}/></svg></button>)}
 </div>
 <div className="quality-carousel-caption" aria-live={hovered||focused||paused?"polite":"off"}><span>{String(active+1).padStart(2,"0")} / {String(steps.length).padStart(2,"0")}</span><h3>{step.title}</h3><p>{step.text}</p></div>
 <div className="quality-carousel-controls">{steps.map((s,i)=><button key={s.title} className={i===active?"is-active":""} type="button" aria-label={"Show "+s.title} aria-current={i===active?"true":undefined} onClick={()=>setActive(i)}/>)}<button className="quality-play-toggle" type="button" onClick={()=>setPaused(p=>!p)}>{paused?"Play":"Pause"}</button></div>
 </section>;
}
