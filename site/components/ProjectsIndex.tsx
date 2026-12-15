"use client";

import { useState } from "react";
import Link from "next/link";
import ProjectCard from "./ProjectCard";
import { byTonnes, kinds, projects, size, type KindId } from "@/lib/projects";

const used = (Object.keys(kinds) as KindId[]).filter((k) => projects.some((p) => p.kind === k));
const MAX = byTonnes[0].tonnes!;

export default function ProjectsIndex() {
  const [kind, setKind] = useState<KindId | "all">("all");
  const [view, setView] = useState<"photos" | "scale">("photos");
  const list = projects.filter((p) => kind === "all" || p.kind === kind);
  const scale = [...list].sort((a, b) => (b.tonnes ?? 0) - (a.tonnes ?? 0));
  return (
    <>
      <div className="p-tools">
        <fieldset className="chips">
          <legend className="sr">Type of structure</legend>
          {(["all", ...used] as const).map((k) => (
            <label key={k}>
              <input type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} />
              <span>{k === "all" ? "All" : kinds[k].plural}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="switch">
          <legend className="sr">View</legend>
          {([["photos", "Photos"], ["scale", "By tonnage"]] as const).map(([v, l]) => (
            <label key={v}>
              <input type="radio" name="view" checked={view === v} onChange={() => setView(v)} />
              <span>{l}</span>
            </label>
          ))}
        </fieldset>
      </div>
      {view === "photos" ? (
        <div className={kind === "all" ? "p-wall" : "p-wall is-filtered"}>
          {list.map((p, i) => (
            <ProjectCard key={p.slug} p={p} eager={i < 2} sizes="(max-width: 800px) 92vw, 46vw" />
          ))}
        </div>
      ) : (
        <ul className="project-list">
          {scale.map((p) => (
            <li key={p.slug}>
              <Link href={`/projects/${p.slug}`}>
                <span className="p-name"><strong>{p.name}</strong><span>{p.years ? `${p.place}, ${p.years}` : p.place}</span></span>
                <span className="p-bar">{p.tonnes ? <i style={{ width: `${(p.tonnes / MAX) * 100}%` }} /> : null}</span>
                <span className="p-num">
                  {p.tonnes && <b>{p.tonnes.toLocaleString("en-GB")} tonnes</b>}
                  {p.drawings && <span>{p.drawings} drawings</span>}
                  {!size(p) && <span>Figures not listed</span>}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
