"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Smooth scrolling for the whole site, and the one-time "seen" class for sections that animate on arrival */
export default function Providers() {
  const path = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = (window.__lenis = new Lenis({ lerp: 0.11, anchors: true }));
    let raf = requestAnimationFrame(function tick(now) {
      lenis.raf(now);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      window.__lenis = undefined;
    };
  }, []);

  useEffect(() => {
    // Drop any scroll still in motion when the page changes
    const l = window.__lenis;
    l?.stop();
    l?.start();
    l?.resize();
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add("in");
          io.unobserve(e.target);
        }),
      { rootMargin: "0px 0px -14% 0px" },
    );
    document.querySelectorAll("[data-seen]:not(.in)").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);

  return null;
}
