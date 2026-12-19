"use client";

import { useState } from "react";
import Image from "next/image";
import ProjectCard from "./ProjectCard";
import { alsoWorkedOn, kinds, lookingBack, projects, recent, type KindId } from "@/lib/projects";

const used = (Object.keys(kinds) as KindId[]).filter((k) => projects.some((p) => p.kind === k));

export default function ProjectsIndex() {
  const [kind, setKind] = useState<KindId | "all">("all");
  const all = kind === "all";
  const now = recent.filter((r) => all || r.kind === kind);
  const past = lookingBack.filter((p) => all || p.kind === kind);
  return (
    <>
      <fieldset className="chips p-tools">
        <legend className="sr">Type of structure</legend>
        {(["all", ...used] as const).map((k) => (
          <label key={k}>
            <input type="radio" name="kind" checked={kind === k} onChange={() => setKind(k)} />
            <span>{k === "all" ? "All" : kinds[k].plural}</span>
          </label>
        ))}
      </fieldset>

      {now.length > 0 && (
        <section className="p-group" aria-labelledby="recent-h">
          <div className="p-head">
            <h2 id="recent-h">Recent projects</h2>
            <p>Tens of high-rise towers and villas</p>
          </div>
          <div className={all ? "trio" : "trio is-filtered"}>
            {now.map((r) => (
              <Image key={r.src} src={`/photos/${r.src}.jpg`} alt={r.alt} width={r.img[0]} height={r.img[1]} sizes="(max-width: 800px) 92vw, 40vw" loading="eager" />
            ))}
          </div>
        </section>
      )}

      <section className="p-group" aria-labelledby="past-h">
        <div className="p-head">
          <h2 id="past-h">Looking back over the past 20 years</h2>
        </div>
        <div className={all ? "p-wall" : "p-wall is-filtered"}>
          {past.map((p) => (
            <ProjectCard key={p.slug} p={p} sizes="(max-width: 800px) 92vw, 46vw" />
          ))}
        </div>
        {all && (
          <div className="also">
            <h3>We have also worked on</h3>
            <ul>
              {alsoWorkedOn.map((a) => (
                <li key={a.name}><strong>{a.name}</strong><span>{a.when}. {a.what}</span></li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </>
  );
}
