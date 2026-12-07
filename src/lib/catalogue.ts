import { categories, categoryBySlug } from "@/data/categories";
import { products } from "@/data/products";
import type { CategorySlug, Product } from "@/data/types";

/**
 * Set NEXT_PUBLIC_SHOW_DRAFT_PRODUCTS=true to preview unpublished sample records
 * (useful when reviewing the catalogue with the business). Never enable in production.
 */
const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFT_PRODUCTS === "true";

const categoryOrder = (p: Product) => categoryBySlug[p.category]?.order ?? 99;

export function getProducts(): Product[] {
  return products
    .filter((p) => p.published || showDrafts)
    .sort((a, b) => categoryOrder(a) - categoryOrder(b));
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return getProducts().filter((p) => p.category === slug);
}

export function getFeaturedProducts(limit = 4): Product[] {
  return getProducts().filter((p) => p.featured).slice(0, limit);
}

export function getProduct(category: string, slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug && p.category === category);
}

export function productHref(p: Pick<Product, "category" | "slug">) {
  return `/products/${p.category}/${p.slug}`;
}

export function categoryHref(slug: CategorySlug) {
  return `/products/${slug}`;
}

/** Related products: same category first, then the usual companions for sheeting. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const companions: Record<string, CategorySlug[]> = {
    "roof-cladding": ["trims-flashings", "fixings-accessories", "z-purlins-timber"],
    "corrugated-sheeting": ["trims-flashings", "fixings-accessories", "polycarbonate-corrugated-sheeting"],
    "box-profile-sheeting": ["trims-flashings", "fixings-accessories", "z-purlins-timber"],
    "polycarbonate-corrugated-sheeting": ["corrugated-sheeting", "fixings-accessories"],
    "trims-flashings": ["box-profile-sheeting", "corrugated-sheeting", "fixings-accessories"],
    "fixings-accessories": ["trims-flashings", "box-profile-sheeting"],
    "z-purlins-timber": ["box-profile-sheeting", "fixings-accessories"],
  };
  const all = getProducts().filter((p) => p.id !== product.id);
  const sameCategory = all.filter((p) => p.category === product.category);
  const others = (companions[product.category] ?? []).flatMap((c) =>
    all.filter((p) => p.category === c),
  );
  const seen = new Set<string>();
  return [...sameCategory, ...others]
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .slice(0, limit);
}

export function categoriesWithCounts() {
  const all = getProducts();
  return categories.map((c) => ({
    ...c,
    count: all.filter((p) => p.category === c.slug).length,
  }));
}
