import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { categoriesInShop, categoryBySlug } from "@/data/categories";
import { getShop, shopBySlug } from "@/data/shops";
import type { Category, Product } from "@/data/types";
import { allPrices, formatPrice, fromPrice, getProduct, getProducts, getRelatedProducts, productHref, shopOf } from "@/lib/catalogue";
import { ProductMedia } from "@/components/products/ProductMedia";
import { ProductCard } from "@/components/products/ProductCard";
import { PurchasePanel } from "@/components/products/PurchasePanel";
import { CataloguePage } from "@/components/products/CataloguePage";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { Eyebrow } from "@/components/ui/misc";
import { TextLink } from "@/components/ui/buttons";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ogBase } from "@/lib/seo";

/**
 * /shop/<shop>/<slug> is either a category landing page (in shops with more than one category)
 * or a product page. Category and product slugs never clash.
 */
export const instant = false;

/** Categories get their own page only when their shop has more than one. */
function categoryPage(shop: string, slug: string): Category | undefined {
  const c = categoryBySlug[slug as Category["slug"]];
  return c && c.shop === shop && categoriesInShop(c.shop).length > 1 ? c : undefined;
}

/** Title suffixes, only where they are true of the category (cut to order is a business claim to confirm). */
const titleSuffix: Partial<Record<Category["slug"], string>> = {
  "roof-cladding": site.claims.cutToOrder.show ? "Cut to Order" : "",
  "corrugated-sheeting": site.claims.cutToOrder.show ? "Cut to Order" : "",
  "box-profile-sheeting": site.claims.cutToOrder.show ? "Cut to Order" : "",
  "trims-flashings": "Made to Match",
};

export function generateStaticParams() {
  const cats = Object.values(categoryBySlug)
    .filter((c) => categoriesInShop(c.shop).length > 1)
    .map((c) => ({ shop: c.shop, slug: c.slug }));
  const prods = getProducts().map((p) => ({ shop: shopOf(p), slug: p.slug }));
  return [...cats, ...prods];
}

export async function generateMetadata({ params }: PageProps<"/shop/[shop]/[slug]">): Promise<Metadata> {
  const { shop, slug } = await params;
  const category = categoryPage(shop, slug);
  if (category) {
    const img = images[category.image];
    const path = `/shop/${shop}/${category.slug}`;
    return {
      title: [category.name, titleSuffix[category.slug]].filter(Boolean).join(", "),
      description: `${category.intro} Order by phone or request a quote from ${site.shortName}, Athlone.`,
      alternates: { canonical: path },
      openGraph: {
        ...ogBase,
        url: path,
        title: `${category.name} | ${site.name}`,
        images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }],
      },
    };
  }

  const product = getProduct(shop, slug);
  if (!product) return {};
  const img = product.image ? images[product.image] : null;
  const path = productHref(product);
  // Add the category only while the full title (with the " | shortName" suffix) stays within ~60 characters.
  const withCategory = `${product.name} | ${categoryBySlug[product.category].shortName}`;
  const fits = `${withCategory} | ${site.shortName}`.length <= 60;
  const priceText =
    product.sale.mode === "buy"
      ? `${allPrices(product.sale).length > 1 ? "From " : ""}${formatPrice(fromPrice(product.sale))} ${product.sale.unit} incl. VAT. Call to order`
      : "Request a quote online, by phone or WhatsApp";
  return {
    title: fits ? withCategory : product.name,
    description: `${product.summary} ${priceText} from ${site.shortName}, Athlone.`,
    alternates: { canonical: path },
    openGraph: {
      ...ogBase,
      url: path,
      title: `${product.name} | ${site.name}`,
      description: product.summary,
      ...(img ? { images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] } : {}),
    },
    robots: product.published ? undefined : { index: false, follow: false },
  };
}

function productJsonLd(product: Product) {
  const img = product.image ? images[product.image] : null;
  const url = `${site.url}${productHref(product)}`;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.summary,
    sku: product.id,
    url,
    category: categoryBySlug[product.category].name,
    brand: { "@type": "Brand", name: site.name },
    ...(img ? { image: `${site.url}${img.src}` } : {}),
  };
  // Only items with a real, supplied price get an Offer. Quote items carry no price.
  if (product.sale.mode === "buy") {
    const prices = allPrices(product.sale);
    const availability =
      product.inStock === false ? "https://schema.org/OutOfStock" : product.inStock === true ? "https://schema.org/InStock" : undefined;
    const seller = { "@type": "Organization", name: site.name };
    data.offers =
      prices.length > 1 && Math.min(...prices) !== Math.max(...prices)
        ? { "@type": "AggregateOffer", priceCurrency: "EUR", lowPrice: Math.min(...prices).toFixed(2), highPrice: Math.max(...prices).toFixed(2), offerCount: prices.length, url, seller, ...(availability ? { availability } : {}) }
        : { "@type": "Offer", priceCurrency: "EUR", price: prices[0].toFixed(2), url, seller, ...(availability ? { availability } : {}) };
  }
  return data;
}

