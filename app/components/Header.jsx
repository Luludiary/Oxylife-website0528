"use client";

import Link from "next/link";
import Image from "next/image";
import "./navigation-menus.css";
import { industryLinks } from "../solutions/industry-links";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const solutionDiscovery = [
  { href: "/solutions", label: "Solutions Overview" },
  { href: "/project-stories", label: "Project Stories" },
];

const productLinks = [
  { href: "/products/coffee-cups", label: "Coffee Cups" },
  { href: "/products/tumblers", label: "Tumblers" },
  { href: "/products/smart-bottles", label: "Smart Bottles" },
  { href: "/products/water-bottles", label: "Water Bottles" },
  { href: "/products/sports-bottles", label: "Sports Bottles" },
  { href: "/products/kids-bottles", label: "Kids Bottles" },
  { href: "/products/plastic-drinkware", label: "Plastic Drinkware" },
  { href: "/products/glass-drinkware", label: "Glass Drinkware" },
  { href: "/products/lunch-boxes", label: "Lunch Boxes" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [atTop, setAtTop] = useState(true);
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [hidden, setHidden] = useState(false);
  const headerRef = useRef(null);
  const pointerInside = useRef(false);
  const keyboardInside = useRef(false);
  useEffect(() => {
    let previousY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setAtTop(y < 20);
      if (y < 20 || open || pointerInside.current || keyboardInside.current) setHidden(false);
      else if (y > previousY + 3) setHidden(true);
      else if (y < previousY - 3) setHidden(false);
      previousY = y;
    };
    const onPointer = event => { if (event.clientY <= 28) setHidden(false); };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive:true});
    window.addEventListener("pointermove", onPointer, {passive:true});
    return () => { window.removeEventListener("scroll",onScroll); window.removeEventListener("pointermove",onPointer); };
  }, [open, pathname]);
  useEffect(() => { setHidden(false); setActiveMenu(null); setOpen(false); }, [pathname]);
  useEffect(() => {
    const closeOutside = event => {
      if (!headerRef.current?.contains(event.target)) setActiveMenu(null);
    };
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  function closeNavigation() {
    setOpen(false);
    setActiveMenu(null);
  }

  const menu = (key, label, isCurrent, contents) => (
    <div
      className={`nav-dropdown nav-controlled nav-${key} ${isCurrent ? "is-active" : ""}`}
      onPointerEnter={event => {
        if (event.pointerType === "mouse" && window.matchMedia("(min-width: 981px)").matches) setActiveMenu(key);
      }}
      onPointerLeave={() => {
        if (window.matchMedia("(min-width: 981px)").matches) setActiveMenu(current => current === key ? null : current);
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActiveMenu(current => current === key ? null : current);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          event.currentTarget.querySelector("button")?.focus();
          setActiveMenu(null);
        }
      }}
    >
      <button type="button" className="nav-menu-button" aria-expanded={activeMenu === key}
        aria-controls={key + "-navigation"} onClick={() => setActiveMenu(current => current === key ? null : key)}>
        {label}
      </button>
      <div className="nav-dropdown-menu" id={key + "-navigation"} hidden={activeMenu !== key}>
        {contents}
      </div>
    </div>
  );

  const categoryLink = item => (
    <Link key={item.href} href={item.href} onClick={closeNavigation}>{item.label}</Link>
  );
  const stainless = [0, 1, 3, 4, 5, 2].map(index => productLinks[index]);

  return (
    <header ref={headerRef} className={"site-header home-header" + (isHome ? " is-home-overlay" : "") + (isHome && atTop && !activeMenu && !open ? " home-header-transparent" : "") + (hidden && !open ? " is-scroll-hidden" : "")}
      onPointerEnter={() => { pointerInside.current=true; setHidden(false); }}
      onPointerLeave={() => { pointerInside.current=false; }}
      onFocusCapture={() => { keyboardInside.current=true; setHidden(false); }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) keyboardInside.current=false; }}>
      <div className="nav-wrap">
        <Link className="brand" href="/" aria-label="OXYDIARY home">
          <Image
            src="/images/oxydiary-wordmark.png"
            alt="OxyDiary"
            width={740}
            height={166}
            unoptimized
            priority
          />
          <span>CUSTOM DRINKWARE MANUFACTURER</span>
        </Link>
        <Link className="od-mobile-quote" href="/contact" onClick={closeNavigation}>Get a quote</Link>
        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
        </button>
        <nav className={`main-nav ${open ? "is-open" : ""}`}>
          {menu("products", "Products", pathname.startsWith("/products"), (
            <div className="products-mega-grid">
              <div className="products-mega-discover">
                <p>Discover</p>
                <Link href="/products/new-arrivals" onClick={closeNavigation}>New arrivals</Link>
                <Link href="/products/best-sellers" onClick={closeNavigation}>Best sellers</Link>
                <Link href="/products#design" onClick={closeNavigation}>New design series</Link>
              </div>
              <div>
                <p>Drinkware</p>
                {stainless.map(categoryLink)}
              </div>
              <div>
                <p>More collections</p>
                {[7, 6, 8].map(index => categoryLink(productLinks[index]))}
              </div>
              <Link href="/products" className="products-mega-feature" onClick={closeNavigation}>
                <Image src="/images/solutions/retail-drinkware-collection.png" width={395} height={405}
                  alt="Coordinated drinkware collection with bottles, tumblers and mugs" sizes="(max-width: 980px) 0px, 350px" />
                <span>Explore the range</span>
              </Link>
            </div>
          ))}
          {menu("solutions", "Solutions", pathname.startsWith("/solutions") || pathname.startsWith("/project-stories"), (
            <div className="solutions-mega-grid">
              <div className="solutions-mega-row solutions-mega-head">
                <p>By Market</p>
                <p>Discover More</p>
              </div>
              {industryLinks.map(({ key, label, href }, index) => (
                <div className="solutions-mega-row" key={key}>
                  <Link href={href} onClick={closeNavigation}>{label}</Link>
                  {solutionDiscovery[index] && (
                    <Link href={solutionDiscovery[index].href} onClick={closeNavigation}>
                      {solutionDiscovery[index].label}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          ))}
          <Link href="/oem-odm" className={pathname === "/oem-odm" ? "is-active" : ""} onClick={closeNavigation}>Customization</Link>
          {menu("manufacturing", "Company", pathname === "/factory" || pathname === "/quality" || pathname === "/about", (
            <>
              <Link href="/about" onClick={closeNavigation}>About Us</Link>
              <Link href="/factory" onClick={closeNavigation}>Factory &amp; Capabilities</Link>
              <Link href="/quality" onClick={closeNavigation}>Quality &amp; Compliance</Link>
            </>
          ))}
          {menu("resources", "Resources", pathname.startsWith("/resources") || pathname === "/faq", (
            <>
              <Link href="/resources" onClick={closeNavigation}>Knowledge</Link>
              <Link href="/faq" onClick={closeNavigation}>FAQ</Link>
            </>
          ))}
          <Link className="quote-link" href="/contact" onClick={() => setOpen(false)}>
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}

