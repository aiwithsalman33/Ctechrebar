import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", "/drawings", "/services", "/dorme", "/how-we-work", "/company", "/get-a-quote", "/contact", ...projects.map((p) => `/projects/${p.slug}`), ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((u) => ({ url: `https://ctechrebar.com${u}` }));
}
