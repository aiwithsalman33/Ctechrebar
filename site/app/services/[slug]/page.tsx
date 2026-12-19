import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Page from "@/components/Page";
import CutCompare from "@/components/CutCompare";
import DrawingToSchedule from "@/components/DrawingToSchedule";
import JointViewer from "@/components/JointViewer";
import Sheet from "@/components/Sheet";
import ProjectCard from "@/components/ProjectCard";
import QuoteBand from "@/components/QuoteBand";
import { projectBySlug } from "@/lib/projects";
import { serviceBySlug, services } from "@/lib/services";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? { title: s.name, description: s.seo, alternates: { canonical: `/services/${s.slug}` } } : {};
}

const shows: Record<string, { title: string; text: string; dark?: boolean; node: React.ReactNode }> = {
  "rebar-shop-drawings": { title: "Read a sheet the way site does.", text: "Choose a bar mark to see where it goes and why it is there.", node: <Sheet /> },
  "bar-bending-schedules": { title: "One beam, four bar marks, one total.", text: "Point at a row to find its bars in the drawing.", node: <DrawingToSchedule /> },
  "steel-optimisation": { title: "Same bars, two cutting plans.", text: "Switch between them and watch the offcuts.", node: <CutCompare /> },
  "3d-rebar-modelling": { title: "Where a column meets four beams.", text: "Every bar here wants the same space. Turn the joint and look inside.", dark: true, node: <JointViewer /> },
};

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const show = shows[slug];
  const next = services[(services.indexOf(s) + 1) % services.length];
  return (
    <Page>
      <section className={`sec first ${show.dark ? "sec-film" : "sec-haze"}`} data-head={show.dark ? "steel" : "city"}>
        <h1>{s.title}</h1>
        <p className="lede">{s.intro}</p>
      </section>
      <section className={`sec ${show.dark ? "sec-film sec-join" : ""}`} data-head={show.dark ? "steel" : "city"}>
        <div className="head">
          <h2>{show.title}</h2>
          <p>{show.text}</p>
        </div>
        {show.node}
      </section>
      <section className="sec sec-haze prose-2" data-head="city">
        <div>
          <h2>{s.name}</h2>
          {s.body.map((b) => <p key={b.slice(0, 20)}>{b}</p>)}
          <h3>What we need from you</h3>
          <ul className="ticked">{s.need.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
        <div>
          <h2>What you receive</h2>
          <dl className="gets">{s.get.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
      </section>
      <section className="sec" data-head="city">
        <h2 className="h-side">Some of the projects behind us</h2>
        <div className="trio-cards">
          {s.related.map((r) => <ProjectCard key={r} p={projectBySlug(r)!} sizes="(max-width: 800px) 92vw, 30vw" />)}
        </div>
        <p className="next-line">Next service: <Link href={`/services/${next.slug}`}>{next.name}</Link></p>
      </section>
      <QuoteBand />
    </Page>
  );
}
