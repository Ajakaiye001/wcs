import Image from "next/image";
import { site } from "@/config/site";
import { generalEnquiryMessage, telHref } from "@/lib/contact";
import { CallButton, WhatsAppButton } from "@/components/ui/buttons";
import { ProfileLine } from "@/components/ui/ProfileGlyph";

/** The closing enquiry block used at the foot of most pages. */
export function ProjectCta({
  heading = "Have a project in mind?",
  body = "Tell us what you need. Our team can help you find the right materials for your project.",
  message = generalEnquiryMessage,
}: {
  heading?: string;
  body?: string;
  message?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="on-dark relative isolate">
      <div aria-hidden="true" className="edge-corrugated bg-forest" />
      <div className="relative isolate overflow-hidden bg-forest text-paper">
        {/* Faint repeated profile lines, like a sheet seen from above */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex flex-col justify-around opacity-[0.13]">
          {Array.from({ length: 7 }).map((_, i) => (
            <ProfileLine key={i} periods={28} className="h-6 w-full text-paper" />
          ))}
        </div>

        {/* The logo's gable and furrows, large and faint: the brand mark as a surface, not a badge */}
        <Image
          src="/brand/logo-symbol-white.png"
          alt=""
          aria-hidden="true"
          width={422}
          height={296}
          sizes="(min-width: 1024px) 44rem, 90vw"
          className="pointer-events-none absolute -right-[12%] -bottom-[8%] -z-10 w-[min(90vw,44rem)] opacity-[0.07] select-none lg:right-[-4%]"
        />

        <div className="container-wcs py-section">
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-7">
              <h2 id="cta-title" className="font-display text-display-l" data-reveal>
                {heading}
              </h2>
              <p className="mt-6 max-w-[40ch] text-body-l text-paper/85" data-reveal>
                {body}
              </p>
              <div className="mt-10 flex flex-col gap-3 xs:flex-row" data-reveal>
                <CallButton variant="light" size="lg" label="Call us" />
                <WhatsAppButton size="lg" label="Chat on WhatsApp" message={message} />
              </div>
            </div>

            <div className="col-span-12 flex flex-col justify-end lg:col-span-5" data-reveal>
              <p className="font-label text-paper/70">Or ring us directly</p>
              <a
                href={telHref}
                className="font-display tabular mt-3 block text-[clamp(2.1rem,0.9rem+3.3vw,4rem)] leading-none whitespace-nowrap decoration-2 underline-offset-[0.14em] hover:underline"
              >
                {site.contact.phoneDisplay}
              </a>
              <p className="mt-4 text-small text-paper/75">
                Big or made-to-order job? We price it with you and confirm stock and delivery directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
