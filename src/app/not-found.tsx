import type { Metadata } from "next";
import Link from "next/link";
import { categories } from "@/data/categories";
import { site } from "@/config/site";
import { ButtonLink, CallButton, WhatsAppButton } from "@/components/ui/buttons";
import { Eyebrow } from "@/components/ui/misc";
import { ProfileGlyph, ProfileLine } from "@/components/ui/ProfileGlyph";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="pt-[calc(var(--header-h)+clamp(3rem,2rem+5vw,7rem))] pb-section">
      <div className="container-wcs">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-7">
            <Eyebrow index="404">Page not found</Eyebrow>
            <h1 id="nf-title" className="font-display mt-6 text-[clamp(2.5rem,1.2rem+5vw,5.5rem)] leading-[0.94]">
              Nothing cut to this length.
            </h1>
            <p className="mt-7 max-w-[46ch] text-body-l text-muted">
              The page you were looking for isn&apos;t here. It may have moved when the website was rebuilt. Try the
              product range, or ring us and we will point you to what you need.
            </p>
            <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <ButtonLink href="/products" variant="ink" size="lg" arrow>
                Browse products
              </ButtonLink>
              <CallButton variant="outline" size="lg" label="Call us" />
              <WhatsAppButton size="lg" label="WhatsApp us" message={`Hello ${site.shortName}, I couldn't find a page on your website. Could you help?`} />
            </div>
          </div>

          <nav aria-label="Product categories" className="col-span-12 lg:col-span-4 lg:col-start-9">
            <p className="font-label border-b border-ink pb-3 text-muted">Or go straight to</p>
            <ul>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    className="group flex items-center justify-between gap-4 border-b border-line py-3.5 font-medium hover:text-cobalt"
                  >
                    {c.name}
                    <ProfileGlyph kind={c.profile} className="h-4 w-10 shrink-0 text-muted group-hover:text-cobalt" strokeWidth={1.5} />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ProfileLine kind="box" periods={14} className="mt-[clamp(3rem,2rem+5vw,7rem)] h-6 w-full text-line-strong" />
      </div>
    </section>
  );
}
