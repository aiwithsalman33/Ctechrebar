import type { Metadata } from "next";
import Image from "next/image";
import Page from "@/components/Page";
import ProjectsIndex from "@/components/ProjectsIndex";
import SendBand from "@/components/SendBand";
import { alsoWorkedOn, recent } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Towers, bridges, malls, airports and landmarks in the UAE, Qatar and Kuwait, with the tonnage and drawings we produced for each.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <Page>
      <section className="sec first" data-head="city">
        <h1>Measured in tonnes, drawn bar by bar.</h1>
        <p className="lede">Seven of these projects alone add up to 234,000 tonnes of reinforcement.</p>
        <ProjectsIndex />
        <p className="fine after">Most pictures are project renders supplied to CTech Rebar.</p>
      </section>
      <section className="sec sec-haze" data-head="city">
        <div className="head">
          <h2>Recent towers and villas.</h2>
          <p>Alongside the landmarks, we detail high-rise towers and villas for developers and contractors in Dubai.</p>
        </div>
        <div className="trio">
          {recent.map((r) => (
            <Image key={r.src} src={`/photos/${r.src}.jpg`} alt={r.alt} width={r.img[0]} height={r.img[1]} sizes="(max-width: 800px) 92vw, 40vw" />
          ))}
        </div>
        <div className="also">
          <h3>We have also worked on</h3>
          <ul>{alsoWorkedOn.map((a) => <li key={a.name}><strong>{a.name}</strong><span>{a.what}</span></li>)}</ul>
        </div>
      </section>
      <SendBand />
    </Page>
  );
}
