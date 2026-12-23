import Link from "next/link";
import Logo from "./Logo";
import { contact } from "@/lib/content";
import { projects } from "@/lib/projects";
import { services } from "@/lib/services";

export default function Footer() {
  return (
    <footer className="footer" data-head="steel">
      <div className="footer-top">
        <Link href="/" aria-label="CTech Rebar home">
          <Logo className="footer-logo" />
        </Link>
        <address>
          <strong>C Tech Rebar Solutions FZE</strong>
          <span>{contact.address}</span>
          <a href={`mailto:${contact.email}`}>{contact.email}</a>
          <span>UAE <a href={contact.uae.href}>{contact.uae.label}</a></span>
          <span>India, WhatsApp <a href={contact.whatsapp.href} target="_blank" rel="noreferrer">{contact.whatsapp.label}</a></span>
        </address>
      </div>
      <nav className="footer-nav" aria-label="Footer">
        <div>
          <h2><Link href="/services">Services</Link></h2>
          <ul>{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2><Link href="/projects">Projects</Link></h2>
          <ul>{projects.slice(0, 6).map((p) => <li key={p.slug}><Link href={`/projects/${p.slug}`}>{p.name}</Link></li>)}</ul>
        </div>
        <div>
          <h2><Link href="/company">Company</Link></h2>
          <ul>
            <li><Link href="/drawings">Our drawings</Link></li>
            <li><Link href="/how-we-work">How we work</Link></li>
            <li><Link href="/dorme">DORME software</Link></li>
            <li><Link href="/get-a-quote">Get a quote</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
      </nav>
    </footer>
  );
}
