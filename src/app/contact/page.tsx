import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { site } from "@/config/site";
import { generalEnquiryMessage, mailtoHref, telHref, whatsappHref } from "@/lib/contact";
import { EnquiryForm } from "@/components/contact/EnquiryForm";
import { Eyebrow, ToConfirm } from "@/components/ui/misc";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { ogBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: `Contact ${site.shortName}: Call or WhatsApp for Prices` },
  description: `Call ${site.contact.phoneDisplay} or WhatsApp ${site.shortName} in Athlone, Co. Westmeath, for roof cladding and sheeting prices, cut lists and orders. Or send an enquiry online.`,
  alternates: { canonical: "/contact" },
  openGraph: { ...ogBase, url: "/contact", title: `Contact | ${site.name}` },
};

const toHand = [
  { title: "The building", body: "Length and width, and the roof pitch if you know it." },
  { title: "The sheet", body: "Profile and colour, if you have chosen. If not, we can help." },
  { title: "The cut list", body: "Lengths and quantities. A rough list or a photo of a drawing is fine." },
  { title: "The site", body: "The town or county the materials are going to." },
];

export default function ContactPage() {
  const { contact, location, openingHours } = site;
  const directions =
    location.streetAddress &&
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      [location.streetAddress, location.locality, location.eircode].filter(Boolean).join(", "),
    )}`;

  return (
    <>
      <section aria-labelledby="contact-title" className="pt-[calc(var(--header-h)+clamp(2rem,1rem+4vw,5rem))] pb-section">
        <div className="container-wcs">
          <div className="grid-12 gap-y-14">
            <div className="col-span-12 lg:col-span-5">
              <Eyebrow className="fade-up">Contact</Eyebrow>
              <h1
                id="contact-title"
                className="font-display mt-6 text-[clamp(2.5rem,1.3rem+4.4vw,5rem)] leading-[0.94]"
              >
                <span className="line-mask">
                  <span className="line-rise" style={{ "--d": "60ms" } as CSSProperties}>
                    Talk to us about
                  </span>
                </span>
                <span className="line-mask">
                  <span className="line-rise" style={{ "--d": "150ms" } as CSSProperties}>
                    your project.
                  </span>
                </span>
              </h1>
              <p className="fade-up mt-7 max-w-[42ch] text-body-l text-muted" style={{ "--d": "300ms" } as CSSProperties}>
                The quickest way to a price is a phone call or a WhatsApp. Prefer to write it down? Fill in the form
                and it opens as a WhatsApp message, ready to send.
              </p>

              <ul className="fade-up mt-10 border-t border-ink" style={{ "--d": "380ms" } as CSSProperties}>
                <Channel
                  href={telHref}
                  icon={<Phone aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />}
                  label="Call"
                  value={contact.phoneDisplay}
                  note="Best for prices and cut lists"
                  ariaLabel={`Call ${site.shortName} on ${contact.phoneDisplay}`}
                />
                <Channel
                  href={whatsappHref(generalEnquiryMessage)}
                  external
                  icon={<WhatsAppIcon className="size-[1.1rem]" />}
                  label="WhatsApp"
                  value={contact.whatsappDisplay}
                  note="Send photos, drawings or a cut list"
                  ariaLabel={`WhatsApp ${site.shortName} on ${contact.whatsappDisplay} (opens WhatsApp)`}
                />
                <Channel
                  href={mailtoHref("Enquiry from the website")}
                  icon={<Mail aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />}
                  label="Email"
                  value={contact.email}
                  note="For plans, drawings and paperwork"
                  ariaLabel={`Email ${site.shortName} at ${contact.email}`}
                  small
                />
              </ul>

              <dl className="fade-up mt-12 space-y-0 text-small" style={{ "--d": "460ms" } as CSSProperties}>
                <Row term="Location">
                  <span className="font-medium">
                    {location.locality}, {location.countyDisplay}
                  </span>
                </Row>
                <Row term="Address">
                  {location.streetAddress ? (
                    <span className="font-medium">
                      {location.streetAddress}
                      {location.eircode ? `, ${location.eircode}` : ""}
                    </span>
                  ) : (
                    <ToConfirm>Street address and Eircode</ToConfirm>
                  )}
                </Row>
                <Row term="Opening hours">
                  {openingHours ? (
                    <ul className="text-right">
                      {openingHours.map((h) => (
                        <li key={h.days} className="tabular font-medium">
                          {h.days}: {h.hours}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ToConfirm>Opening hours</ToConfirm>
                  )}
                </Row>
              </dl>
              {directions && (
                <a
                  href={directions}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
                >
                  Get directions
                  <ArrowUpRight aria-hidden="true" className="size-4" />
                </a>
              )}
            </div>

            <div className="col-span-12 lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
              <div className="fade-up" style={{ "--d": "250ms" } as CSSProperties}>
                <EnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="hand-title" className="bg-paper-2 py-[calc(var(--section)*0.8)]">
        <div className="container-wcs">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Before you get in touch</Eyebrow>
              <h2 id="hand-title" className="font-display mt-6 text-display-m" data-reveal>
                Useful to have to hand.
              </h2>
            </div>
            <p className="max-w-[36ch] text-muted" data-reveal>
              None of it is essential. We can start from a rough idea and work it out with you.
            </p>
          </div>
          <div aria-hidden="true" className="ruler mt-12 h-3 text-ink/30" />
          <ol className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
            {toHand.map((t, i) => (
              <li
                key={t.title}
                className="border-b border-line py-7 lg:border-b-0"
                data-reveal
                style={{ "--reveal-delay": `${i * 70}ms` } as CSSProperties}
              >
                <p className="font-label tabular text-forest">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="font-wide mt-3 text-h3 font-semibold tracking-[-0.01em]">{t.title}</h3>
                <p className="mt-2 max-w-[32ch] text-muted">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${site.name}`,
          url: `${site.url}/contact`,
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Contact", path: "/contact" }])} />
    </>
  );
}

function Channel({
  href,
  icon,
  label,
  value,
  note,
  ariaLabel,
  external = false,
  small = false,
}: {
  href: string;
  icon: ReactNode;
  label: string;
  value: string;
  note: string;
  ariaLabel: string;
  external?: boolean;
  small?: boolean;
}) {
  return (
    <li>
      <a
        href={href}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="group grid grid-cols-[1fr_auto] items-center gap-x-4 border-b border-line py-5"
      >
        <span className="min-w-0">
          <span className="font-label flex items-center gap-2 text-muted">
            <span className="text-forest">{icon}</span>
            {label}
          </span>
          <span
            className={
              small
                ? "mt-2 block font-wide text-[clamp(1.05rem,0.9rem+0.6vw,1.35rem)] font-semibold [overflow-wrap:anywhere]"
                : "font-display tabular mt-2 block text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-none"
            }
          >
            {value}
          </span>
          <span className="mt-2 block text-small text-muted">{note}</span>
        </span>
        <span
          aria-hidden="true"
          className="grid size-11 place-items-center rounded-full border border-line-strong transition-colors duration-300 group-hover:border-ink group-hover:bg-ink group-hover:text-paper"
        >
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </a>
    </li>
  );
}

function Row({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4 first:border-t">
      <dt className="font-label text-muted">{term}</dt>
      <dd>{children}</dd>
    </div>
  );
}
