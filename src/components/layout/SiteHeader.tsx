"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Phone } from "lucide-react";
import { nav, site } from "@/config/site";
import { categories } from "@/data/categories";
import { telHref, whatsappHref, generalEnquiryMessage } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { useActionMessage } from "@/lib/action-message";
import { Wordmark } from "@/components/brand/Wordmark";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { buttonClasses } from "@/components/ui/buttons";

/** Routes that open with a full-bleed dark hero, where the header starts transparent. */
const OVERLAY_ROUTES = new Set(["/", "/about"]);

function isActive(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  // On a product page this names the product (set by the order form).
  const waMessage = useActionMessage() ?? generalEnquiryMessage;
  const overlayRoute = OVERLAY_ROUTES.has(pathname);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 24);
        // Tuck the header away while reading down the page; bring it back on any scroll up.
        if (y > 480 && y > lastY + 6) setHidden(true);
        else if (y < lastY - 6 || y < 480) setHidden(false);
        lastY = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Close the menu whenever the route changes.
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  const transparent = overlayRoute && !scrolled;

  return (
    <>
      <header
        data-transparent={transparent || undefined}
        className={cn(
          "fixed inset-x-0 top-0 z-50 h-(--header-h) transition-[background-color,color,box-shadow,translate] duration-500 ease-(--ease-out-quart)",
          transparent
            ? "on-dark bg-transparent text-paper"
            : "bg-paper/97 text-ink shadow-[0_1px_0_var(--color-line)]",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        <div className="container-wcs flex h-full items-center justify-between gap-6">
          <Link
            href="/"
            className="-m-2 p-2"
            aria-label={`${site.name}: home`}
          >
            <Wordmark />
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative flex h-11 items-center px-4 text-[0.9375rem] font-medium transition-opacity duration-300",
                        active ? "opacity-100" : "opacity-75 hover:opacity-100",
                      )}
                    >
                      {item.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute inset-x-4 bottom-1.5 h-[2px] origin-left bg-current transition-transform duration-500 ease-(--ease-out-expo)",
                          active ? "scale-x-100" : "scale-x-0",
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={telHref}
              className="tabular mr-2 hidden items-center gap-2 text-[0.9375rem] font-semibold xl:flex"
              aria-label={`Call ${site.shortName} on ${site.contact.phoneDisplay}`}
            >
              {site.contact.phoneDisplay}
            </a>
            {/* Wrapped: buttonClasses sets its own display, which would beat a "hidden" class. */}
            <div className="hidden items-center gap-2 md:flex">
              <a
                href={telHref}
                className={buttonClasses(
                  transparent ? "light" : "cobalt",
                  "sm",
                )}
                aria-label={`Call us: ${site.contact.phoneDisplay}`}
              >
                <Phone aria-hidden="true" className="size-4" strokeWidth={2} />
                Call us
              </a>
              <a
                href={whatsappHref(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("whatsapp", "sm")}
                aria-label={`WhatsApp ${site.shortName} (opens WhatsApp)`}
              >
                <WhatsAppIcon className="size-[1.15rem]" />
                WhatsApp
              </a>
            </div>
            <button
              ref={toggleRef}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="-mr-2 flex h-11 items-center gap-3 px-2 text-[0.9375rem] font-semibold lg:hidden"
            >
              <span>Menu</span>
              <span aria-hidden="true" className="flex w-6 flex-col gap-[5px]">
                <span className="h-[2px] w-full bg-current" />
                <span className="h-[2px] w-2/3 self-end bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        id="site-menu"
        ref={dialogRef}
        aria-label="Site menu"
        onClose={() => {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }}
        className="site-menu on-dark fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-ink p-0 text-paper backdrop:bg-transparent lg:hidden"
      >
        <div className="flex min-h-full flex-col">
          <div className="container-wcs flex h-(--header-h) shrink-0 items-center justify-between">
            <Link
              href="/"
              onClick={closeMenu}
              className="-m-2 p-2"
              aria-label={`${site.name}: home`}
            >
              <Wordmark />
            </Link>
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-2 flex h-11 items-center gap-3 px-2 text-[0.9375rem] font-semibold"
            >
              Close
              <span aria-hidden="true" className="relative block size-5">
                <span className="absolute top-1/2 left-0 h-[2px] w-full rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 h-[2px] w-full -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Menu" className="container-wcs flex-1 pt-6">
            <ul className="border-t border-paper/15">
              {nav.map((item, i) => (
                <li
                  key={item.href}
                  className="menu-item border-b border-paper/15"
                  style={{ "--i": i } as CSSProperties}
                >
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={
                      isActive(pathname, item.href) ? "page" : undefined
                    }
                    className="group flex items-baseline gap-4 py-4"
                  >
                    <span className="font-label tabular text-cobalt-bright">
                      0{i + 1}
                    </span>
                    <span className="font-display text-[clamp(2.25rem,9vw,3.5rem)] leading-none group-aria-[current=page]:text-cobalt-bright">
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <p className="font-label mt-8 text-on-ink-muted">Products</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link
                    href={`/products/${c.slug}`}
                    onClick={closeMenu}
                    className="flex min-h-11 items-center text-[0.9375rem] text-paper/85 hover:text-paper"
                  >
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="container-wcs shrink-0 pt-8 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
            <div className="grid grid-cols-2 gap-3">
              <a
                href={telHref}
                className={buttonClasses("cobalt", "md", "w-full")}
              >
                <Phone aria-hidden="true" className="size-4" strokeWidth={2} />
                Call
              </a>
              <a
                href={whatsappHref(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses("whatsapp", "md", "w-full")}
              >
                <WhatsAppIcon className="size-5" />
                WhatsApp
              </a>
            </div>
            <p className="tabular mt-4 text-center text-small text-on-ink-muted">
              {site.contact.phoneInternational} · {site.location.locality},{" "}
              {site.location.countyDisplay}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
