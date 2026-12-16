import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { shops } from "@/data/shops";
import { getProductsInShop } from "@/lib/catalogue";
import { telHref } from "@/lib/contact";
import { ogBase } from "@/lib/seo";
import { QuoteForm } from "@/components/quote/QuoteForm";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Eyebrow } from "@/components/ui/misc";

export const metadata: Metadata = {
  title: "Get a Quote",
  description: `Tell ${site.shortName} what you need and send it on WhatsApp for a price. Roof sheeting, purlins, lighting and agri supplies from Athlone, Co. Westmeath.`,
  alternates: { canonical: "/quote" },
  openGraph: { ...ogBase, url: "/quote", title: `Get a Quote | ${site.name}` },
};

export default function QuotePage() {
  const groups = shops
    .map((s) => ({ shop: s.shortName, products: getProductsInShop(s.slug).map((p) => p.name) }))
    .filter((g) => g.products.length > 0);

  return (
    <section aria-labelledby="quote-page-title" className="pt-[calc(var(--header-h)+clamp(2rem,1rem+4vw,5rem))] pb-section">
      <div className="container-wcs">
        <div className="grid-12 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Quote</Eyebrow>
            <h1 id="quote-page-title" className="font-display mt-6 text-[clamp(2.5rem,1.3rem+4.4vw,5rem)] leading-[0.94]">
              Get a quote.
            </h1>
            <p className="mt-7 max-w-[42ch] text-body-l text-muted">
              Fill in what you need and send it to us on WhatsApp. We reply with a price. Rough sizes are fine.
            </p>
            <p className="mt-8 text-small text-muted">Rather talk it through?</p>
            <a href={telHref} className="tabular mt-1 inline-flex min-h-11 items-center gap-3 text-lg font-semibold underline-offset-4 hover:underline">
              <Phone aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />
              {site.contact.phoneDisplay}
            </a>
          </div>
          <div className="col-span-12 lg:col-span-7">
            <QuoteForm groups={groups} />
          </div>
        </div>
      </div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Get a Quote", path: "/quote" }])} />
    </section>
  );
}
