import { categories, categoryBySlug } from "@/data/categories";
import { products } from "@/data/products";
import { shops } from "@/data/shops";
import type { CategorySlug, Product, Sale, ShopSlug } from "@/data/types";

/**
 * Set NEXT_PUBLIC_SHOW_DRAFT_PRODUCTS=true to preview unpublished sample records
 * (useful when reviewing the catalogue with the business). Never enable in production.
 */
const showDrafts = process.env.NEXT_PUBLIC_SHOW_DRAFT_PRODUCTS === "true";

const categoryOrder = (p: Product) => categoryBySlug[p.category]?.order ?? 99;

export function shopOf(p: Pick<Product, "category">): ShopSlug {
  return categoryBySlug[p.category].shop;
}

export function getProducts(): Product[] {
  return products
    .filter((p) => p.published || showDrafts)
    .sort((a, b) => categoryOrder(a) - categoryOrder(b));
}

/** A shop's products: items you can buy online first, then quote items, each in category order. */
export function getProductsInShop(shop: ShopSlug): Product[] {
  const inShop = getProducts().filter((p) => shopOf(p) === shop);
  return [...inShop.filter((p) => p.sale.mode === "buy"), ...inShop.filter((p) => p.sale.mode !== "buy")];
}

export function getFeaturedProducts(limit = 4): Product[] {
  // Items people can buy straight away lead; quote items follow.
  const featured = getProducts().filter((p) => p.featured);
  return [...featured.filter((p) => p.sale.mode === "buy"), ...featured.filter((p) => p.sale.mode !== "buy")].slice(0, limit);
}

/** Looks a product up by its shop and slug (the product page URL). */
export function getProduct(shop: string, slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug && shopOf(p) === shop);
}

/** Looks a published "buy" product up by id. Used by checkout, which must never trust client prices. */
export function getBuyableProduct(id: string): (Product & { sale: Extract<Sale, { mode: "buy" }> }) | undefined {
  const p = products.find((x) => x.id === id && x.published);
  return p && p.sale.mode === "buy" ? (p as Product & { sale: Extract<Sale, { mode: "buy" }> }) : undefined;
}

export { CHOICE_SEPARATOR, allPrices, fixedChoice, fromPrice, joinChoices, needsChoice, unitPrice } from "./pricing";

export function productHref(p: Pick<Product, "category" | "slug">) {
  return `/shop/${shopOf(p)}/${p.slug}`;
}

/** Related products: same category first, then the usual companions. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const companions: Partial<Record<CategorySlug, CategorySlug[]>> = {
    "roof-cladding": ["trims-flashings", "fixings-accessories", "galvanised-purlins"],
    "corrugated-sheeting": ["trims-flashings", "fixings-accessories", "polycarbonate-corrugated-sheeting"],
    "box-profile-sheeting": ["trims-flashings", "fixings-accessories", "galvanised-purlins"],
    "polycarbonate-corrugated-sheeting": ["corrugated-sheeting", "fixings-accessories"],
    "trims-flashings": ["box-profile-sheeting", "corrugated-sheeting", "fixings-accessories"],
    "fixings-accessories": ["trims-flashings", "box-profile-sheeting"],
    "galvanised-purlins": ["timber", "box-profile-sheeting", "fixings-accessories"],
    timber: ["galvanised-purlins", "fixings-accessories"],
  };
  const all = getProducts().filter((p) => p.id !== product.id);
  const sameCategory = all.filter((p) => p.category === product.category);
  const others = (companions[product.category] ?? []).flatMap((c) => all.filter((p) => p.category === c));
  const seen = new Set<string>();
  return [...sameCategory, ...others]
    .filter((p) => (seen.has(p.id) ? false : (seen.add(p.id), true)))
    .slice(0, limit);
}

export function categoriesWithCounts(shop?: ShopSlug) {
  const all = getProducts();
  return categories
    .filter((c) => !shop || c.shop === shop)
    .map((c) => ({ ...c, count: all.filter((p) => p.category === c.slug).length }));
}

export function shopsWithCounts() {
  const all = getProducts();
  return shops.map((s) => ({ ...s, count: all.filter((p) => shopOf(p) === s.slug).length }));
}

export { formatPrice } from "./format";

/** Category landing page, or the shop page when the shop has only one category. */
export function categoryHref(slug: CategorySlug) {
  const c = categoryBySlug[slug];
  const inShop = categories.filter((x) => x.shop === c.shop).length;
  return inShop > 1 ? `/shop/${c.shop}/${slug}` : `/shop/${c.shop}`;
}
