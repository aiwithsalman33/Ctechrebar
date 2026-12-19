import type { Metadata } from "next";
import Page from "@/components/Page";
import ProjectsIndex from "@/components/ProjectsIndex";
import QuoteBand from "@/components/QuoteBand";
import { stats } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: "20+ years of rebar detailing: recent high-rise towers and villas, and two decades of towers, bridges, malls, airports and landmarks in the Gulf.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <Page>
      <section className="sec first" data-head="city">
        <h1>Measured in tonnes, drawn bar by bar.</h1>
        <ul className="p-stats">
          {stats.map((s) => <li key={s.value}><strong>{s.value}</strong><span>{s.unit}</span></li>)}
        </ul>
        <ProjectsIndex />
        <p className="fine after">Most pictures are project renders supplied to CTech Rebar.</p>
      </section>
      <QuoteBand />
    </Page>
  );
}
