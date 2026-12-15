import type { Metadata } from "next";
import Page from "@/components/Page";
import EnquiryForm from "@/components/EnquiryForm";
import { faqs } from "@/lib/services";

export const metadata: Metadata = {
  title: "Send drawings",
  description: "Request a quote for rebar shop drawings and bar bending schedules. Tell us the project, tonnage and dates, and attach your structural drawings.",
  alternates: { canonical: "/send-drawings" },
};

export default function Send() {
  return (
    <Page>
      <section className="sec first" data-head="city">
        <h1>Send us your drawings.</h1>
        <p className="lede">Tell us what you are building and when the steel is due. Fill in what you know and leave the rest.</p>
        <EnquiryForm />
      </section>
      <section className="sec sec-haze faq" data-head="city">
        <h2>Questions people ask first</h2>
        <div>
          {faqs.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </Page>
  );
}
