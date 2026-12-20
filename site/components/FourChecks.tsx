"use client";

import { useEffect, useRef, useState } from "react";

const CHECKS = [
  { who: "The software", found: "Two links in the same place", text: "DORME checks its own output first. It looks for duplicate bars, missing marks and dimensions that do not add up." },
  { who: "The detailer", found: "A lap outside the specified span location", text: "The detailer draws the bars from the structural drawings and specifications, then checks them bar by bar. They look for ways to optimise and cut wastage, and confirm that every lap falls at the specified span locations." },
  // TODO: client sending new text for checks 3 and 4
  { who: "A second engineer", found: "Links too far apart near the support", text: "Someone who did not draw it reads the sheet cold. They check spacing, cover and whether the bars can be fixed on site." },
  { who: "The team leader", found: "Four bars drawn, three scheduled", text: "The drawing and the schedule are checked against each other, then released together under one revision." },
];

export default function FourChecks() {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const steps = [...ref.current!.querySelectorAll<HTMLElement>(".fc-step")];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(steps.indexOf(e.target as HTMLElement))), { rootMargin: "-50% 0px -49% 0px" });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // Link positions: evenly spaced in the middle, two errors planted on purpose
  const links = Array.from({ length: 25 }, (_, i) => 74 + i * 35.5);
  const st = (i: number) => (at === i ? "err now" : at > i ? "err done" : "err");
  return (
    <div ref={ref} className="fc">
      <div className="fc-sheet" aria-hidden="true">
        <svg viewBox="0 0 1000 560">
          <rect className="paper" x="8" y="8" width="984" height="544" rx="4" />
          <path className="conc" d="M40 120H110V150H890V120H960V400H890V360H110V400H40Z" />
          {links.filter((_, i) => ![1, 2, 14].includes(i)).map((x) => <path key={x} className="b" d={`M${x} 164V346`} />)}
          {/* 1: doubled link */}
          <g className={st(0)}><path className="b" d={`M${links[14]} 164V346`} /><path className="b wrong" d={`M${links[14] + 8} 164V346`} /><rect x={links[14] - 22} y="140" width="52" height="230" rx="6" className="ring" /></g>
          {/* 3: links missing beside the support */}
          <g className={st(2)}><path className="b fix" d={`M${links[1]} 164V346`} /><path className="b fix" d={`M${links[2]} 164V346`} /><rect x="60" y="140" width="138" height="230" rx="6" className="ring" /></g>
          <path className="b big" d="M66 215V168H934V215" />
          <path className="b big" d="M66 296V342H934V296" />
          {/* 2: lap moves away from midspan */}
          <g className={st(1)}><g className="lap"><path className="b big" d="M400 332H520" /><rect x="388" y="316" width="144" height="42" rx="6" className="ring" /></g></g>
          <g className="mini">
            <text x="60" y="456">Bottom bars on the drawing</text><text x="430" y="456">4 T25</text>
            <text x="60" y="500">Bottom bars in the schedule</text>
            <g className={st(3)}><text className="wrong-t" x="430" y="500">3 T25</text><text className="right-t" x="430" y="500">4 T25</text><rect x="414" y="472" width="96" height="40" rx="6" className="ring" /></g>
          </g>
          <g className="stamp">{CHECKS.map((c, i) => <path key={c.who} className={at > i || (at === 3 && i === 3) ? "ok" : ""} d={`M${640 + i * 78} 478l14 15l26 -32`} />)}</g>
        </svg>
      </div>
      <ol className="fc-steps">
        {CHECKS.map((c, i) => (
          <li key={c.who} className={at === i ? "fc-step now" : "fc-step"}>
            <h3>{c.who}</h3>
            <p>{c.text}</p>
            <p className="found"><span>Example of a catch</span>{c.found}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
