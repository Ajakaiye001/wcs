"use client";

import Link from "next/link";
import { useDeferredValue, useId, useMemo, useSyncExternalStore, ViewTransition } from "react";
import { Search, X } from "lucide-react";
import type { Category, CategorySlug, Product, Shop } from "@/data/types";
import { whatsappHref } from "@/lib/contact";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";
import { ProductCard } from "./ProductCard";
import { WhatsAppIcon } from "@/components/ui/Icons";

/* Search text survives switching category within a shop (each category is its own static page). */
let storedQuery = "";
const listeners = new Set<() => void>();
function setStoredQuery(q: string) {
  storedQuery = q;
  listeners.forEach((l) => l());
}
function useStoredQuery() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => storedQuery,
    () => "",
  );
}

function haystack(p: Product, categoryName: string) {
  return [
    p.name,
    p.summary,
    p.description,
    categoryName,
    ...p.uses,
    ...p.specifications.map((s) => `${s.label} ${s.value}`),
  ]
    .join(" ")
    .toLowerCase();
}

function matches(index: string, query: string) {
  const tokens = query.toLowerCase().split(/\s+/).filter(Boolean);
  return tokens.every((t) => index.includes(t));
}

type CategoryWithCount = Category & { count: number };

export function Catalogue({
  shop,
  products,
  categories,
  active,
}: {
  shop: Pick<Shop, "slug" | "shortName">;
  products: Product[];
  categories: CategoryWithCount[];
  active: CategorySlug | "all";
}) {
  const shopHref = `/shop/${shop.slug}`;
  const query = useStoredQuery();
  const deferredQuery = useDeferredValue(query);
  const inputId = useId();
  const statusId = useId();

  const names = useMemo(() => Object.fromEntries(categories.map((c) => [c.slug, c.name])), [categories]);
  const indexed = useMemo(
    () => products.map((p) => ({ product: p, index: haystack(p, names[p.category] ?? "") })),
    [products, names],
  );

  const q = deferredQuery.trim();
  const inCategory = indexed.filter((x) => active === "all" || x.product.category === active);
  const results = q ? inCategory.filter((x) => matches(x.index, q)).map((x) => x.product) : inCategory.map((x) => x.product);
  const elsewhere =
    q && active !== "all"
      ? indexed.filter((x) => x.product.category !== active && matches(x.index, q)).length
      : 0;

  const activeCategory = active === "all" ? null : categories.find((c) => c.slug === active);
  const scopeLabel = activeCategory ? activeCategory.shortName.toLowerCase() : shop.shortName;

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
        {categories.length > 1 ? (
        <nav aria-label={`${shop.shortName} categories`} className="-mx-(--gutter) min-w-0 lg:mx-0">
          <ul className="flex gap-2 overflow-x-auto px-(--gutter) pb-1 [scrollbar-width:none] lg:flex-wrap lg:px-0 lg:pb-0">
            {[{ slug: "all" as const, shortName: `All ${shop.shortName}`, count: products.length }, ...categories].map((c) => {
              const isActive = c.slug === active;
              return (
                <li key={c.slug} className="shrink-0">
                  <Link
                    href={c.slug === "all" ? shopHref : `${shopHref}/${c.slug}`}
                    scroll={false}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "inline-flex h-11 items-center gap-2 rounded-xs border px-4 text-[0.9375rem] font-medium transition-colors duration-300",
                      isActive
                        ? "border-ink bg-ink text-paper"
                        : "border-line bg-paper text-ink hover:border-ink",
                    )}
                  >
                    {c.shortName}
                    <span className={cn("tabular text-small", isActive ? "text-paper/60" : "text-muted")}>{c.count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        ) : (
          <p className="font-label text-muted">{shop.shortName}</p>
        )}

        <search className="relative w-full shrink-0 lg:w-[22rem]">
          <label htmlFor={inputId} className="sr-only">
            Search {shop.shortName}
          </label>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-[1.1rem] -translate-y-1/2 text-muted" />
          <input
            id={inputId}
            type="search"
            value={query}
            onChange={(e) => setStoredQuery(e.target.value)}
            placeholder={`Search ${shop.shortName.toLowerCase()}`}
            autoComplete="off"
            aria-describedby={statusId}
            className="h-13 w-full rounded-xs border border-line-strong bg-paper pr-12 pl-11 text-base text-ink placeholder:text-muted/80 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={() => setStoredQuery("")}
              className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 place-items-center text-muted hover:text-ink"
              aria-label="Clear search"
            >
              <X aria-hidden="true" className="size-4" />
            </button>
          )}
        </search>
      </div>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <p id={statusId} aria-live="polite" className="text-small text-muted">
          {q ? (
            <>
              {results.length} {results.length === 1 ? "result" : "results"} for <span className="font-semibold text-ink">&ldquo;{q}&rdquo;</span> in {scopeLabel}
            </>
          ) : (
            <>
              Showing {results.length} {results.length === 1 ? "product" : "products"} in {scopeLabel}
            </>
          )}
        </p>
        {elsewhere > 0 && (
          <Link href={shopHref} scroll={false} className="text-small font-semibold text-cobalt underline underline-offset-4">
            {elsewhere} more {elsewhere === 1 ? "match" : "matches"} in {shop.shortName}
          </Link>
        )}
      </div>

      <ViewTransition key={active} default="grid-swap">
        <div>
          {results.length > 0 ? (
            <ul className="mt-10 grid grid-cols-1 gap-x-[clamp(1rem,0.5rem+1.6vw,2rem)] gap-y-16 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p, i) => (
                <li key={p.id} className="flex">
                  <ProductCard product={p} className="w-full" headingLevel="h2" eager={active === "all" && i < 3} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState query={q} scopeLabel={scopeLabel} onClear={() => setStoredQuery("")} />
          )}
        </div>
      </ViewTransition>
    </div>
  );
}

function EmptyState({ query, scopeLabel, onClear }: { query: string; scopeLabel: string; onClear: () => void }) {
  const message = query
    ? `Hello ${site.shortName}, do you supply ${query}? I couldn't find it on the website.`
    : `Hello ${site.shortName}, I'm looking for a product I couldn't find on the website.`;
  return (
    <div className="mt-10 grid gap-8 border border-dashed border-line-strong p-8 sm:p-12 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="font-display text-display-m">{query ? "No matches." : "Products are on the way."}</p>
        <p className="mt-4 max-w-[48ch] text-body-l text-muted">
          {query ? (
            <>
              No products match &ldquo;{query}&rdquo; in {scopeLabel}.{" "}
            </>
          ) : null}
          Not everything we supply is online yet. Ask us and we will tell you what we have.
        </p>
      </div>
      <div className="flex flex-col items-start justify-end gap-3 lg:col-span-5 lg:items-end">
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-13 items-center gap-3 rounded-xs bg-whatsapp px-6 font-wide font-semibold text-ink hover:bg-whatsapp-deep"
        >
          <WhatsAppIcon className="size-5" />
          Ask on WhatsApp
        </a>
        {query && (
          <button type="button" onClick={onClear} className="h-11 text-small font-semibold underline underline-offset-4">
            Clear search
          </button>
        )}
      </div>
    </div>
  );
}
