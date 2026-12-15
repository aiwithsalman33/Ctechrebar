"use client";

import { useState } from "react";
import { Elevation, Schedule, Section } from "./Beam";
import { clearGap, sampleBeam, schedule, type BeamSpec } from "@/lib/bbs";

type Control = { key: keyof BeamSpec; label: string; min: number; max: number; step: number; unit: string };
const SLIDERS: Control[] = [
  { key: "length", label: "Beam length", min: 4000, max: 9600, step: 200, unit: "mm" },
  { key: "depth", label: "Beam depth", min: 500, max: 700, step: 50, unit: "mm" },
  { key: "count", label: "Bottom bars", min: 2, max: 8, step: 1, unit: "" },
  { key: "spacing", label: "Link spacing", min: 100, max: 300, step: 25, unit: "mm" },
];

export default function DormeDemo() {
  const [s, setS] = useState<BeamSpec>(sampleBeam);
  const [on, setOn] = useState<string | null>(null);
  const rows = schedule(s);
  const gap = clearGap(s);
  const need = Math.max(25, s.main);
  const ok = gap >= need;
  return (
    <div className="dorme">
      <form className="dorme-in" onSubmit={(e) => e.preventDefault()}>
        {SLIDERS.map((c) => (
          <label key={c.key} className="range">
            <span>{c.label}</span>
            <output>{s[c.key].toLocaleString("en-GB")} {c.unit}</output>
            <input type="range" min={c.min} max={c.max} step={c.step} value={s[c.key]} onChange={(e) => setS({ ...s, [c.key]: +e.target.value })} style={{ "--p": `${((s[c.key] - c.min) / (c.max - c.min)) * 100}%` } as React.CSSProperties} />
          </label>
        ))}
        <fieldset className="switch">
          <legend>Bottom bar size</legend>
          {[16, 20, 25, 32].map((d) => (
            <label key={d}>
              <input type="radio" name="main" checked={s.main === d} onChange={() => setS({ ...s, main: d })} />
              <span>T{d}</span>
            </label>
          ))}
        </fieldset>
        <p className={ok ? "check" : "check bad"} role="status">
          <strong>{ok ? "Bottom bars fit" : "Bottom bars are too close"}</strong>
          {gap > 0 ? `${Math.floor(gap)} mm clear between bars. This demo asks for at least ${need} mm.` : "The bars overlap. Use fewer bars or a smaller size."}
        </p>
      </form>
      <div className={ok ? "dorme-out" : "dorme-out bad"}>
        <div className="dorme-draw">
          <Elevation s={s} on={on} hover={setOn} />
          <Section s={s} on={on} />
        </div>
        <Schedule rows={rows} on={on} hover={setOn} caption="The schedule recalculates as you change the beam." />
      </div>
    </div>
  );
}
