import type { Metadata } from "next";
import { categoriesWithCounts, getFeaturedProducts } from "@/lib/catalogue";
import { Hero } from "@/components/home/Hero";
import { CategoryIndex } from "@/components/home/CategoryIndex";
import { WhyWcs } from "@/components/home/WhyWcs";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Applications } from "@/components/home/Applications";
import { ProjectCta } from "@/components/cta/ProjectCta";
import { Eyebrow } from "@/components/ui/misc";
import { TextLink } from "@/components/ui/buttons";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      <section aria-labelledby="range-title" className="pt-[calc(var(--section)*0.8)] pb-section">
        <div className="container-wcs">
          <div className="grid-12 gap-y-8">
            <div className="col-span-12 lg:col-span-7">
              <Eyebrow index="01">The range</Eyebrow>
              <h2 id="range-title" className="font-display mt-6 text-display-m" data-reveal>
                Everything the job needs, from the purlins up.
              </h2>
            </div>
            <div className="col-span-12 flex flex-col items-start justify-end gap-6 lg:col-span-4 lg:col-start-9">
              <p className="text-body-l text-muted" data-reveal>
                Seven product families, one supplier. Pick a category to see what we stock, then call or WhatsApp to
                order.
              </p>
              <TextLink href="/products">Browse all products</TextLink>
            </div>
          </div>
          <div className="mt-14 lg:mt-20">
            <CategoryIndex items={categoriesWithCounts()} />
          </div>
        </div>
      </section>

      <WhyWcs />
      <FeaturedProducts products={getFeaturedProducts(4)} />
      <Applications />
      <ProjectCta />
    </>
  );
}
