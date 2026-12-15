import Link from "next/link";
import { contact } from "@/lib/content";

export default function SendBand() {
  return (
    <section className="contact" data-head="rust" aria-labelledby="send-h">
      <h2 id="send-h">Send us your drawings.</h2>
      <div className="contact-body">
        <p>Tell us the project, the approximate tonnage and when the steel is due on site. We will quote from your structural drawings.</p>
        <div className="contact-actions">
          <Link className="btn btn-light" href="/send-drawings">Start an enquiry</Link>
          <a className="link" href={contact.whatsapp.href} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
        </div>
      </div>
    </section>
  );
}
