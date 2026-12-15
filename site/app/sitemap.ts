import type { MetadataRoute } from "next";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/projects", "/services", "/dorme", "/how-we-work", "/company", "/send-drawings", "/contact", ...projects.map((p) => `/projects/${p.slug}`), ...services.map((s) => `/services/${s.slug}`)];
  return paths.map((u) => ({ url: `https://ctechrebar.com${u}` }));
}
