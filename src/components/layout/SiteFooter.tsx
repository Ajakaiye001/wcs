import Link from "next/link";
import { nav, site } from "@/config/site";
import { shops } from "@/data/shops";
import { mailtoHref, telHref, whatsappHref, generalEnquiryMessage } from "@/lib/contact";
import { Wordmark } from "@/components/brand/Wordmark";
import { ProfileLine } from "@/components/ui/ProfileGlyph";
import { ToConfirm } from "@/components/ui/misc";

export function SiteFooter() {
  const year = 2026;
  return (
    <footer className="on-dark relative bg-ink text-paper">
      <div className="container-wcs pt-20 pb-10 sm:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <Link href="/" className="-m-2 inline-block p-2" aria-label={`${site.name}: home`}>
              <Wordmark className="h-12" />
            </Link>
            <p className="mt-6 max-w-[34ch] text-body-l text-on-ink-muted">
              Cladding and roof sheeting, timber and purlins, LED lighting and agri supplies from {site.location.locality}. Order by phone, or send us a quote request.
            </p>
          </div>

          <nav aria-label="Footer" className="col-span-6 sm:col-span-4 lg:col-span-2">
            <h2 className="font-label text-on-ink-muted">Navigate</h2>
            <ul className="mt-5 space-y-1">
              {[...nav, { label: "Get a quote", href: "/quote" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex min-h-10 items-center text-paper/85 transition-colors hover:text-paper">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Shops" className="col-span-6 sm:col-span-4 lg:col-span-3">
            <h2 className="font-label text-on-ink-muted">Shop</h2>
            <ul className="mt-5 space-y-1">
              {shops.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/shop/${c.slug}`}
                    className="flex min-h-10 items-center text-paper/85 transition-colors hover:text-paper"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="col-span-12 sm:col-span-4 lg:col-span-3">
            <h2 className="font-label text-on-ink-muted">Contact</h2>
            <address className="mt-5 space-y-4 not-italic">
              <p>
                <span className="block text-small text-on-ink-muted">Telephone</span>
                <a href={telHref} className="tabular text-lg font-semibold hover:text-forest-bright">
                  {site.contact.phoneInternational}
                </a>
              </p>
              <p>
                <span className="block text-small text-on-ink-muted">WhatsApp</span>
                <a
                  href={whatsappHref(generalEnquiryMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tabular text-lg font-semibold hover:text-forest-bright"
                >
                  {site.contact.whatsappDisplay}
                </a>
              </p>
              <p>
                <span className="block text-small text-on-ink-muted">Email</span>
                <a href={mailtoHref()} className="break-all hover:text-forest-bright">
                  {site.contact.email}
                </a>
              </p>
              <p>
                <span className="block text-small text-on-ink-muted">Location</span>
                {site.location.locality}, {site.location.countyDisplay}
              </p>
              {!site.openingHours && (
                <p>
                  <ToConfirm className="text-on-ink-muted">Opening hours</ToConfirm>
                </p>
              )}
            </address>
          </div>
        </div>
      </div>

      <div className="container-wcs overflow-x-clip" aria-hidden="true">
        <ProfileLine kind="box" periods={20} className="h-6 w-full text-paper/25" />
        <p
          className="font-display -mt-[0.06em] select-none text-center uppercase leading-[0.78] text-paper/[0.06]"
          // Sized so the word spans the container exactly: "MIDLANDS" renders about 6.81em wide at this width axis and tracking.
          style={{
            fontSize: "calc((min(100vw, 90rem) - 2 * var(--gutter)) / 6.84)",
            fontVariationSettings: '"wdth" 125',
            fontWeight: 900,
          }}
        >
          Midlands
        </p>
      </div>

      <div className="border-t border-paper/12">
        <div className="container-wcs flex flex-col gap-3 py-6 text-small text-on-ink-muted sm:flex-row sm:items-center sm:justify-between md:pr-24">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>
            {site.location.locality}, {site.location.countyDisplay}, {site.location.country}
          </p>
        </div>
      </div>
    </footer>
  );
}
