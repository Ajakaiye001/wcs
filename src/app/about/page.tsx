import type { Metadata } from "next";
import { categoryHref } from "@/lib/catalogue";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowUpRight } from "lucide-react";
import { images, type ImageKey } from "@/config/images";
import { site } from "@/config/site";
import { categoryBySlug } from "@/data/categories";
import type { CategorySlug, ProfileKind } from "@/data/types";
import { Eyebrow, ToConfirm } from "@/components/ui/misc";
import { ProfileGlyph, ProfileLine } from "@/components/ui/ProfileGlyph";
import { ButtonLink, TextLink } from "@/components/ui/buttons";
import { ProjectCta } from "@/components/cta/ProjectCta";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ogBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `About Us | ${site.name}, Athlone` },
  description:
    `${site.name} is a roof cladding and sheeting supplier in Athlone, Co. Westmeath, supplying farmers, contractors and self-builders. Order by phone or request a quote.`,
  alternates: { canonical: "/about" },
  openGraph: {
    ...ogBase,
    url: "/about",
    title: `About us | ${site.name}`,
  },
};

const audiences: {
  title: string;
  body: string;
  image: ImageKey;
  categories: CategorySlug[];
}[] = [
  {
    title: "Farmers",
    body: "Hay sheds, slatted sheds, stores, lean-tos and re-roofs. Sheets in long lengths, rooflights to let the light in, purlins to carry it all.",
    image: "agriHayShed",
    categories: [
      "box-profile-sheeting",
      "polycarbonate-corrugated-sheeting",
      "galvanised-purlins",
    ],
  },
  {
    title: "Contractors and builders",
    body: "Workshops, industrial units and commercial re-roofs. Sheeting cut to your schedule, with trims and flashings made to match.",
    image: "industrialSteel",
    categories: ["roof-cladding", "trims-flashings", "fixings-accessories"],
  },
  {
    title: "Self-builders and homeowners",
    body: "Garages, garden rooms, sheds and extensions. If it is your first roof, ring us and we will help you work out what to order.",
    image: "domesticBlackClad",
    categories: [
      "corrugated-sheeting",
      "trims-flashings",
      "fixings-accessories",
    ],
  },
];

