import type { Metadata } from "next";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import Page from "@/components/Page";
import Photo from "@/components/Photo";
import ProjectCard from "@/components/ProjectCard";
import SendBand from "@/components/SendBand";
import { byTonnes, kinds, projectBySlug, projects, raft } from "@/lib/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name}, ${p.place}`,
    description: `${p.line} ${p.scope}`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { images: [{ url: `/photos/${p.slug}.jpg`, alt: p.alt }] },
  };
}

export default async function Project({ params }: Props) {
  const p = projectBySlug((await params).slug);
  if (!p) notFound();
  const kind = kinds[p.kind];
  const i = projects.indexOf(p);
  const next = [1, 2].map((k) => projects[(i + k) % projects.length]);
  const facts: [string, string][] = [["Location", p.place], ["Structure", kind.label], ...(p.years ? [["Years", p.years] as [string, string]] : []), ...p.team];
  return (
    <Page>
      <section className={`case${p.img[0] / p.img[1] > 1.3 ? " is-wide" : ""}`} data-head="city">
        <div className="case-text">
          <h1>{p.name}</h1>
          <p className="lede">{p.line}</p>
          <dl className="facts">{facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
        <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
          <Photo src={p.slug} alt={p.alt} size={p.img} sizes="(max-width: 800px) 100vw, 60vw" focus={p.focus} mode="lens" eager />
        </ViewTransition>
      </section>

      {(p.tonnes || p.drawings) && (
        <section className="sec sec-film figures" data-head="steel" data-seen>
          <div className="fig-nums">
            {p.tonnes && <p><strong>{p.tonnes.toLocaleString("en-GB")}</strong>tonnes of reinforcement</p>}
            {p.drawings && <p><strong>{p.drawings}</strong>drawings issued</p>}
          </div>
          {p.tonnes && (
            <ul className="ranks" aria-label="Tonnage compared with our other projects">
              {byTonnes.map((q) => (
                <li key={q.slug} className={q === p ? "me" : undefined}>
                  <span>{q.name}</span>
                  <i style={{ width: `${(q.tonnes! / byTonnes[0].tonnes!) * 100}%` }} />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="sec prose-2" data-head="city">
        <div>
          <h2>The project</h2>
          <p>{p.about}</p>
          <p><strong>{p.scope}</strong></p>
        </div>
        <div>
          <h2>What this kind of structure asks for</h2>
          <p>{kind.asks}</p>
          <ul className="ticked">{kind.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </section>

      {p.slug === "grande-downtown" && (
        <section className="wide-photo" data-head="steel">
          <Photo {...raft} sizes="100vw" mode="lens" />
          <p>Foundation reinforcement during a pour. Site photo from the Grande project file.</p>
        </section>
      )}

      <section className="sec sec-haze" data-head="city">
        <h2 className="h-side">More projects</h2>
        <div className="pair">{next.map((q) => <ProjectCard key={q.slug} p={q} sizes="(max-width: 800px) 92vw, 46vw" />)}</div>
        <p className="after"><Link className="btn btn-ink" href="/projects">See all projects</Link></p>
      </section>
      <SendBand />
    </Page>
  );
}
