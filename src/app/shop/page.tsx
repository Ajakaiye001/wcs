import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { shopsWithCounts } from "@/lib/catalogue";
import { ogBase } from "@/lib/seo";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { ArrowRight } from "@/components/ui/Icons";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Shop Cladding, Timber, LED Lighting & Agri Supplies",
  description: `Shop roof sheeting, cladding and flashings, timber and galvanised purlins, LED industrial lighting and agri store supplies from ${site.name}, Athlone.`,
  alternates: { canonical: "/shop" },
  openGraph: { ...ogBase, url: "/shop", title: `Shop | ${site.name}` },
};

export default function ShopIndexPage() {
  const shops = shopsWithCounts();
  return (
    <section className="pt-[calc(var(--header-h)+clamp(2.5rem,1.5rem+4vw,5rem))] pb-section">
      <div className="container-wcs">
        <p className="font-label text-muted">Shop</p>
        <h1 className="font-display mt-4 text-display-l">Shop by department</h1>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {shops.map((s, i) => {
            const img = images[s.image];
            return (
              <li key={s.slug}>
                <Link href={`/shop/${s.slug}`} className="group relative block aspect-[4/3] overflow-hidden bg-ink text-paper sm:aspect-[5/4] lg:aspect-[16/10]">
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    loading={i < 2 ? "eager" : "lazy"}
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover opacity-55 transition-transform duration-700 ease-(--ease-out-quart) group-hover:scale-[1.03]"
                    style={{ objectPosition: img.focus }}
                  />
                  <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
                    <ProfileGlyph kind={s.profile} className="h-6 w-16 text-paper/80" strokeWidth={1.6} />
                    <div>
                      <h2 className="font-display text-display-m">{s.name}</h2>
                      <p className="mt-3 max-w-[42ch] text-paper/80">{s.summary}</p>
                      <p className="mt-5 flex items-center gap-3 font-wide font-semibold">
                        {s.count > 0 ? `Shop ${s.count} ${s.count === 1 ? "product" : "products"}` : "Browse and enquire"}
                        <ArrowRight className="h-2.5 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </p>
                    </div>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Shop", path: "/shop" }])} />
    </section>
  );
}
