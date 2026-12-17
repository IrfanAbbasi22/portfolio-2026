import type { Metadata } from "next";
import { fontVariables } from "@/lib/fonts";
import Header from "@/components/layout/Header";
import HamburgerMenu from "@/components/layout/HamburgerMenu";
import Footer from "@/components/layout/Footer";
import Preloader from "@/components/transitions/Preloader";
import PageTransitionProvider from "@/components/transitions/PageTransitionProvider";
import { flags } from "@/lib/flags";
import { site } from "@/lib/site";
import "./globals.css";

// Site-wide defaults. Each page sets its own title, description and canonical URL with
// pageMetadata() (src/lib/metadata.ts). The share image is app/opengraph-image.tsx.
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.title}`, template: `%s — ${site.name}` },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  description: site.summary,
  robots: { index: true, follow: true },
  // Defaults for pages that don't set their own; no canonical here, so a 404 never
  // claims to be the home page.
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: `${site.name} — ${site.title}`,
    description: site.summary,
  },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.title}`, description: site.summary },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`scroll-smooth ${fontVariables}`}>
      <body className="antialiased bg-cream text-navy selection:bg-navy selection:text-cream">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[400] focus:rounded-full focus:bg-navy focus:px-5 focus:py-3 focus:font-mono focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-cream"
        >
          Skip to content
        </a>
        {flags.showPreloader && <Preloader />}
        <PageTransitionProvider />
        <Header />
        <HamburgerMenu />
        {children}
        <Footer />
      </body>
    </html>
  );
}
