import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/components/Page";
import Photo from "@/components/Photo";
import QuoteBand from "@/components/QuoteBand";
import { kinds, projects, recent, type KindId } from "@/lib/projects";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description: "Rebar shop drawings, bar bending schedules, steel optimisation and 3D rebar modelling for contractors in the UAE and across the Gulf.",
  alternates: { canonical: "/services" },
};

// One bar shape per service, drawn from the standard shape families
const SHAPES = ["M20 130V40H380V130", "M140 30H260V150H140V30L176 66", "M20 60H250M150 100H380", "M20 50H150L250 130H380"];

export default function Services() {
  return (
    <Page>
      <section className="case" data-head="city">
        <div className="case-text">
          <h1>We detail reinforcement. Nothing else.</h1>
          <p className="lede">Four services around one subject: getting the right bar, bent to the right shape, to the right place on site.</p>
        </div>
        <Photo src="recent-curved-tower" alt={recent[1].alt} size={recent[1].img} sizes="(max-width: 800px) 100vw, 50vw" mode="lens" eager />
      </section>
      <section className="sv-rows" data-head="city">
        {services.map((s, i) => (
          <Link key={s.slug} href={`/services/${s.slug}`} className="sv-row" data-seen>
            <svg viewBox="0 0 400 170" aria-hidden="true"><path pathLength={1} d={SHAPES[i]} /></svg>
            <span className="sv-text">
              <strong>{s.name}</strong>
              <span>{s.intro}</span>
            </span>
          </Link>
        ))}
      </section>
      <section className="sec sec-haze" data-head="city">
        <div className="head">
          <h2>Structures we know well.</h2>
          <p>Each type has its own difficult spots. These are the projects where we met them.</p>
        </div>
        <div className="kinds">
          {(Object.keys(kinds) as KindId[]).map((k) => {
            const ps = projects.filter((p) => p.kind === k);
            const lead = ps[0];
            return (
              <article key={k}>
                <Photo src={lead.slug} alt={lead.alt} size={lead.img} sizes="(max-width: 800px) 40vw, 15vw" focus={lead.focus} mode="still" />
                <div>
                  <h3>{kinds[k].plural}</h3>
                  <p>{kinds[k].points[0]}.</p>
                  <p>{ps.map((p, i) => <span key={p.slug}>{i > 0 && ", "}<Link href={`/projects/${p.slug}`}>{p.name}</Link></span>)}</p>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <QuoteBand />
    </Page>
  );
}
