import Image from "next/image";
import type { CSSProperties } from "react";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/buttons";
import { ProfileLine } from "@/components/ui/ProfileGlyph";

const lines = [
  { text: "Quality Cladding.", delay: 120 },
  { text: "Built Around", delay: 220 },
  { text: "Your Project.", delay: 320 },
];

export function Hero() {
  const img = images.heroRoof;
  const { claims } = site;
  const trust = [
    "Order by phone or request a quote",
    claims.cutToOrder.show && "Sheeting cut to order",
    `Based in ${site.location.locality}, ${site.location.countyDisplay}`,
    claims.nationwideDelivery.show && "Delivery nationwide",
  ].filter(Boolean) as string[];

  return (
    <section aria-labelledby="hero-title" className="on-dark relative isolate overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 -z-10">
        <Image
          src={img.src}
          alt={img.alt}
          fill
          preload
          sizes="100vw"
          quality={80}
          className="settle object-cover"
          style={{ objectPosition: img.focus }}
        />
        {/* Legibility wash: heavier at the foot where the copy sits. */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, oklch(0.205 0.022 165 / 0.62) 0%, oklch(0.205 0.022 165 / 0.08) 26%, oklch(0.205 0.022 165 / 0.18) 52%, oklch(0.205 0.022 165 / 0.88) 100%)",
          }}
        />
        {/* On narrow screens the headline rises into the pale sky, so darken evenly as well. */}
        <div aria-hidden="true" className="absolute inset-0 bg-ink/45 md:hidden" />
      </div>

      <div className="container-wcs flex min-h-[max(38rem,calc(86svh-var(--action-bar-h)))] flex-col pt-[calc(var(--header-h)+2rem)] pb-[calc(var(--section)*0.42+1.5rem)]">
        <div className="fade-up flex items-start justify-between gap-6 text-small text-paper/80" style={{ "--d": "700ms" } as CSSProperties}>
          <p className="font-label tabular">
            {site.location.locality} · 53.42° N, 7.94° W
          </p>
          <p className="font-label hidden text-right sm:block">Cladding · Timber · LED lighting · Agri</p>
        </div>

        <div className="mt-auto">
          <h1 id="hero-title" className="font-display text-[clamp(2.65rem,0.9rem+7.2vw,7.25rem)] leading-[0.9]">
            {lines.map((l) => (
              <span key={l.text} className="line-mask">
                <span className="line-rise" style={{ "--d": `${l.delay}ms` } as CSSProperties}>
                  {l.text}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:items-end lg:gap-8">
            <p
              className="fade-up max-w-[46ch] text-body-l text-paper/85 lg:col-span-5"
              style={{ "--d": "520ms" } as CSSProperties}
            >
              Roof sheeting and flashings, timber and galvanised purlins, LED industrial lighting and agri supplies.
              See prices and call to order, or send us your list for a quote.
            </p>
            <div
              className="fade-up flex flex-col gap-3 xs:flex-row lg:col-span-7 lg:justify-end"
              style={{ "--d": "620ms" } as CSSProperties}
            >
              <ButtonLink href="/shop" variant="light" size="lg" arrow>
                Shop now
              </ButtonLink>
              <ButtonLink href="/quote" variant="outline-light" size="lg">
                Get a quote
              </ButtonLink>
            </div>
          </div>

          <ul
            className="fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-paper/20 pt-5 text-small text-paper/75 lg:mt-14"
            style={{ "--d": "760ms" } as CSSProperties}
            aria-label={`About ${site.shortName}`}
          >
            {trust.map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="size-1.5 bg-forest-bright" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ProfileLine
        kind="corrugated"
        periods={36}
        draw
        className="pointer-events-none absolute inset-x-0 bottom-[calc(var(--edge-gap,22px)+2px)] h-5 w-full text-paper/35"
      />
      <div aria-hidden="true" className="edge-box absolute inset-x-0 -bottom-px bg-paper" />
    </section>
  );
}
