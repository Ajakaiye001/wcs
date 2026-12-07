import type { CSSProperties } from "react";
import type { Product } from "@/data/types";
import { Eyebrow } from "@/components/ui/misc";
import { TextLink } from "@/components/ui/buttons";
import { ProductCard } from "@/components/products/ProductCard";

export function FeaturedProducts({ products }: { products: Product[] }) {
  const [lead, ...rest] = products;
  if (!lead) return null;

  return (
    <section aria-labelledby="featured-title" className="py-section">
      <div className="container-wcs">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Eyebrow index="03">Featured products</Eyebrow>
            <h2 id="featured-title" className="font-display mt-6 max-w-[16ch] text-display-m" data-reveal>
              The sheets and supports most jobs start with.
            </h2>
          </div>
          <TextLink href="/products" className="shrink-0">
            See all products
          </TextLink>
        </div>

        <div className="grid-12 mt-14 gap-y-14 lg:mt-20">
          <div className="col-span-12 lg:col-span-7" data-reveal>
            <ProductCard product={lead} variant="feature" />
          </div>
          <div className="col-span-12 flex flex-col gap-10 lg:col-span-5 lg:gap-0">
            {rest.map((p, i) => (
              <div
                key={p.id}
                className="lg:border-t lg:border-line lg:py-7 lg:first:border-t-0 lg:first:pt-0"
                data-reveal
                style={{ "--reveal-delay": `${(i + 1) * 70}ms` } as CSSProperties}
              >
                <ProductCard product={p} variant="row" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
