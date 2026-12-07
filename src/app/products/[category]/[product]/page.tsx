import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { categoryBySlug } from "@/data/categories";
import { getProduct, getProducts, getRelatedProducts, productHref } from "@/lib/catalogue";
import { ProductMedia } from "@/components/products/ProductMedia";
import { ProductCard } from "@/components/products/ProductCard";
import { OrderBuilder } from "@/components/products/OrderBuilder";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { Eyebrow } from "@/components/ui/misc";
import { TextLink } from "@/components/ui/buttons";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ogBase } from "@/lib/seo";

/**
 * Every category/product page is prerendered from static data and depends on the URL from the
 * top down, so navigation may wait for its (cached) payload instead of streaming a skeleton.
 */
export const instant = false;

/**
 * Both segments are generated here: the [category] params come from a page, not a layout,
 * so they are not passed down to this route.
 */
export function generateStaticParams() {
  const list = getProducts().map((p) => ({ category: p.category, product: p.slug }));
  // Cache Components needs at least one param; a placeholder resolves to 404 below.
  return list.length ? list : [{ category: "roof-cladding", product: "__none__" }];
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[category]/[product]">): Promise<Metadata> {
  const { category, product: slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return {};
  const img = product.image ? images[product.image] : null;
  const path = productHref(product);
  // Add the category only while the full title (with the " | shortName" suffix) stays within ~60 characters.
  const withCategory = `${product.name} | ${categoryBySlug[product.category].shortName}`;
  const fits = `${withCategory} | ${site.shortName}`.length <= 60;
  return {
    title: fits ? withCategory : product.name,
    description: `${product.summary} Call or WhatsApp ${site.shortName} in Athlone to order.`,
    alternates: { canonical: path },
    openGraph: {
      ...ogBase,
      url: path,
      title: `${product.name} | ${site.name}`,
      description: product.summary,
      ...(img
        ? {
            images: [
              {
                url: img.src,
                width: img.width,
                height: img.height,
                alt: img.alt,
              },
            ],
          }
        : {}),
    },
    robots: product.published ? undefined : { index: false, follow: false },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/products/[category]/[product]">) {
  const { category: categorySlug, product: slug } = await params;
  const product = getProduct(categorySlug, slug);
  if (!product) notFound();

  const category = categoryBySlug[product.category];
  const related = getRelatedProducts(product, 3);
  const paragraphs = product.description.split(/\n\s*\n/);
  const gallery = product.gallery.map((k) => images[k]);
  const delivery = site.claims.nationwideDelivery.show;

  const steps = [
    {
      title: "Tell us what you need",
      body: "Call or WhatsApp with the product, your lengths and quantities. A rough cut list is fine.",
    },
    {
      title: "We confirm the price",
      body: "We check stock, go through the cut list with you and give you a price. No payment online.",
    },
    {
      title: delivery ? "Delivered to your site" : "We arrange the rest",
      body: delivery
        ? "We arrange delivery and let you know when to expect it."
        : "We agree delivery or collection with you directly.",
    },
  ];

  return (
    <>
      <section className="pt-[calc(var(--header-h)+clamp(1.5rem,1rem+2.5vw,3.5rem))]">
        <div className="container-wcs">
          <nav aria-label="Breadcrumb" className="font-label text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/products" className="hover:text-ink">
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/products/${category.slug}`}
                  className="hover:text-ink"
                >
                  {category.shortName}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid-12 mt-8 gap-y-10 lg:mt-10">
            <div className="col-span-12 lg:col-span-7">
              <ProductMedia
                product={product}
                eager
                sizes="(min-width: 1440px) 780px, (min-width: 1024px) 56vw, 100vw"
                className="aspect-[4/3]"
              />
              {gallery.length > 0 && (
                <ul
                  className="mt-4 grid grid-cols-2 gap-4"
                  aria-label="More photos"
                >
                  {gallery.slice(0, 2).map((g) => (
                    <li
                      key={g.src}
                      className="relative aspect-[4/3] overflow-hidden bg-paper-3"
                    >
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(min-width: 1024px) 28vw, 50vw"
                        className="object-cover"
                        style={{ objectPosition: g.focus }}
                      />
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="col-span-12 lg:col-span-5 lg:pl-4 xl:pl-8">
              <div className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
                <Link
                  href={`/products/${category.slug}`}
                  className="font-label inline-flex items-center gap-3 text-muted hover:text-ink"
                >
                  <ProfileGlyph
                    kind={product.profile}
                    className="h-5 w-12 text-cobalt"
                    strokeWidth={1.6}
                  />
                  {category.name}
                </Link>
                <h1 className="font-display mt-5 text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] leading-[0.98]">
                  {product.name}
                </h1>
                <p className="mt-5 max-w-[46ch] text-body-l text-muted">
                  {product.summary}
                </p>

                <dl className="mt-7 flex items-baseline justify-between gap-4 border-y border-line py-4">
                  <dt className="font-label text-muted">Price</dt>
                  <dd className="text-right">
                    {product.price ? (
                      <span className="tabular font-semibold">
                        €{product.price.amount.toFixed(2)} {product.price.unit}
                      </span>
                    ) : (
                      <>
                        <span className="font-semibold">On request</span>
                        <span className="block text-small text-muted">
                          Call or WhatsApp for today&apos;s price
                        </span>
                      </>
                    )}
                  </dd>
                </dl>

                <div className="mt-7">
                  <OrderBuilder
                    productName={product.name}
                    orderHint={product.orderHint}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="details-title" className="py-section">
        <div className="container-wcs">
          <div className="grid-12 gap-y-16">
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow index="01">Details</Eyebrow>
              <h2
                id="details-title"
                className="font-display mt-6 text-display-m"
              >
                About this product
              </h2>
              <div className="mt-8 max-w-[62ch] space-y-5 text-body-l text-ink/85">
                {paragraphs.map((para) => (
                  <p key={para.slice(0, 24)}>{para}</p>
                ))}
              </div>
              {product.uses.length > 0 && (
                <>
                  <h3 className="font-label mt-12 text-muted">Typical uses</h3>
                  <ul className="mt-4 grid gap-x-8 border-t border-line sm:grid-cols-2">
                    {product.uses.map((u) => (
                      <li
                        key={u}
                        className="flex items-center gap-3 border-b border-line py-3.5"
                      >
                        <span
                          aria-hidden="true"
                          className="size-1.5 shrink-0 bg-cobalt"
                        />
                        {u}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <Eyebrow index="02">Specification</Eyebrow>
              {product.specifications.length > 0 ? (
                <dl className="mt-8 border-t border-ink">
                  {product.specifications.map((s) => (
                    <div
                      key={s.label}
                      className="grid grid-cols-[minmax(7rem,40%)_1fr] gap-4 border-b border-line py-4"
                    >
                      <dt className="text-muted">{s.label}</dt>
                      <dd className="tabular font-medium">{s.value}</dd>
                    </div>
                  ))}
                  {product.availableSizes.length > 0 && (
                    <div className="grid grid-cols-[minmax(7rem,40%)_1fr] gap-4 border-b border-line py-4">
                      <dt className="text-muted">Lengths</dt>
                      <dd>
                        <ul className="flex flex-wrap gap-1.5">
                          {product.availableSizes.map((sz) => (
                            <li
                              key={sz}
                              className="tabular rounded-xs border border-line px-2 py-0.5 text-small font-medium"
                            >
                              {sz}
                            </li>
                          ))}
                        </ul>
                        {product.sizeNote && (
                          <p className="mt-2 text-small text-muted">
                            {product.sizeNote}
                          </p>
                        )}
                      </dd>
                    </div>
                  )}
                  {(product.availableColours.length > 0 ||
                    product.colourNote) && (
                    <div className="grid grid-cols-[minmax(7rem,40%)_1fr] gap-4 border-b border-line py-4">
                      <dt className="text-muted">Colours</dt>
                      <dd>
                        {product.availableColours.length > 0 && (
                          <p className="font-medium">
                            {product.availableColours.join(", ")}
                          </p>
                        )}
                        {product.colourNote && (
                          <p className="text-small text-muted">
                            {product.colourNote}
                          </p>
                        )}
                      </dd>
                    </div>
                  )}
                </dl>
              ) : (
                <p className="mt-8 border-t border-ink pt-5 text-muted">
                  Sizes and specifications vary by job. Tell us what you are
                  building and we will advise.
                </p>
              )}
              <p className="mt-5 text-small text-muted">
                Details are from our current product information. Please confirm
                exact sizes, gauge and finish when ordering.
              </p>

              <figure className="mt-12 bg-paper-2 p-6 sm:p-8">
                <ProfileGlyph
                  kind={product.profile}
                  strokeWidth={1.8}
                  className="mx-auto h-auto w-full max-w-[22rem] text-ink"
                />
                <figcaption className="font-label mt-6 flex justify-between gap-4 border-t border-line pt-4 text-muted">
                  <span>Cross-section</span>
                  <span>Not to scale</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="how-title"
        className="bg-paper-2 py-[calc(var(--section)*0.7)]"
      >
        <div className="container-wcs">
          <Eyebrow index="03">Ordering</Eyebrow>
          <h2 id="how-title" className="font-display mt-6 text-display-m">
            How ordering works
          </h2>
          <ol className="mt-12 grid gap-x-8 border-t border-ink md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="border-b border-line py-7 md:border-b-0 md:pt-8"
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
              >
                <p className="font-display tabular text-[3rem] leading-none text-cobalt">
                  {i + 1}
                </p>
                <h3 className="mt-5 font-wide text-h3 font-semibold">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-[38ch] text-muted">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="py-section">
          <div className="container-wcs">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <Eyebrow index="04">Goes with</Eyebrow>
                <h2
                  id="related-title"
                  className="font-display mt-6 text-display-m"
                >
                  Often ordered together
                </h2>
              </div>
              <TextLink href="/products">All products</TextLink>
            </div>
            <ul className="mt-12 grid gap-x-[clamp(1rem,0.5rem+1.6vw,2rem)] gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
              {related.map((p) => (
                <li key={p.id} className="flex">
                  <ProductCard product={p} className="w-full" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Products", path: "/products" },
          { name: category.name, path: `/products/${category.slug}` },
          { name: product.name, path: productHref(product) },
        ])}
      />
    </>
  );
}
