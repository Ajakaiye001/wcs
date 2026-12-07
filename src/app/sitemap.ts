import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { categories } from "@/data/categories";
import { getProducts, productHref } from "@/lib/catalogue";

/** Published products and categories only. Unpublished sample records are never listed. */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path}`;
  return [
    { url: url("/"), changeFrequency: "monthly", priority: 1 },
    { url: url("/products"), changeFrequency: "weekly", priority: 0.9 },
    ...categories.map((c) => ({
      url: url(`/products/${c.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
    ...getProducts()
      .filter((p) => p.published)
      .map((p) => ({
        url: url(productHref(p)),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    { url: url("/about"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.6 },
  ];
}
