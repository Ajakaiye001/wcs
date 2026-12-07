import Image from "next/image";
import type { CSSProperties } from "react";
import { images } from "@/config/images";
import { site } from "@/config/site";
import { Eyebrow } from "@/components/ui/misc";

/**
 * Reasons to buy here. Every point is drawn from the business's current website and is
 * listed in the client checklist for confirmation. Claims can be hidden in config/site.ts.
 */
export function WhyWcs() {
  const { claims } = site;
  const reasons = [
    claims.cutToOrder.show && {
      title: "Cut to your lengths",
      body: "Roof sheets and cladding are cut to order, so you get the lengths on your cut list and far less waste on site.",
    },
    {
      title: "The whole roof from one place",
      body: "Sheeting, polycarbonate, trims and flashings, fixings, purlins and timber. One call covers the lot.",
    },
    {
      title: "Help choosing the right sheet",
      body: "Box profile or corrugated? Which fixings for timber purlins? Ring us and we will talk it through before you order.",
    },
    {
      title: "Small jobs and big ones",
      body: "From a garden shed or a pergola to a full farm building, for one-off customers and contractors alike.",
    },
    claims.nationwideDelivery.show && {
      title: "Delivered nationwide",
      body: "We deliver across Ireland, so your materials come to the site, wherever the job is.",
    },
  ].filter(Boolean) as { title: string; body: string }[];

  const img = images.agriSteelFrame;

  return (
    <section aria-labelledby="why-title" className="on-dark relative bg-ink py-section text-paper">
      <div className="container-wcs">
        <div className="grid-12 gap-y-8">
          <div className="col-span-12 lg:col-span-8">
            <Eyebrow index="02" tone="light">
              Why {site.shortName}
            </Eyebrow>
            <h2 id="why-title" className="font-display mt-6 text-display-l" data-reveal>
              Straight answers. Sheets cut to the length you need.
            </h2>
          </div>
        </div>

        <div className="grid-12 mt-16 gap-y-12 lg:mt-24">
          <figure className="col-span-12 lg:col-span-6" data-reveal>
            <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/6]">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
                style={{ objectPosition: img.focus }}
              />
            </div>
            {claims.experience.show && (
              <figcaption className="mt-4 flex items-baseline justify-between gap-6 border-t border-paper/20 pt-4 text-small text-on-ink-muted">
                <span>Steel-framed agricultural shed</span>
                <span className="font-label tabular text-paper">{claims.experience.years}+ years in the trade</span>
              </figcaption>
            )}
          </figure>

          <ol className="col-span-12 lg:col-span-5 lg:col-start-8">
            {reasons.map((r, i) => (
              <li
                key={r.title}
                className="grid grid-cols-[3rem_1fr] gap-x-4 border-t border-paper/15 py-7 first:border-t-0 first:pt-0 sm:py-9"
                data-reveal
                style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}
              >
                <span className="font-label tabular pt-1.5 text-cobalt-bright">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-wide text-h3 font-semibold tracking-[-0.01em]">{r.title}</h3>
                  <p className="mt-3 max-w-[46ch] text-on-ink-muted">{r.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
