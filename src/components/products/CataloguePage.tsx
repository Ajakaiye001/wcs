import Image from "next/image";
import Link from "next/link";
import { images } from "@/config/images";
import type { CategorySlug } from "@/data/types";
import { categoryBySlug } from "@/data/categories";
import { categoriesWithCounts, getProducts } from "@/lib/catalogue";
import { Catalogue } from "./Catalogue";
import { ProjectCta } from "@/components/cta/ProjectCta";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";

/** Shared layout for /products and /products/[category]. */
export function CataloguePage({ active }: { active: CategorySlug | "all" }) {
  const category = active === "all" ? null : categoryBySlug[active];
  const img = category ? images[category.image] : null;

  return (
    <>
      <section className="pt-[calc(var(--header-h)+clamp(2.5rem,1.5rem+4vw,5rem))]">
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
                  <Link href="/products" className="hover:text-ink">
                    Products
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    Products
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

          <div className="grid-12 mt-8 gap-y-8 lg:mt-12">
            <div className="col-span-12 lg:col-span-8">
              <h1 className="font-display text-display-l">{category ? category.name : "Products"}</h1>
            </div>
            <div className="col-span-12 flex flex-col justify-end lg:col-span-4">
              <p className="text-body-l text-muted">
                {category
                  ? category.intro
                  : "Roof cladding, sheeting, trims, fixings, purlins and timber. Find the product, then call or WhatsApp us for sizes, colours and today's price."}
              </p>
            </div>
          </div>

          {category && img && (
            <div className="relative mt-12 aspect-[16/9] overflow-hidden bg-paper-3 sm:aspect-[21/8] lg:mt-16">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1440px) 1344px, 100vw"
                className="settle object-cover"
                style={{ objectPosition: img.focus }}
              />
              <div className="absolute bottom-0 left-0 flex items-center gap-4 bg-paper py-3 pr-5 text-ink">
                <ProfileGlyph kind={category.profile} className="h-6 w-16 text-cobalt" strokeWidth={1.6} />
                <span className="font-label">Profile: {category.shortName}</span>
              </div>
            </div>
          )}

          <div className="mt-12 lg:mt-16">
            <Catalogue products={getProducts()} categories={categoriesWithCounts()} active={active} />
          </div>
        </div>
      </section>

      <div className="mt-[var(--section)]">
        <ProjectCta
          heading="Can't see what you need?"
          body="Not everything we supply is listed online yet. Tell us what the job needs and we will price it for you."
        />
      </div>

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          ...(category ? [{ name: category.name, path: `/products/${category.slug}` }] : []),
        ])}
      />
    </>
  );
}
