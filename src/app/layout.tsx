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
    default: "Roof Cladding & Sheeting, Cut to Order | WCS Athlone",
    template: "%s | WCS Athlone",
  },
  description:
    "Roof cladding, box profile and corrugated sheeting, polycarbonate, trims, fixings, Z purlins and timber from Westmeath Cladding Supplies in Athlone. Call or WhatsApp to order.",
  applicationName: "WCS Westmeath Cladding Supplies",
  openGraph: { ...ogBase },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#f5f6f8",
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
