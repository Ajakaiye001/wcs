import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import type { CategorySlug, ShopSlug } from "@/data/types";
import { categoryBySlug } from "@/data/categories";
import { shopBySlug, shops } from "@/data/shops";
import { categoriesWithCounts, getProductsInShop, productHref } from "@/lib/catalogue";
import { site } from "@/config/site";
import { Catalogue } from "./Catalogue";
import { ProjectCta } from "@/components/cta/ProjectCta";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/cn";

/** Shared layout for /shop/[shop] and its category pages /shop/[shop]/[category]. */
export function CataloguePage({ shop: shopSlug, active }: { shop: ShopSlug; active: CategorySlug | "all" }) {
  const shop = shopBySlug[shopSlug];
  const category = active === "all" ? null : categoryBySlug[active];
  const img = images[category ? category.image : shop.image];
  const products = getProductsInShop(shopSlug);
  const listed = category ? products.filter((p) => p.category === category.slug) : products;
  const shopPath = `/shop/${shop.slug}`;

  return (
    <>
      <section className="pt-[calc(var(--header-h)+clamp(2rem,1.25rem+3vw,4rem))]">
        <div className="container-wcs">
          <nav aria-label="Breadcrumb" className="font-label text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                {category ? (
                  <Link href={shopPath} className="hover:text-ink">
                    {shop.shortName}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {shop.shortName}
                  </span>
                )}
              </li>
              {category && (
                <>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="text-ink">
                    {category.shortName}
                  </li>
                </>
              )}
            </ol>
          </nav>

          {/* Shop switcher: the four shops are always one tap away. */}
          <nav aria-label="Shops" className="-mx-(--gutter) mt-6">
            <ul className="flex gap-1 overflow-x-auto px-(--gutter) [scrollbar-width:none]">
              {shops.map((s) => (
                <li key={s.slug} className="shrink-0">
                  <Link
                    href={`/shop/${s.slug}`}
                    aria-current={s.slug === shop.slug ? "page" : undefined}
                    className={cn(
                      "flex h-11 items-center gap-2.5 border-b-2 px-3 text-[0.9375rem] font-medium transition-colors",
                      s.slug === shop.slug ? "border-cobalt text-ink" : "border-transparent text-muted hover:text-ink",
                    )}
                  >
                    <ProfileGlyph kind={s.profile} className="h-4 w-9 text-cobalt" strokeWidth={1.6} />
                    {s.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="relative mt-6 overflow-hidden bg-ink text-paper">
            <Image
              src={img.src}
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1440px) 1344px, 100vw"
              className="object-cover opacity-45"
              style={{ objectPosition: img.focus }}
            />
            <div className="relative grid gap-6 px-6 py-10 sm:px-10 sm:py-14 lg:grid-cols-12 lg:py-20">
              <div className="lg:col-span-8">
                <h1 className="font-display text-display-l">{category ? category.name : shop.name}</h1>
              </div>
              <p className="max-w-[52ch] text-body-l text-paper/85 lg:col-span-4 lg:self-end">
                {category ? category.intro : shop.intro}
              </p>
            </div>
          </div>

          <div className="mt-10 lg:mt-14">
            <Catalogue
              shop={{ slug: shop.slug, shortName: shop.shortName }}
              products={products}
              categories={categoriesWithCounts(shop.slug)}
              active={active}
            />
          </div>
        </div>
      </section>

      <div className="mt-[var(--section)]">
        <ProjectCta
          heading="Pricing a bigger job?"
          body="Send us your cut list, spans or the size of the building and we will price the whole job."
        />
      </div>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: shop.name, path: shopPath },
          ...(category ? [{ name: category.name, path: `${shopPath}/${category.slug}` }] : []),
        ])}
      />
      {listed.length > 0 && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: category ? category.name : shop.name,
            itemListElement: listed.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              url: `${site.url}${productHref(p)}`,
              name: p.name,
            })),
          }}
        />
      )}
    </>
  );
}
