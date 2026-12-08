import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { images } from "@/config/images";
import { getShop, shops } from "@/data/shops";
import { CataloguePage } from "@/components/products/CataloguePage";
import { ogBase } from "@/lib/seo";
import { site } from "@/config/site";

/** Shop pages are prerendered from static data; navigation may wait for the cached payload. */
export const instant = false;

export function generateStaticParams() {
  return shops.map((s) => ({ shop: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[shop]">): Promise<Metadata> {
  const { shop: slug } = await params;
  const shop = getShop(slug);
  if (!shop) return {};
  const img = images[shop.image];
  return {
    title: shop.seoTitle,
    description: shop.seoDescription,
    alternates: { canonical: `/shop/${shop.slug}` },
    openGraph: {
      ...ogBase,
      url: `/shop/${shop.slug}`,
      title: `${shop.name} | ${site.name}`,
      description: shop.seoDescription,
      images: [{ url: img.src, width: img.width, height: img.height, alt: img.alt }],
    },
  };
}

export default async function ShopPage({ params }: PageProps<"/shop/[shop]">) {
  const { shop: slug } = await params;
  const shop = getShop(slug);
  if (!shop) notFound();
  return <CataloguePage shop={shop.slug} active="all" />;
}
