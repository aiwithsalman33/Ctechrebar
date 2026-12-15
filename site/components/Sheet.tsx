"use client";

import { useState } from "react";
import { Elevation, Section } from "./Beam";
import { sampleBeam, schedule } from "@/lib/bbs";

const WHY: Record<string, string> = {
  "01": "Bottom bars carry the pull along the underside of the beam. They run full length and turn up at each end to anchor in the column.",
  "02": "Top bars take over near the supports, where the beam wants to open at the top. They also give the links something to hang from.",
  "03": "Links wrap all the other bars together and resist shear. Their spacing matters most close to the columns.",
  "04": "Side bars control cracking on the faces of a deep beam. They are small and easy to forget, which is why they get their own mark.",
};

export default function Sheet() {
  const [on, setOn] = useState("01");
  const rows = schedule(sampleBeam);
  const r = rows.find((x) => x.mark === on)!;
  return (
    <div className="sheet">
      <div className="sheet-draw">
        <Elevation s={sampleBeam} on={on} hover={(m) => m && setOn(m)} />
        <Section s={sampleBeam} on={on} />
      </div>
      <div className="sheet-side">
        <fieldset className="marks">
          <legend className="sr">Bar mark</legend>
          {rows.map((x) => (
            <label key={x.mark}>
              <input type="radio" name="mark" checked={on === x.mark} onChange={() => setOn(x.mark)} />
              <span><b>{x.mark}</b>{x.what}</span>
            </label>
          ))}
        </fieldset>
        <div aria-live="polite">
          <p className="callout">{r.count} T{r.size}-{r.mark}{r.mark === "03" ? `-${sampleBeam.spacing}` : ""}</p>
          <p>{WHY[on]}</p>
        </div>
        <p className="fine">Sample beam B1, for illustration only.</p>
      </div>
    </div>
  );
}
