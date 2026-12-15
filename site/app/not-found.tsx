import Link from "next/link";
import Page from "@/components/Page";

export default function NotFound() {
  return (
    <Page>
      <section className="sec first sec-film lost" data-head="steel">
        <h1>This sheet is not in the set.</h1>
        <p className="lede">The page may have moved, or the address has a typo.</p>
        <p className="after hero-actions"><Link className="btn" href="/">Go to the home page</Link> <Link className="link" href="/projects">See the projects</Link></p>
      </section>
    </Page>
  );
}
