import type { Metadata } from "next";
import Page from "@/components/Page";
import QuoteBand from "@/components/QuoteBand";
import DrawingGallery from "@/components/DrawingGallery";

export const metadata: Metadata = {
  title: "Drawings",
  description: "Rebar shop drawings by CTech Rebar, sheet by sheet: pile caps, rafts, columns, core walls, beams, post-tensioned slabs and bridges, from projects in the UAE, Qatar and Kuwait.",
  alternates: { canonical: "/drawings" },
};

export default function Drawings() {
  return (
    <Page>
      <section className="sec first" data-head="city">
        <h1>Our drawings, sheet by sheet.</h1>
        <p className="lede">Real sheets from our projects: pile caps, rafts, columns, core walls, beams, post-tensioned slabs and bridges. Open any sheet and zoom in to read the bar marks.</p>
        <DrawingGallery />
        <p className="fine after">Sheets are shown as issued. Project names and logos in the title blocks belong to their owners.</p>
      </section>
      <QuoteBand />
    </Page>
  );
}
