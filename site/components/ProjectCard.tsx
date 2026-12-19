import { ViewTransition } from "react";
import Link from "next/link";
import Photo from "./Photo";
import { size, type Project } from "@/lib/projects";

export default function ProjectCard({ p, sizes, className = "", eager }: { p: Project; sizes: string; className?: string; eager?: boolean }) {
  return (
    <Link href={`/projects/${p.slug}`} className={`p-card ${className}`}>
      <ViewTransition name={`photo-${p.slug}`} share="morph" default="none">
        <Photo src={p.slug} alt={p.alt} size={p.img} sizes={sizes} focus={p.focus} eager={eager} />
      </ViewTransition>
      <span className="p-card-text">
        <span className="p-card-row">
          <strong>{p.name}</strong>
          <span className="p-card-when">{p.years}</span>
        </span>
        <span className="p-card-row">
          <span>{p.place}</span>
          {size(p) && <span className="p-card-size">{size(p)}</span>}
        </span>
      </span>
    </Link>
  );
}
