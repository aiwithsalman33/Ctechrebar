"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "./Logo";
import { contact } from "@/lib/content";

const LINKS = [
  ["/projects", "Projects"],
  ["/drawings", "Drawings"],
  ["/services", "Services"],
  ["/dorme", "DORME"],
  ["/how-we-work", "How we work"],
  ["/company", "Company"],
] as const;

export default function Header() {
  const ref = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path; // following a link closes the menu by itself
  const here = (h: string) => path === h || path.startsWith(h + "/");

  // The header takes its colours from whichever section is under it
  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    let lastY = -1;
    let still = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      still = scrollY === lastY ? still + 1 : 0;
      lastY = scrollY;
      if (still > 8 && still % 20) return;
      const y = el.offsetHeight / 2;
      let tone = "city";
      let bg = "";
      document.querySelectorAll<HTMLElement>("[data-head]").forEach((s) => {
        const b = s.getBoundingClientRect();
        if (b.top > y || b.bottom <= y) return;
        tone = s.dataset.head!;
        // The 3D story draws its own background, so the header stays clear over it
        bg = s.classList.contains("story") ? "transparent" : getComputedStyle(s).backgroundColor;
      });
      if (el.dataset.tone !== tone) el.dataset.tone = tone;
      if (bg && el.style.backgroundColor !== bg) el.style.backgroundColor = bg;
    };
    tick();
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.documentElement.classList.add("menu-open");
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenAt(null);
      toggle.current?.focus();
    };
    const wide = matchMedia("(min-width: 1001px)");
    const shut = () => setOpenAt(null);
    addEventListener("keydown", key);
    wide.addEventListener("change", shut);
    return () => {
      removeEventListener("keydown", key);
      wide.removeEventListener("change", shut);
      document.documentElement.classList.remove("menu-open");
      window.__lenis?.start();
    };
  }, [open]);

  return (
    <header ref={ref} className={open ? "header is-open" : "header"} data-tone="city">
      <Link href="/" className="header-logo" aria-label="CTech Rebar home">
        <Logo />
      </Link>
      <nav className="nav-wide" aria-label="Main">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className="nav-link" aria-current={here(href) ? "page" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      <div className="header-end">
        <Link href="/get-a-quote" className="nav-cta">Get a quote</Link>
        <button ref={toggle} className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpenAt(open ? null : path)}>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M3 11H29" />
            <path d="M3 21H29" />
          </svg>
        </button>
      </div>
      <nav id="menu" className="menu" aria-label="Menu" inert={!open}>
        {[["/", "Home"] as const, ...LINKS, ["/get-a-quote", "Get a quote"] as const, ["/contact", "Contact"] as const].map(([href, label]) => (
          <Link key={href} href={href} onClick={() => setOpenAt(null)} aria-current={(href === "/" ? path === "/" : here(href)) ? "page" : undefined}>
            {label}
          </Link>
        ))}
        <p>
          <a href={contact.uae.href}>{contact.uae.label}</a>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </nav>
    </header>
  );
}
