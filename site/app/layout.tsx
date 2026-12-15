import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Providers from "@/components/Providers";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "lenis/dist/lenis.css";
import "./globals.css";
import "./pages.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://ctechrebar.com"),
  title: { default: "CTech Rebar | Rebar shop drawings and bar bending schedules, UAE", template: "%s | CTech Rebar" },
  description:
    "Rebar shop drawings and bar bending schedules for towers, bridges and landmarks across the Gulf since 2006. One Za’abeel, SeaWorld Abu Dhabi, Al Wakrah Bypass Road.",
  openGraph: { siteName: "CTech Rebar", type: "website", locale: "en_GB", images: [{ url: "/photos/one-zaabeel.jpg" }] },
};
export const viewport: Viewport = { themeColor: "#121a36" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        <noscript>
          <style>{`.hero-copy{visibility:visible!important}`}</style>
        </noscript>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        {children}
        <Footer />
        <i className="scan-edge" aria-hidden="true" />
        <Providers />
      </body>
    </html>
  );
}
