import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { categories, categoriesInShop } from "@/data/categories";
import { shops } from "@/data/shops";
import { getProducts, productHref } from "@/lib/catalogue";

/** Shops, category landing pages and published products. Unpublished sample records are never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/shop"), changeFrequency: "weekly", priority: 0.9 },
    ...shops.map((s) => ({ url: url(`/shop/${s.slug}`), changeFrequency: "weekly" as const, priority: 0.9 })),
    ...categories
      .filter((c) => categoriesInShop(c.shop).length > 1)
      .map((c) => ({ url: url(`/shop/${c.shop}/${c.slug}`), changeFrequency: "weekly" as const, priority: 0.8 })),
    ...getProducts()
      .filter((p) => p.published)
      .map((p) => ({ url: url(productHref(p)), changeFrequency: "weekly" as const, priority: 0.7 })),
    { url: url("/quote"), changeFrequency: "yearly", priority: 0.8 },
    { url: url("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];
}