export default async function ShopSlugPage({ params }: PageProps<"/shop/[shop]/[slug]">) {
  const { shop: shopSlug, slug } = await params;
  if (!getShop(shopSlug)) notFound();
  const category = categoryPage(shopSlug, slug);
  if (category) return <CataloguePage shop={category.shop} active={category.slug} />;

  const product = getProduct(shopSlug, slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const category = categoryBySlug[product.category];
  const shop = shopBySlug[category.shop];
  const shopPath = `/shop/${shop.slug}`;
  const categoryPath = categoriesInShop(shop.slug).length > 1 ? `${shopPath}/${category.slug}` : shopPath;
  const related = getRelatedProducts(product, 3);
  const paragraphs = product.description.split(/\n\s*\n/);
  const gallery = product.gallery.map((k) => images[k]);
  const delivery = site.claims.nationwideDelivery.show;
  const isBuy = product.sale.mode === "buy";

  const steps = isBuy
    ? [
        { title: "Add to basket", body: "Choose the quantity and any options, then add it to your basket." },
        { title: "Call to pay", body: `Ring ${site.contact.phoneDisplay} with your basket in front of you. We take the order and payment on the phone.` },
        { title: "Delivery or collection", body: "We agree delivery or collection with you on the call." },
      ]
    : [
        { title: "Add to your quote", body: "Add the product with your lengths and quantities. A rough cut list is fine." },
        { title: "Send the request", body: "Fill in the quote form. It opens in WhatsApp with everything written out, ready for you to send." },
        {
          title: delivery ? "We price and deliver" : "We price it for you",
          body: delivery
            ? "We check stock, confirm the price with you and arrange delivery."
            : "We check stock, confirm the price with you and agree delivery or collection.",
        },
      ];

  return (
    <>
      <section className="pt-[calc(var(--header-h)+clamp(1.5rem,1rem+2.5vw,3.5rem))]">
        <div className="container-wcs">
          <nav aria-label="Breadcrumb" className="font-label text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={shopPath} className="hover:text-ink">
                  {shop.shortName}
                </Link>
              </li>
              {categoryPath !== shopPath && (
                <>
                  <li aria-hidden="true">/</li>
                  <li>
                    <Link href={categoryPath} className="hover:text-ink">
                      {category.shortName}
                    </Link>
                  </li>
                </>
              )}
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
                <ul className="mt-4 grid grid-cols-2 gap-4" aria-label="More photos">
                  {gallery.slice(0, 2).map((g) => (
                    <li key={g.src} className="relative aspect-[4/3] overflow-hidden bg-paper-3">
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
                <Link href={categoryPath} className="font-label inline-flex items-center gap-3 text-muted hover:text-ink">
                  <ProfileGlyph kind={product.profile} className="h-5 w-12 text-forest" strokeWidth={1.6} />
                  {category.name}
                </Link>
                <h1 className="font-display mt-5 text-[clamp(2.25rem,1.6rem+2.4vw,3.75rem)] leading-[0.98]">
                  {product.name}
                </h1>
                <p className="mt-5 max-w-[46ch] text-body-l text-muted">{product.summary}</p>

                <div className="mt-7">
                  <PurchasePanel
                    product={{
                      id: product.id,
                      name: product.name,
                      sale: product.sale,
                      orderHint: product.orderHint,
                      inStock: product.inStock,
                      href: productHref(product),
                      image: product.image ? images[product.image].src : undefined,
                    }}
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
                          className="size-1.5 shrink-0 bg-forest"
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
            {isBuy ? "How ordering works" : "How quotes work"}
          </h2>
          <ol className="mt-12 grid gap-x-8 border-t border-ink md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className="border-b border-line py-7 md:border-b-0 md:pt-8"
                data-reveal
                style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
              >
                <p className="font-display tabular text-[3rem] leading-none text-forest">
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
              <TextLink href={shopPath}>All {shop.shortName}</TextLink>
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
          { name: shop.name, path: shopPath },
          ...(categoryPath !== shopPath ? [{ name: category.name, path: categoryPath }] : []),
          { name: product.name, path: productHref(product) },
        ])}
      />
      <JsonLd data={productJsonLd(product)} />
    </>
  );
}
