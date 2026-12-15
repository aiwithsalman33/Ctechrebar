"use client";

import { useState } from "react";
import { CUT_SIZE, demand, plans, STOCK } from "@/lib/bbs";

const m = (mm: number) => `${(mm / 1000).toFixed(2)} m`;

export default function CutCompare() {
  const [mode, setMode] = useState<"apart" | "together">("apart");
  const p = plans[mode];
  const saved = plans.apart.bars - plans.together.bars;
  return (
    <div className="cutc">
      <div className="cutc-top">
        <fieldset className="switch">
          <legend>How should we cut these bars?</legend>
          {([["apart", "One mark at a time"], ["together", "All marks together"]] as const).map(([v, label]) => (
            <label key={v}>
              <input type="radio" name="cut" checked={mode === v} onChange={() => setMode(v)} />
              <span>{label}</span>
            </label>
          ))}
        </fieldset>
        <dl className="cutc-out" aria-live="polite">
          <div><dt>Stock bars used</dt><dd>{p.bars}</dd></div>
          <div><dt>Left as offcuts</dt><dd>{p.wastePc.toFixed(1)}%</dd></div>
          <div><dt>Offcut weight</dt><dd>{Math.round(p.wasteKg)} kg</dd></div>
        </dl>
      </div>
      <div className="rack" style={{ "--rows": plans.apart.bars } as React.CSSProperties} role="img" aria-label={`${p.bars} stock bars, ${p.wastePc.toFixed(1)} percent left over`}>
        {Array.from({ length: plans.apart.bars }, (_, i) => (
          <i key={i} className="stock" style={{ "--r": i, opacity: i < p.bars ? 1 : 0 } as React.CSSProperties} />
        ))}
        {p.left.map((l, i) =>
          l > 0 ? <span key={`${mode}${i}`} className="offcut" style={{ "--r": i, left: `${(1 - l / STOCK) * 100}%`, width: `${(l / STOCK) * 100}%` } as React.CSSProperties}>{l > 900 ? m(l) : ""}</span> : null,
        )}
        {[...p.pieces].sort((a, b) => (a.id < b.id ? -1 : 1)).map((x) => (
          <b key={x.id} className={`piece m-${x.mark}`} style={{ "--r": x.bar, left: `${(x.at / STOCK) * 100}%`, width: `${(x.length / STOCK) * 100}%` } as React.CSSProperties}>
            {x.mark}
          </b>
        ))}
      </div>
      <p className="fine">
        Worked example, not a project result: {demand.reduce((a, d) => a + d.count, 0)} bars of T{CUT_SIZE} in four lengths ({demand.map((d) => `${d.mark} ${m(d.length)}`).join(", ")}) cut from 12 m stock.
        Planning them together saves {saved === 1 ? "one full bar" : `${saved} full bars`} here.
      </p>
    </div>
  );
}
