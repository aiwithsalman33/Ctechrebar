import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/components/Page";
import DormeDemo from "@/components/DormeDemo";
import QuoteBand from "@/components/QuoteBand";

export const metadata: Metadata = {
  title: "DORME, our rebar detailing software",
  description: "DORME is the rebar detailing software CTech Rebar developed in-house to produce drawings and bending schedules faster and check them automatically.",
  alternates: { canonical: "/dorme" },
};

export default function Dorme() {
  return (
    <Page>
      <section className="sec first sec-film" data-head="steel">
        <h1>Change one number. Every bar follows.</h1>
        <p className="lede">DORME is our own rebar detailing software, developed over the years by our R&amp;D department to increase efficiency and accuracy across many projects. It helps make us one of the most advanced rebar detailing companies, delivering quality drawings and BBS at a competitive rate.</p>
      </section>
      <section className="sec sec-film sec-join" data-head="steel" aria-labelledby="demo-h">
        <div className="head">
          <h2 id="demo-h">Try the idea.</h2>
          <p>Make the beam longer or squeeze in another bar. The drawing, schedule and weight update together.</p>
        </div>
        <DormeDemo />
        <p className="fine after">This is a small demo made for this website to show the principle. It is not the DORME interface and not a design tool.</p>
      </section>
      <section className="sec prose-2" data-head="city">
        <div>
          <h2>Why we built our own</h2>
          <p>Off-the-shelf tools are made for everyone. We detail reinforcement all day, so we wanted software that works the way our detailers do and can follow more than one country’s design code.</p>
          <p>It also means we can keep improving it. When a project teaches us something, the next version can check for it.</p>
        </div>
        <div>
          <h2>What it does for your project</h2>
          <dl className="gets">
            <div><dt>One source for drawing and schedule</dt><dd>so a bar cannot be drawn one way and ordered another</dd></div>
            <div><dt>A first check on everything</dt><dd>before any of our engineers open the sheet</dd></div>
            <div><dt>Faster revisions</dt><dd>when a level, opening or bar size changes late</dd></div>
            <div><dt>Less wasted steel</dt><dd>with laps, cutting lengths and duplicates in view from the start</dd></div>
          </dl>
          <p><Link className="link" href="/how-we-work">See the checks that follow</Link></p>
        </div>
      </section>
      <QuoteBand />
    </Page>
  );
}
