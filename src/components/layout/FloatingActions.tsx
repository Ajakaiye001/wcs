"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { generalEnquiryMessage, telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { useActionMessage } from "@/lib/action-message";

/**
 * Mobile: a fixed Call / WhatsApp bar at the bottom of the screen. The body carries
 * matching bottom padding (--action-bar-h) so it never covers page content.
 * Desktop: a floating WhatsApp button that appears once the hero is scrolled past.
 */
export function FloatingActions() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [pastHero, setPastHero] = useState(false);

  // Only the homepage hides the button until the hero is scrolled past.
  useEffect(() => {
    if (!isHome) return;
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.6);
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isHome]);
  const visible = !isHome || pastHero;

  // On product pages the message names the product (set by the page).
  const actionMessage = useActionMessage();
  const waHref = whatsappHref(actionMessage ?? generalEnquiryMessage);

  return (
    <>
      {/* Mobile action bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid h-(--action-bar-h) grid-cols-2 border-t border-ink/10 bg-paper pb-[env(safe-area-inset-bottom)] md:hidden">
        <a
          href={telHref}
          className="flex items-center justify-center gap-2.5 bg-forest font-wide text-[0.9375rem] font-semibold text-paper active:bg-forest-deep"
          aria-label={`Call ${site.shortName} on ${site.contact.phoneDisplay}`}
        >
          <Phone aria-hidden="true" className="size-[1.1rem]" strokeWidth={2.1} />
          Call
        </a>
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2.5 bg-whatsapp font-wide text-[0.9375rem] font-semibold text-ink active:bg-whatsapp-deep"
          aria-label={`WhatsApp ${site.shortName} (opens WhatsApp)`}
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp
        </a>
      </div>

      {/* Desktop floating WhatsApp */}
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`WhatsApp ${site.shortName} (opens WhatsApp)`}
        tabIndex={visible ? undefined : -1}
        className={cn(
          "group fixed right-6 bottom-6 z-40 hidden h-14 items-center overflow-hidden rounded-full bg-whatsapp text-ink shadow-[0_10px_30px_-10px_oklch(0.205_0.022_165/0.45),0_2px_6px_oklch(0.205_0.022_165/0.15)] md:flex",
          "transition-[opacity,translate,background-color] duration-500 ease-(--ease-out-expo) hover:bg-whatsapp-deep",
          visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
        )}
      >
        <span className="grid size-14 shrink-0 place-items-center">
          <WhatsAppIcon className="size-7" />
        </span>
        <span className="max-w-0 overflow-hidden font-wide font-semibold whitespace-nowrap transition-[max-width,padding] duration-500 ease-(--ease-out-expo) group-hover:max-w-48 group-hover:pr-6 group-focus-visible:max-w-48 group-focus-visible:pr-6">
          WhatsApp us
        </span>
      </a>
    </>
  );
}
