import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/components/Page";
import Photo from "@/components/Photo";
import QuoteBand from "@/components/QuoteBand";
import { projectBySlug, projects, recent } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Company",
  description: "CTech Rebar started in 2006, founded by structural engineer Ajith Kumar. We have detailed reinforcement for projects in the UAE, Qatar, Kuwait and Hong Kong.",
  alternates: { canonical: "/company" },
};

const TIMELINE: { year: string; text: string; slug?: string }[] = [
  { year: "2006", text: "The firm starts in India, specialising in one thing: reinforcement detailing. The Dubai Mall is on our list that same year.", slug: "the-dubai-mall" },
  { year: "2008", text: "Dubai International Airport, where we detail for Laing O’Rourke and Al Naboodah.", slug: "dubai-international-airport" },
  { year: "2011", text: "Work begins on Al Mafraq Hospital in Abu Dhabi and North Gate Mall in Qatar.", slug: "al-mafraq-hospital" },
  { year: "2013", text: "We join the Midfield Terminal at Abu Dhabi International Airport.", slug: "abu-dhabi-airport-midfield-terminal" },
  { year: "2014", text: "Al Wakrah Bypass Road in Qatar, still our largest job: 80,000 tonnes and more than 5,000 sheets. Doha Metro starts alongside it.", slug: "al-wakrah-bypass-road" },
  { year: "2016", text: "Sabah Al-Salem University City takes us to Kuwait, with 21,000 tonnes to detail.", slug: "sabah-al-salem-university-city" },
  { year: "2017", text: "One Za’abeel, the Museum of the Future, the mall at Dubai Hills and Jumeirah Gate Towers all start in the same year.", slug: "one-zaabeel" },
  { year: "2019", text: "SeaWorld Abu Dhabi: 40,000 tonnes over two years.", slug: "seaworld-abu-dhabi" },
  { year: "2020", text: "Grande in Downtown Dubai, with 3,000 sheets from the basements up.", slug: "grande-downtown" },
];
const PLACES = ([["United Arab Emirates", "UAE"], ["Qatar", "Qatar"], ["Kuwait", "Kuwait"]] as const).map(([name, c]) => ({ name, list: projects.filter((p) => p.country === c) }));

export default function Company() {
  return (
    <Page>
      <section className="case is-tall" data-head="city">
        <div className="case-text">
          <h1>Twenty years inside the concrete.</h1>
          <p className="lede">Most of what we draw is never seen again. The concrete is poured and the steel disappears inside it. We are fine with that.</p>
        </div>
        <Photo src="recent-three-towers" alt={recent[0].alt} size={recent[0].img} sizes="(max-width: 800px) 100vw, 40vw" focus="50% 30%" mode="lens" eager />
      </section>
      <section className="sec founder" data-head="city">
        <h2>Started by an engineer who knew the site.</h2>
        <div>
          <p>Ajith Kumar worked in the UAE for several years as a structural engineer and project manager before starting the company. That is where the idea came from: detail reinforcement with the needs of the project in mind, not only the drawing.</p>
          <p>CTech is built around that experience. Our teams in India and the UAE are organised to deliver drawings when the programme needs them, and every team leader has more than 15 years of detailing experience.</p>
          <p><strong>Ajith Kumar</strong><br />Founder and head of CTech, India and Middle East</p>
        </div>
      </section>
      <section className="sec sec-film" data-head="steel">
        <h2 className="h-side">Since 2006</h2>
        <ol className="tl">
          {TIMELINE.map((t) => {
            const p = t.slug ? projectBySlug(t.slug) : undefined;
            return (
              <li key={t.year} data-seen>
                <div>
                  <h3>{t.year}</h3>
                  <p>{t.text}</p>
                </div>
                {p && (
                  <Link href={`/projects/${p.slug}`} className="p-card" aria-label={p.name}>
                    <Photo src={p.slug} alt={p.alt} size={p.img} sizes="(max-width: 800px) 80vw, 34vw" focus={p.focus} />
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </section>
      <section className="sec" data-head="city">
        <h2>What you can expect from us.</h2>
        <div className="expect">
          <div><h3>We take your side of the problem</h3><p>Contractors pay for wasted steel and lost days. We look for both while we draw, and tell you what we find.</p></div>
          <div><h3>We flex with your programme</h3><p>Teams grow and shrink with the site. You should not have to rebuild your programme around your detailer.</p></div>
          <div><h3>We speak up early</h3><p>If the approved drawings disagree, or a detail will waste steel, you hear it from us before the bars are cut.</p></div>
        </div>
      </section>
      <section className="sec sec-haze" data-head="city">
        <h2 className="h-side">Where we have worked</h2>
        <dl className="places">
          {PLACES.map((c) => (
            <div key={c.name}>
              <dt>{c.name}</dt>
              <dd>{c.list.map((p, i) => <span key={p.slug}>{i > 0 && ", "}<Link href={`/projects/${p.slug}`}>{p.name}</Link></span>)}</dd>
            </div>
          ))}
          <div><dt>Hong Kong</dt><dd>West Kowloon Terminus, Station North</dd></div>
        </dl>
      </section>
      <QuoteBand />
    </Page>
  );
}
