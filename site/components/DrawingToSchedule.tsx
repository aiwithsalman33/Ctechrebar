"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Elevation, Schedule } from "./Beam";
import { sampleBeam, schedule } from "@/lib/bbs";

const rows = schedule(sampleBeam);

/** Bars lift off the drawing and file themselves into the schedule */
export default function DrawingToSchedule() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<string | null>(null);

  useEffect(() => {
    const el = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || el.dataset.done) return;
    const q = gsap.utils.selector(el);
    const total = q("[data-total]")[0];
    const ctx = gsap.context(() => {});
    const trs = rows.map((r) => q(`tr[data-mark="${r.mark}"]`)[0]);
    const tags = q(".tag");
    const bars = rows.map((r) => q(`.bar[data-mark="${r.mark}"]`)[0]);
    ctx.add(() => gsap.set([...trs.flatMap((t) => [...t.children]), ...tags, total], { opacity: 0 }));

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        ctx.add(() => {
          const tl = gsap.timeline({ defaults: { ease: "power3.inOut" }, onComplete: () => void (el.dataset.done = "1") });
          tl.to(tags, { opacity: 1, duration: 0.4, stagger: 0.08 });
          let sum = 0;
          rows.forEach((r, i) => {
            const glyph = trs[i].querySelector<SVGElement>(".glyph")!;
            const a = bars[i].getBoundingClientRect();
            const b = glyph.getBoundingClientRect();
            const at = 0.45 + i * 0.5;
            const from = sum;
            sum += r.kg;
            const n = { v: from };
            tl.add(() => bars[i].classList.add("on"), at)
              .set(glyph.closest("td"), { opacity: 1 }, at)
              .fromTo(glyph, { x: a.left + a.width / 2 - b.left - b.width / 2, y: a.top + a.height / 2 - b.top - b.height / 2, scaleX: a.width / b.width, scaleY: a.height / b.height }, { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.95 }, at)
              .to([...trs[i].children].filter((c) => !c.contains(glyph)), { opacity: 1, duration: 0.35 }, at + 0.75)
              .set(total, { opacity: 1 }, at + 0.6)
              .to(n, { v: sum, duration: 0.5, ease: "none", onUpdate: () => void (total.textContent = `${n.v.toFixed(1)} kg`) }, at + 0.7)
              .add(() => bars[i].classList.remove("on"), at + 1.15);
          });
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      ctx.revert();
      total.textContent = `${(total as HTMLElement).dataset.total} kg`;
    };
  }, []);

  return (
    <div ref={ref} className="d2s">
      <Elevation s={sampleBeam} on={on} hover={setOn} />
      <Schedule rows={rows} on={on} hover={setOn} caption="Sample beam B1. Sizes and cutting lengths in millimetres. For illustration only." />
    </div>
  );
}
