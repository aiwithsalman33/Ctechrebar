import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/components/Page";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact C Tech Rebar Solutions FZE in Ras Al Khaimah, UAE, by phone, email or WhatsApp.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <Page>
      <section className="sec first sec-film contact-page" data-head="steel">
        <h1>Talk to us.</h1>
        <dl>
          <div><dt>Email</dt><dd><a href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          <div><dt>Phone, UAE</dt><dd><a href={contact.uae.href}>{contact.uae.label}</a></dd></div>
          <div><dt>WhatsApp, India</dt><dd><a href={contact.whatsapp.href} target="_blank" rel="noreferrer">{contact.whatsapp.label}</a></dd></div>
          <div>
            <dt>Office</dt>
            <dd className="small">C Tech Rebar Solutions FZE<br />{contact.address}<br /><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noreferrer">Open in Google Maps</a></dd>
          </div>
        </dl>
        <p className="lede">Have drawings ready? <Link href="/send-drawings">Start an enquiry</Link> and we will quote from them.</p>
      </section>
    </Page>
  );
}
