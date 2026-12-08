import Image from "next/image";
import { categoryHref } from "@/lib/catalogue";
import Link from "next/link";
import type { CSSProperties } from "react";
import { images, type ImageKey } from "@/config/images";
import { categoryBySlug } from "@/data/categories";
import type { CategorySlug } from "@/data/types";
import { cn } from "@/lib/cn";
import { Eyebrow } from "@/components/ui/misc";

type Application = {
  title: string;
  body: string;
  image: ImageKey;
  suits: CategorySlug[];
  span: string;
  aspect: string;
};

const applications: Application[] = [
  {
    title: "Agricultural buildings",
    body: "Cattle sheds, hay barns, slatted houses and machinery stores.",
    image: "agriHayShed",
    suits: ["box-profile-sheeting", "corrugated-sheeting", "galvanised-purlins"],
    span: "lg:col-span-7 lg:row-span-2",
    aspect: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full",
  },
  {
    title: "Sheds & outhouses",
    body: "Garden sheds, stores, stables and lean-tos.",
    image: "shedWhiteCorrugated",
    suits: ["corrugated-sheeting", "polycarbonate-corrugated-sheeting"],
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]",
  },
  {
    title: "Garages",
    body: "Single and double garages, from the roof to the side walls.",
    image: "garageShed",
    suits: ["roof-cladding", "trims-flashings"],
    span: "lg:col-span-5",
    aspect: "aspect-[4/5] sm:aspect-[4/3] lg:aspect-[16/10]",
  },
  {
    title: "Warehouses",
    body: "Storage and distribution buildings with long spans.",
    image: "industrialSteel",
    suits: ["box-profile-sheeting", "galvanised-purlins"],
    span: "lg:col-span-4",
    aspect: "aspect-[4/5] sm:aspect-[4/3]",
  },
  {
    title: "Industrial buildings",
    body: "Workshops, factories and commercial units.",
    image: "corrugatedGreenWall",
    suits: ["corrugated-sheeting", "trims-flashings", "fixings-accessories"],
    span: "lg:col-span-4",
    aspect: "aspect-[4/5] sm:aspect-[4/3]",
  },
  {
    title: "Domestic projects",
    body: "Extensions, carports, pergolas and garden rooms.",
    image: "domesticBlackClad",
    suits: ["roof-cladding", "polycarbonate-corrugated-sheeting"],
    span: "lg:col-span-4",
    aspect: "aspect-[4/5] sm:aspect-[4/3]",
  },
];

export function Applications() {
  return (
    <section aria-labelledby="apps-title" className="bg-paper-2 py-section">
      <div className="container-wcs">
        <div className="grid-12 gap-y-6">
          <div className="col-span-12 lg:col-span-6">
            <Eyebrow index="04">Applications</Eyebrow>
            <h2 id="apps-title" className="font-display mt-6 text-display-m" data-reveal>
              Where it goes up.
            </h2>
          </div>
          <p className="col-span-12 max-w-[44ch] self-end text-body-l text-muted lg:col-span-5 lg:col-start-8" data-reveal>
            The same sheets do very different jobs. Here is what usually suits each kind of building. Not sure? Ask us.
          </p>
        </div>
      </div>

      {/* Mobile: swipeable row. Desktop: a composed grid. */}
      <ul
        className={cn(
          "mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--gutter) pb-4 [scrollbar-width:none] lg:mt-20",
          "lg:container-wcs lg:grid lg:snap-none lg:grid-cols-12 lg:gap-5 lg:overflow-visible lg:pb-0",
        )}
        aria-label="Building types"
      >
        {applications.map((app, i) => {
          const img = images[app.image];
          return (
            <li
              key={app.title}
              className={cn("w-[82vw] max-w-[26rem] shrink-0 snap-start lg:w-auto lg:max-w-none", app.span)}
              data-reveal
              style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as CSSProperties}
            >
              <article className="group relative flex h-full flex-col overflow-hidden bg-ink text-paper on-dark">
                <div className={cn("relative w-full", app.aspect)}>
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 56vw, 82vw" : "(min-width: 1024px) 32vw, 82vw"}
                    className="object-cover opacity-90 transition-transform duration-[1.4s] ease-(--ease-out-expo) group-hover:scale-[1.04]"
                    style={{ objectPosition: img.focus }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/30 to-ink/0"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-label tabular text-cobalt-bright">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-2 font-wide text-h3 font-semibold">{app.title}</h3>
                    <p className="mt-2 max-w-[38ch] text-small text-paper/80">{app.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`Suits ${app.title.toLowerCase()}`}>
                      {app.suits.map((slug) => (
                        <li key={slug}>
                          <Link
                            href={categoryHref(slug)}
                            className="inline-flex min-h-9 items-center rounded-xs border border-paper/30 bg-ink/40 px-3 text-[0.8125rem] font-medium text-paper transition-colors hover:border-paper hover:bg-paper hover:text-ink"
                          >
                            {categoryBySlug[slug].shortName}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
