import type { Metadata } from "next";
import Page from "@/components/Page";
import FourChecks from "@/components/FourChecks";
import Photo from "@/components/Photo";
import QuoteBand from "@/components/QuoteBand";
import { raft } from "@/lib/projects";

export const metadata: Metadata = {
  title: "How we work",
  description: "From structural drawings to checked shop drawings and schedules: how CTech Rebar plans, details, checks and revises reinforcement.",
  alternates: { canonical: "/how-we-work" },
};

const STEPS: [string, string][] = [
  ["You send the drawings", "Structural drawings, general notes and your programme. If something is missing, we ask for it at the start."],
  ["We read them and list the questions", "Where two drawings disagree, or a detail cannot be built, you get a clear question to pass to the engineer."],
  ["We detail in the order you build", "Foundations first, then floor by floor or pour by pour, so the sheets you need next are the ones we finish next."],
  ["Every sheet is checked four times", "First by DORME’s own software check, then at three levels by people, with the schedule beside the sheet."],
  ["You submit and we respond", "When the consultant’s comments come back, we close them out and issue the next revision."],
  ["Site builds and we stay close", "Pours move and openings shift. We update the drawings and tell you which bars changed."],
];

export default function How() {
  return (
    <Page>
      <section className="split first-split sec-film" data-head="steel">
        <div className="split-text">
          <h1>Checked four times before a bar is cut.</h1>
          <p className="lede">On screen, a mistake takes minutes to fix. On site, it can stop a pour.</p>
        </div>
        <Photo {...raft} sizes="(max-width: 800px) 100vw, 55vw" mode="lens" eager />
      </section>
      <section className="sec" data-head="city">
        <div className="head">
          <h2>Four checks, four stages of fixing mistakes, four steps toward perfection.</h2>
          <p>Each check catches a different kind of mistake. Scroll to watch each stage find one and fix it.</p>
        </div>
        <FourChecks />
      </section>
      <section className="sec sec-haze" data-head="city">
        <h2 className="h-side">From first drawing to last pour</h2>
        <ol className="steps">{STEPS.map(([a, b]) => <li key={a}><h3>{a}</h3><p>{b}</p></li>)}</ol>
      </section>
      <section className="sec prose-2" data-head="city">
        <div>
          <h2>When the programme moves</h2>
          <p>It will. We add people when you need to catch up and release them when the site slows down. As far as possible, we do normal modifications free of charge.</p>
        </div>
        <div>
          <h2>When the drawings are wrong</h2>
          <p>We tell you promptly. If the approved drawings disagree with each other, or a required lap would waste an unusual amount of steel, you hear about it. Where we can, we suggest an alternative for your engineer to review.</p>
        </div>
      </section>
      <QuoteBand />
    </Page>
  );
}
