"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import Link from "next/link";
import { scenes, stats } from "@/lib/content";
import { frameAt, SCREENS, span, STAT_AT } from "@/lib/timeline";
import type { Engine } from "@/lib/three/engine";

gsap.registerPlugin(SplitText);

const NOTE = "The structures shown are illustrations, not models of the named projects.";

export default function Story() {
  const root = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".stage")!;
    const canvas = canvasRef.current!;
    const header = document.querySelector<HTMLElement>(".header")!;
    const hero = el.querySelector<HTMLElement>(".hero-copy")!;
    const layers = [...el.querySelectorAll<HTMLElement>("[data-world]")];
    const statEls = [...el.querySelectorAll<HTMLElement>(".stat")];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(pointer: coarse)").matches;
    const lite = coarse || innerWidth < 800;

    let alive = true;
    let engine: Engine | null = null;
    let raf = 0;
    let last = performance.now();
    let onScreen = true;
    let split: SplitText | null = null;
    const ctx = gsap.context(() => {});

    const paint = (now: number) => {
      raf = requestAnimationFrame(paint);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const box = el.getBoundingClientRect();
      const t = Math.max(0, -box.top / stage.clientHeight);
      const f = frameAt(Math.min(t, SCREENS));

      const bar = header.offsetHeight / stage.clientHeight / 2;
      const tone = f.line > bar ? "steel" : "city";
      if (el.dataset.head !== tone) header.dataset.tone = el.dataset.head = tone;

      if (!onScreen) return;
      const out = span(f.t, 0.02, 0.3);
      hero.style.opacity = String(1 - out);
      hero.style.pointerEvents = out > 0.5 ? "none" : "";
      hero.inert = out > 0.9;
      statEls.forEach((s, i) => {
        const k = span(f.t, STAT_AT - 0.1 + i * 0.22, STAT_AT + 0.1 + i * 0.22);
        s.style.setProperty("--k", String(k));
      });
      const leave = String(1 - span(t, SCREENS + 0.15, SCREENS + 0.5));
      for (const l of layers) {
        l.style.opacity = leave;
        const i = Number(l.dataset.index);
        const city = l.dataset.world === "city";
        const show = city ? f.city === i && f.line < 1 && f.t > 1.9 : f.steel === i && f.line > 0;
        l.style.visibility = show ? "visible" : "hidden";
        if (show) l.style.clipPath = city ? `inset(${f.line * 100}% 0 0 0)` : `inset(0 0 ${(1 - f.line) * 100}% 0)`;
      }
      engine?.render(f, dt);
    };

    const reveal = (fast: boolean) => {
      hero.style.visibility = "visible";
      ctx.add(() => {
        if (reduced || fast) {
          if (engine) engine.intro = { slide: 0, b1: 1, b2: 1 };
          gsap.from(hero, { opacity: 0, duration: 0.4 });
          return;
        }
        split = SplitText.create(hero.querySelector("h1")!, { type: "lines", mask: "lines" });
        const tl = gsap.timeline();
        if (engine)
          tl.to(engine.intro, { slide: 0, duration: 0.75, ease: "power3.out" }, 0)
            .to(engine.intro, { b1: 1, duration: 0.6, ease: "power2.inOut" }, 0.5)
            .to(engine.intro, { b2: 1, duration: 0.75, ease: "power3.inOut" }, 0.92);
        tl.from(split.lines, { yPercent: 105, duration: 0.95, stagger: 0.11, ease: "power4.out" }, engine ? 0.55 : 0)
          .from(hero.querySelectorAll(".hero-sub, .hero-actions"), { opacity: 0, duration: 0.6, stagger: 0.12 }, "-=0.5")
          .add(() => split?.revert());
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse") engine?.pointer(e.clientX, e.clientY);
    };
    const onResize = () => engine?.resize();
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting));
    seen.observe(el);

    (async () => {
      let fast = scrollY > 40;
      try {
        fast ||= sessionStorage.getItem("ctech-intro") === "1";
        sessionStorage.setItem("ctech-intro", "1");
      } catch {}
      try {
        const { Engine } = await import("@/lib/three/engine");
        if (!alive) return;
        engine = new Engine(canvas, { lite, reduced });
        // Build the three structures while the visitor reads the hero
        const idle = () => {
          if (alive && engine?.warm()) setTimeout(idle, 350);
        };
        setTimeout(idle, fast ? 100 : 2800);
      } catch {
        stage.classList.add("no-gl");
      }
      await document.fonts.ready;
      if (!alive) return;
      reveal(fast);
    })();

    raf = requestAnimationFrame(paint);
    addEventListener("pointermove", onMove, { passive: true });
    addEventListener("resize", onResize);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      removeEventListener("pointermove", onMove);
      removeEventListener("resize", onResize);
      seen.disconnect();
      split?.revert();
      ctx.revert();
      engine?.dispose();
    };
  }, []);

  return (
    <section ref={root} className="story" data-head="steel" data-first style={{ height: `calc(${SCREENS + 1} * 100svh)` }}>
      <div className="stage">
        <canvas ref={canvasRef} aria-hidden="true" />

        <div className="hero-copy">
          <h1>The steel inside the skyline.</h1>
          <p className="hero-sub">
            Rebar shop drawings and bar bending schedules for the Gulf’s largest structures, since 2006.
          </p>
          <div className="hero-actions">
            <Link className="btn" href="/send-drawings">Send us your drawings</Link>
            <Link className="link" href="/projects">See the projects</Link>
          </div>
        </div>

        <div className="layer stats" data-world="steel" data-index={-1}>
          {stats.map((s) => (
            <p className="stat" key={s.value}>
              <strong>{s.value}</strong>
              <span>{s.unit}</span>
            </p>
          ))}
        </div>

        {scenes.map((s, i) => (
          <div key={s.city}>
            <div className="layer caption is-city" data-world="city" data-index={i}>
              <h2>{s.city}</h2>
              {i === 0 && <p className="hint">Move your cursor over it to see inside, or keep scrolling.</p>}
              <p className="note">{NOTE}</p>
            </div>
            <div className="layer caption is-steel" data-world="steel" data-index={i}>
              <h2>{s.steel}</h2>
              <dl>
                {s.facts.map(([name, what]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{what}</dd>
                  </div>
                ))}
              </dl>
              <p className="note" aria-hidden="true">{NOTE}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
