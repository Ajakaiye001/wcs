import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/data/categories";
import { images } from "@/config/images";
import { CataloguePage } from "@/components/products/CataloguePage";
import { ogBase } from "@/lib/seo";
import { site } from "@/config/site";
import type { CategorySlug } from "@/data/types";

/** Title suffixes, only where they are true of the category (cut to order is a business claim to confirm). */
const titleSuffix: Partial<Record<CategorySlug, string>> = {
  "roof-cladding": site.claims.cutToOrder.show ? "Cut to Order" : "",
  "corrugated-sheeting": site.claims.cutToOrder.show ? "Cut to Order" : "",
  "box-profile-sheeting": site.claims.cutToOrder.show ? "Cut to Order" : "",
  "trims-flashings": "Made to Match",
};

/**
 * Every category/product page is prerendered from static data and depends on the URL from the
 * top down, so navigation may wait for its (cached) payload instead of streaming a skeleton.
 */
export const instant = false;

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/products/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  const img = images[category.image];
  return {
    title: [category.name, titleSuffix[category.slug]].filter(Boolean).join(", "),
    description: `${category.intro} Call or WhatsApp ${site.shortName} to order.`,
    alternates: { canonical: `/products/${category.slug}` },
    openGraph: {
      ...ogBase,
      url: `/products/${category.slug}`,
      title: `${category.name} | ${site.name}`,
      images: [
        { url: img.src, width: img.width, height: img.height, alt: img.alt },
      ],
    },
  };
}

export default async function CategoryPage({
  params,
}: PageProps<"/products/[category]">) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  return <CataloguePage active={category.slug} />;
}
