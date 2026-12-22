"use client";

import { useEffect, useRef, useState } from "react";

type Check = { who: string; text: string; found?: string };

const CHECKS: Check[] = [
  { who: "The software", found: "Two links in the same place", text: "DORME checks its own output first. It looks for duplicate bars, missing marks and dimensions that do not add up." },
  { who: "The detailer", found: "Laps in the wrong zone, and an 11.5 m bar where a 12 m bar fits", text: "The detailer draws the bars from the structural drawings and specifications, then checks them bar by bar. They look for ways to optimise and cut wastage, and confirm that every lap falls at the specified span locations." },
  { who: "The checking engineer", text: "Someone who did not draw it reads the sheet cold. They check spacing, cover and whether the bars can be fixed on site." },
  { who: "The team leader", text: "A final check of the drawings covers everything else: the interface with neighbouring pours or the existing structure, and any particular requirement of the client." },
];

// Beam elevation: top bar y=206, bottom bar y=274, laps sit 7px inside them
const LINKS = [44, 80, 116, 152, 188, 224, ...Array.from({ length: 16 }, (_, i) => 352 + i * 35.2)];
const DOUBLED = 152;
const box = (x: number, top: boolean) => ({ x: x - 10, y: top ? 196 : 256, width: 80, height: 28, rx: 5 });
const Tick = ({ x, y, c = "tick" }: { x: number; y: number; c?: string }) => <path className={c} d={`M${x - 11} ${y}l8 8l15 -17`} />;
const Cross = ({ x, y, c = "cross" }: { x: number; y: number; c?: string }) => <path className={c} d={`M${x - 9} ${y - 9}l18 18m0 -18l-18 18`} />;
// The checking engineer's highlight steps through these in turn
const HOPS = [box(345, false), box(585, true), box(810, false), { x: 872, y: 194, width: 26, height: 92, rx: 5 }];

export default function FourChecks() {
  const ref = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  useEffect(() => {
    const steps = [...ref.current!.querySelectorAll<HTMLElement>(".fc-step")];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setAt(steps.indexOf(e.target as HTMLElement))), { rootMargin: "-50% 0px -49% 0px" });
    steps.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const st = (i: number) => `s${i}${at === i ? " now" : at > i ? " done" : ""}`;
  return (
    <div ref={ref} className="fc">
      <div className="fc-sheet" aria-hidden="true">
        <svg viewBox="0 0 1000 560">
          <defs>
            <pattern id="fc-hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <path className="hatch" d="M0 0V14" />
            </pattern>
          </defs>
          <rect className="paper" x="8" y="8" width="984" height="544" rx="4" />

          {/* 4: whole sheet signed off */}
          <rect className={`${st(3)} v wash`} x="16" y="16" width="968" height="430" rx="4" />

          {/* Concrete: beam running through an RC column into an existing wall */}
          <path className="conc" d="M20 190H250V60H330V190H900V290H330V430H250V290H20Z" />
          <rect className="wall" x="900" y="60" width="60" height="370" />
          <path className="edge" d="M20 190H250V60M330 60V190H900M20 290H250V430M330 430V290H900M900 60V430M960 60V430" />
          <path className="edge" d="M238 60H282l5 -9l8 18l5 -9H342M238 430H282l5 -9l8 18l5 -9H342M888 60H922l4 -9l8 18l4 -9H972M888 430H922l4 -9l8 18l4 -9H972M20 178V230l-9 6l18 12l-9 6V302" />

          {/* Bars */}
          {LINKS.map((x) => <path key={x} className="b" d={`M${x} 200V280`} />)}
          <path className="b big" d="M20 206H888V274H20" />
          <path className="b big" d="M810 267h60" />

          {/* 1: doubled link, caught and removed */}
          <g className={st(0)}>
            <path className="b wrong" d={`M${DOUBLED + 8} 200V280`} />
            <rect className="mark" x={DOUBLED - 16} y="184" width="40" height="112" rx="6" />
          </g>

          {/* 2: top lap moves to midspan, bottom lap moves to the support; 11.5 m bar becomes 12 m */}
          <g className={st(1)}>
            <rect className="v bad" {...box(345, true)} />
            <rect className="v bad" {...box(585, false)} />
            <Cross x={375} y={170} c="v cross" />
            <Cross x={615} y={318} c="v cross" />
            <g className="lap lap-t"><path className="b big" d="M345 213h60" /></g>
            <g className="lap lap-b"><path className="b big" d="M585 267h60" /></g>
            <rect className="v late hl" {...box(585, true)} />
            <rect className="v late hl" {...box(345, false)} />
            <rect className="v late hl" {...box(810, false)} />
            <Tick x={615} y={166} c="v late tick" />
            <Tick x={375} y={314} c="v late tick" />
            <Tick x={840} y={314} c="v late tick" />
            <g className="v late">
              <rect className="tag-ok" x="690" y="84" width="140" height="34" rx="4" />
              <Tick x={714} y={98} />
              <text className="tag-t" x="738" y="109">12 m</text>
              <path className="lead" d="M830 101H852V143" />
            </g>
            <g className="v">
              <rect className="tag-bad" x="690" y="126" width="140" height="34" rx="4" />
              <Cross x={712} y={143} />
              <text className="tag-t" x="738" y="151">11.5 m</text>
              <path className="lead" d="M830 143H852V200" />
            </g>
          </g>

          {/* 3: the checking engineer goes lap to lap */}
          <g className={st(2)}>
            {HOPS.map((h, i) => <rect key={i} className="hop hl" {...h} style={{ animationDelay: `${i}s` }} />)}
          </g>

          {/* Labels */}
          <path className="lead" d="M290 394H350" />
          <circle className="dot" cx="290" cy="394" r="4" />
          <rect className="lbl-box" x="350" y="378" width="160" height="32" rx="3" />
          <text className="lbl" x="430" y="401" textAnchor="middle">RC COLUMN</text>

          {/* 4: interface with the existing structure, then approved */}
          <g className={st(3)}>
            <text className="v lbl" x="888" y="46" textAnchor="end">EXISTING STRUCTURE</text>
            <path className="v lead" d="M620 52H888" />
            <g className="v late approved">
              <circle cx="620" cy="350" r="30" />
              <path d="M606 351l10 10l19 -21" />
              <text x="620" y="410" textAnchor="middle">APPROVED</text>
            </g>
          </g>

          <text className="lbl" x="40" y="492">BEAM ELEVATION</text>
          <path className="lead" d="M40 502H232" />
          <g className="stamp">{CHECKS.map((c, i) => <path key={c.who} className={at > i || (at === 3 && i === 3) ? "ok" : ""} d={`M${640 + i * 78} 478l14 15l26 -32`} />)}</g>
        </svg>
      </div>
      <ol className="fc-steps">
        {CHECKS.map((c, i) => (
          <li key={c.who} className={at === i ? "fc-step now" : "fc-step"}>
            <h3>{c.who}</h3>
            <p>{c.text}</p>
            {c.found && <p className="found"><span>Example of a catch</span>{c.found}</p>}
          </li>
        ))}
      </ol>
    </div>
  );
}
