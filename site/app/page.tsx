import Link from "next/link";
import Page from "@/components/Page";
import Story from "@/components/Story";
import DrawingToSchedule from "@/components/DrawingToSchedule";
import ProjectCard from "@/components/ProjectCard";
import Photo from "@/components/Photo";
import QuoteBand from "@/components/QuoteBand";
import { projectBySlug, raft } from "@/lib/projects";
import { services } from "@/lib/services";

const featured = ["one-zaabeel", "seaworld-abu-dhabi", "al-wakrah-bypass-road", "museum-of-the-future", "grande-downtown"].map((s) => projectBySlug(s)!);

export default function Home() {
  return (
    <Page>
      <Story />
      <section className="sec" data-head="city">
        <div className="head">
          <h2>From a drawing to steel you can order.</h2>
          <p>Contractors send us structural drawings. We send back sheets that show every bar, and a schedule that tells the yard exactly what to cut and bend.</p>
        </div>
        <DrawingToSchedule />
      </section>
      <section className="sec sec-join" data-head="city" aria-labelledby="sv-h">
        <h2 id="sv-h" className="h-side">What we do</h2>
        <ul className="big-list">
          {services.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`}>
                <strong>{s.name}</strong>
                <span>{s.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="sec sec-haze" data-head="city">
        <div className="head">
          <h2>You have probably driven past our work.</h2>
          <p>Open a project to read what we detailed, and how much of it there was.</p>
        </div>
        <div className="mosaic">
          {featured.map((p) => <ProjectCard key={p.slug} p={p} sizes="(max-width: 800px) 92vw, 58vw" />)}
        </div>
        <p className="after"><Link className="btn btn-ink" href="/projects">See all projects</Link></p>
      </section>
      <section className="split sec-film" data-head="steel">
        <Photo {...raft} sizes="(max-width: 800px) 100vw, 58vw" mode="lens" />
        <div className="split-text">
          <h2>Someone has to fix every bar we draw.</h2>
          <p>That is who we draw for. Every sheet passes DORME’s own software check and then three levels of checking by our engineers, so errors are caught in our office and not on your site.</p>
          <p><Link className="link" href="/how-we-work">See how we check</Link></p>
        </div>
      </section>
      <section className="sec sec-haze tease" data-head="city">
        <h2>We wrote our own software for this.</h2>
        <div>
          <p>It is called DORME. Our R&amp;D department has developed it over the years to make detailing faster and more accurate, and to check every sheet before a person does.</p>
          <p><Link className="btn btn-ink" href="/dorme">Try the DORME demo</Link></p>
        </div>
      </section>
      <QuoteBand />
    </Page>
  );
}
