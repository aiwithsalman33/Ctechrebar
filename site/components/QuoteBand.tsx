import Link from "next/link";
import { contact } from "@/lib/content";

export default function QuoteBand() {
  return (
    <section className="contact" data-head="rust" aria-labelledby="quote-h">
      <h2 id="quote-h">Ready for a quote?</h2>
      <div className="contact-body">
        <p>Tell us the project, the approximate tonnage and when the steel is due on site. We will price it from your structural drawings.</p>
        <div className="contact-actions">
          <Link className="btn btn-light" href="/get-a-quote">Get a quote</Link>
          <a className="link" href={contact.whatsapp.href} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
