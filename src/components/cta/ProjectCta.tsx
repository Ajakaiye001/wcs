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
      <div aria-hidden="true" className="edge-corrugated bg-cobalt" />
      <div className="relative overflow-hidden bg-cobalt text-paper">
        {/* Faint repeated profile lines, like a sheet seen from above */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 flex flex-col justify-around opacity-[0.13]">
          {Array.from({ length: 7 }).map((_, i) => (
            <ProfileLine key={i} periods={28} className="h-6 w-full text-paper" />
          ))}
        </div>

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
