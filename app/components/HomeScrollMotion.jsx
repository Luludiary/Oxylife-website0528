"use client";

import { useEffect } from "react";

export default function HomeScrollMotion() {
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    const sections = [...document.querySelectorAll(".od-main > section:not(.od-hero)")];
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.dataset.entered = "";
        observer.unobserve(target);
      }
    }, { threshold: 0, rootMargin: "0px 0px -36px 0px" });

    for (const section of sections) {
      section.dataset.reveal = "";
      observer.observe(section);
    }

    return () => {
      observer.disconnect();
      for (const section of sections) {
        delete section.dataset.reveal;
        delete section.dataset.entered;
      }
    };
  }, []);

  return null;
}
