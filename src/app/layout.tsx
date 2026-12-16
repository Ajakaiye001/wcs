import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingActions } from "@/components/layout/FloatingActions";
import { RevealObserver } from "@/components/ui/Reveal";
import { JsonLd, localBusinessJsonLd } from "@/components/seo/JsonLd";
import { ogBase } from "@/lib/seo";

const archivo = Archivo({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Cladding, Timber, LED & Agri`,
    template: `%s | ${site.shortName}`,
  },
  description:
    `Roof sheeting, cladding and flashings, timber and galvanised purlins, LED industrial lighting and agri supplies from ${site.name}, Athlone. Order by phone or request a quote.`,
  applicationName: site.name,
  openGraph: { ...ogBase },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#F7F6F1",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IE" className={archivo.variable} suppressHydrationWarning>
      <head>
        {/* Opt in to scroll-reveal styles only when JS runs, so content never stays hidden. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-[60] bg-ink px-5 py-3 font-semibold text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <SiteFooter />
        <FloatingActions />
        <RevealObserver />
        <JsonLd data={localBusinessJsonLd()} />
      </body>
    </html>
  );
}