export default function AboutPage() {
  const { claims, location } = site;
  const hero = images.agriWhiteBarn;
  const years = claims.experience.show ? claims.experience.years : null;

  const range: {
    label: string;
    value: string;
    profile: ProfileKind;
    href: string;
    pending?: boolean;
  }[] = [
    {
      label: "Roof and wall sheeting",
      value: "Box profile and corrugated",
      profile: "box",
      href: categoryHref("box-profile-sheeting"),
    },
    {
      label: "Rooflights",
      value: "Clear corrugated polycarbonate",
      profile: "polycarbonate",
      href: categoryHref("polycarbonate-corrugated-sheeting"),
    },
    {
      label: "Finishing",
      value: "Trims and flashings made to match",
      profile: "flashing",
      href: categoryHref("trims-flashings"),
    },
    {
      label: "Fixing",
      value: "Screws, bolts, washers and sealants",
      profile: "fixings",
      href: categoryHref("fixings-accessories"),
    },
    {
      label: "Structure",
      value: "Galvanised purlins, timber and RSJ beams",
      profile: "zpurlin",
      href: "/shop/timber-purlins",
    },
    {
      label: "Lighting",
      value: "LED high bay and solar street lights",
      profile: "led",
      href: "/shop/led-lighting",
    },
    {
      label: "Agri store",
      value: "Oxide and floor paint, fencing, ratchet straps",
      profile: "agri",
      href: "/shop/agri-store",
    },
  ];

  return (
    <>
      {/* ── Opening: dark field, the photograph straddles the fold into paper ── */}
      <section
        aria-labelledby="about-title"
        className="on-dark relative"
        style={{
          // Hard split: ink above the fold line, paper below, so the photo sits across both.
          background:
            "linear-gradient(to bottom, var(--color-ink) calc(100% - var(--fold)), var(--color-paper) calc(100% - var(--fold)))",
          ["--fold" as string]: "clamp(7rem, 4rem + 14vw, 17rem)",
        }}
      >
        <div className="container-wcs pt-[calc(var(--header-h)+clamp(2.5rem,1rem+6vw,7rem))] text-paper">
          <Eyebrow tone="light" className="fade-up">
            About us
          </Eyebrow>
          <h1
            id="about-title"
            className="font-display mt-7 text-[clamp(2.4rem,0.8rem+5.6vw,5.75rem)] leading-[0.92]"
          >
            <span className="line-mask">
              <span
                className="line-rise"
                style={{ "--d": "80ms" } as CSSProperties}
              >
                The cladding supplier
              </span>
            </span>
            <span className="line-mask">
              <span
                className="line-rise"
                style={{ "--d": "180ms" } as CSSProperties}
              >
                you can just ring.
              </span>
            </span>
          </h1>

          <div className="mt-10 grid-12 gap-y-6 pb-[clamp(2.5rem,1.5rem+4vw,5rem)] lg:mt-14">
            <p
              className="fade-up col-span-12 max-w-[44ch] text-body-l text-paper/85 md:col-span-7 lg:col-span-5"
              style={{ "--d": "420ms" } as CSSProperties}
            >
              Roof and wall cladding, sheeting and the parts that go with it,
              supplied from {location.locality}, {location.countyDisplay}. You
              tell us what you are building. We work out the rest with you.
            </p>
            <dl
              className="fade-up col-span-12 grid grid-cols-2 gap-x-6 gap-y-4 self-end text-small md:col-span-5 lg:col-span-4 lg:col-start-9"
              style={{ "--d": "540ms" } as CSSProperties}
            >
              <div className="border-t border-paper/20 pt-3">
                <dt className="font-label text-on-ink-muted">Based in</dt>
                <dd className="mt-1.5 font-medium">
                  {location.locality}, {location.countyDisplay}
                </dd>
              </div>
              {years && (
                <div className="border-t border-paper/20 pt-3">
                  <dt className="font-label text-on-ink-muted">In the trade</dt>
                  <dd className="tabular mt-1.5 font-medium">
                    Over {years} years
                  </dd>
                </div>
              )}
              <div className="border-t border-paper/20 pt-3">
                <dt className="font-label text-on-ink-muted">Ordering</dt>
                <dd className="mt-1.5 font-medium">Phone or WhatsApp</dd>
              </div>
              {claims.nationwideDelivery.show && (
                <div className="border-t border-paper/20 pt-3">
                  <dt className="font-label text-on-ink-muted">Delivery</dt>
                  <dd className="mt-1.5 font-medium">Nationwide</dd>
                </div>
              )}
            </dl>
          </div>
        </div>

        <div className="container-wcs">
          <div className="settle relative aspect-[4/3] overflow-hidden bg-paper-3 sm:aspect-[16/8] lg:aspect-[21/9]">
            <Image
              src={hero.src}
              alt={hero.alt}
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 1440px) 1344px, 100vw"
              className="object-cover"
              style={{ objectPosition: hero.focus }}
            />
          </div>
        </div>
      </section>

      {/* ── 01 Who we are ── */}
      <section aria-labelledby="who-title" className="py-section">
        <div className="container-wcs">
          <div className="grid-12 gap-y-10">
            <div className="col-span-12 lg:col-span-4">
              <Eyebrow index="01">Who we are</Eyebrow>
              <h2 id="who-title" className="sr-only">
                Who we are
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <p
                className="font-wide max-w-[30ch] text-[clamp(1.5rem,1.05rem+1.6vw,2.5rem)] leading-[1.16] font-medium tracking-[-0.018em]"
                data-reveal
              >
                {site.name} supplies steel roof and wall cladding
                {claims.cutToOrder.show
                  ? ", cut to the lengths you need,"
                  : ""}{" "}
                with the trims, fixings, purlins and timber that go with it.
              </p>
              <div
                className="mt-12 grid gap-x-10 gap-y-6 text-body-l text-ink/85 md:grid-cols-2"
                data-reveal
              >
                <p>
                  Most of what we do starts with a phone call or a WhatsApp. A
                  farmer putting a new roof on a hay shed. A contractor pricing
                  box profile for a unit. Someone building a garage at the end
                  of the garden. They tell us what they are building, we go
                  through the lengths and quantities, and we give them a price
                  for that job.
                </p>
                <p>
                  Priced items go in your basket, and you call us to pay. Cladding
                  is rarely a standard order, though: lengths, gauge, colour and
                  fixings all depend on the building. So sheeting and other
                  made-to-order items go on a quote request, and we price the job
                  with you.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 02 The trade: experience and materials, as a spec sheet ── */}
      <section aria-labelledby="trade-title" className="bg-paper-2 py-section">
        <div className="container-wcs">
          <div className="grid-12 gap-y-14">
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow index="02">The trade</Eyebrow>
              <h2
                id="trade-title"
                className="font-display mt-6 text-display-l"
                data-reveal
              >
                {years
                  ? `Over ${years} years in the trade.`
                  : "We know the trade."}
              </h2>
              <div
                className="mt-8 max-w-[52ch] space-y-5 text-body-l text-ink/85"
                data-reveal
              >
                <p>
                  That experience is the useful kind. Knowing which profile
                  suits a cattle shed and which suits a garage. Which fixings go
                  into timber purlins and which into steel. How to read a cut
                  list written on the back of an envelope.
                </p>
                {claims.steelOrigin.show && (
                  <p>
                    Our steel sheeting is made from British and Swedish steel.
                    Ask us about gauge and coating for your job and we will tell
                    you exactly what you are getting.
                  </p>
                )}
              </div>
              <div className="mt-10" data-reveal>
                <ButtonLink href="/shop" variant="ink" size="md" arrow>
                  Browse the range
                </ButtonLink>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="font-label flex justify-between border-b border-ink pb-3 text-muted">
                <span>What we supply</span>
                <span className="tabular">
                  {String(range.length).padStart(2, "0")} lines
                </span>
              </p>
              <ul>
                {range.map((r, i) => (
                  <li
                    key={r.label}
                    data-reveal
                    style={{ "--reveal-delay": `${i * 60}ms` } as CSSProperties}
                  >
                    <Link
                      href={r.href}
                      className="group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-line py-5 sm:grid-cols-[5.5rem_1fr_auto]"
                    >
                      <ProfileGlyph
                        kind={r.profile}
                        className="h-6 w-full text-forest transition-transform duration-500 ease-(--ease-out-expo) group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                      <span>
                        <span className="font-label block text-muted">
                          {r.label}
                        </span>
                        <span className="mt-1 block font-medium group-hover:underline group-hover:underline-offset-4">
                          {r.value}
                        </span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── 03 Who we supply: staggered triptych ── */}
      <section aria-labelledby="supply-title" className="py-section">
        <div className="container-wcs">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow index="03">Who we supply</Eyebrow>
              <h2
                id="supply-title"
                className="font-display mt-6 max-w-[18ch] text-display-l"
                data-reveal
              >
                Big sheds, small sheds and everything between.
              </h2>
            </div>
          </div>

          <ul className="mt-14 grid gap-x-[clamp(1rem,0.5rem+1.6vw,2rem)] gap-y-14 md:grid-cols-3 lg:mt-20">
            {audiences.map((a, i) => {
              const img = images[a.image];
              return (
                <li
                  key={a.title}
                  className={
                    i === 1
                      ? "md:mt-[clamp(3rem,1rem+6vw,7rem)]"
                      : i === 2
                        ? "md:mt-[clamp(1.5rem,0.5rem+3vw,3.5rem)]"
                        : undefined
                  }
                  data-reveal
                  style={{ "--reveal-delay": `${i * 90}ms` } as CSSProperties}
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-paper-3">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="(min-width: 768px) 30vw, 100vw"
                      className="object-cover"
                      style={{ objectPosition: img.focus }}
                    />
                  </div>
                  <p className="font-label tabular mt-5 text-forest">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="font-wide mt-2 text-h3 font-semibold tracking-[-0.01em]">
                    {a.title}
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-muted">{a.body}</p>
                  <p className="font-label mt-6 text-muted">Usually ordered</p>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {a.categories.map((slug) => (
                      <li key={slug}>
                        <Link
                          href={categoryHref(slug)}
                          className="inline-flex h-9 items-center rounded-xs border border-line px-3 text-small font-medium hover:border-ink"
                        >
                          {categoryBySlug[slug].shortName}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ── 04 Where we are ── */}
      <section
        aria-labelledby="where-title"
        className="on-dark relative overflow-hidden bg-ink py-section text-paper"
      >
        <ProfileLine
          kind="box"
          periods={18}
          className="pointer-events-none absolute inset-x-0 top-[clamp(1.5rem,1rem+2vw,3rem)] h-5 w-full text-paper/15"
        />
        <div className="container-wcs">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-7">
              <Eyebrow index="04" tone="light">
                Where we are
              </Eyebrow>
              <h2
                id="where-title"
                className="font-display mt-6 text-[clamp(3rem,1.2rem+7vw,8rem)] leading-[0.88]"
                data-reveal
              >
                {location.locality},
                <br />
                <span className="text-on-ink-muted">
                  {location.countyDisplay}
                </span>
              </h2>
            </div>
            <div
              className="col-span-12 flex flex-col justify-end lg:col-span-4 lg:col-start-9"
              data-reveal
            >
              <p className="text-body-l text-paper/85">
                {location.locality} sits in the middle of Ireland, on the M6
                between Dublin and Galway and on the Shannon. Wherever the job
                is, the first step is the same: call or WhatsApp with what you
                need.
              </p>
              <dl className="mt-8 space-y-4 text-small">
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-4">
                  <dt className="font-label text-on-ink-muted">Address</dt>
                  <dd>
                    {location.streetAddress ? (
                      <span className="font-medium">
                        {location.streetAddress}, {location.locality}
                        {location.eircode ? `, ${location.eircode}` : ""}
                      </span>
                    ) : (
                      <ToConfirm>Street address and Eircode</ToConfirm>
                    )}
                  </dd>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-paper/20 pt-4">
                  <dt className="font-label text-on-ink-muted">
                    Opening hours
                  </dt>
                  <dd>
                    {site.openingHours ? (
                      <ul className="text-right">
                        {site.openingHours.map((h) => (
                          <li key={h.days} className="tabular font-medium">
                            {h.days}: {h.hours}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ToConfirm>Opening hours</ToConfirm>
                    )}
                  </dd>
                </div>
              </dl>
              <div className="mt-8">
                <TextLink href="/contact" tone="light">
                  Contact and directions
                </TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-[clamp(3rem,2rem+4vw,6rem)]" aria-hidden="true" />
      <ProjectCta
        heading="Tell us what you're building."
        body="Send a rough cut list, a photo of the old roof or just the size of the shed. We will take it from there."
      />

      <JsonLd data={breadcrumbJsonLd([{ name: "About us", path: "/about" }])} />
    </>
  );
}
