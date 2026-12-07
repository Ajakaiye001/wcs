import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { ArrowRight, WhatsAppIcon } from "./Icons";

export type ButtonVariant =
  | "cobalt"
  | "whatsapp"
  | "ink"
  | "outline"
  | "outline-light"
  | "light";
export type ButtonSize = "md" | "lg" | "sm";

const base =
  "group/btn relative inline-flex items-center justify-center gap-3 rounded-xs font-wide font-semibold whitespace-nowrap select-none " +
  "transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-(--ease-out-quart) " +
  "active:translate-y-px disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  cobalt: "bg-cobalt text-paper hover:bg-cobalt-deep shadow-[inset_0_-2px_0_oklch(0_0_0/0.18)]",
  whatsapp: "bg-whatsapp text-ink hover:bg-whatsapp-deep shadow-[inset_0_-2px_0_oklch(0_0_0/0.12)]",
  ink: "bg-ink text-paper hover:bg-ink-3",
  outline: "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
  "outline-light": "border border-paper/55 text-paper hover:bg-paper hover:text-ink hover:border-paper",
  light: "bg-paper text-ink hover:bg-paper-3",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-4 text-small",
  md: "h-13 px-6 text-[0.9375rem]",
  lg: "h-15 px-7 text-base sm:h-16 sm:px-8 sm:text-[1.0625rem]",
};

export function buttonClasses(variant: ButtonVariant = "cobalt", size: ButtonSize = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

/** Internal navigation button. */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
  arrow = false,
  ...rest
}: CommonProps & { href: string; arrow?: boolean } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)} {...rest}>
      {children}
      {arrow && (
        <ArrowRight className="h-3 w-5 transition-transform duration-300 ease-(--ease-out-quart) group-hover/btn:translate-x-[3px]" />
      )}
    </Link>
  );
}

/** Tap to call the business. Number comes from the central config. */
export function CallButton({
  variant = "cobalt",
  size = "md",
  className,
  label = "Call to order",
  showNumber = false,
}: Omit<CommonProps, "children"> & { label?: string; showNumber?: boolean }) {
  return (
    <a
      href={telHref}
      className={buttonClasses(variant, size, className)}
      aria-label={`${label}: ${site.contact.phoneDisplay}`}
    >
      <Phone aria-hidden="true" className="size-[1.05em] shrink-0" strokeWidth={2} />
      <span>{label}</span>
      {showNumber && (
        <span className="tabular hidden font-normal opacity-80 sm:inline">{site.contact.phoneDisplay}</span>
      )}
    </a>
  );
}

/** Opens WhatsApp with a pre-written message. */
export function WhatsAppButton({
  message,
  variant = "whatsapp",
  size = "md",
  className,
  label = "WhatsApp to order",
  context,
}: Omit<CommonProps, "children"> & { message?: string; label?: string; context?: string }) {
  return (
    <a
      href={whatsappHref(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={buttonClasses(variant, size, className)}
      aria-label={context ? `${label} about ${context} (opens WhatsApp)` : `${label} (opens WhatsApp)`}
    >
      <WhatsAppIcon className="size-[1.2em] shrink-0" />
      <span>{label}</span>
    </a>
  );
}

/** Understated text link with an arrow. */
export function TextLink({
  href,
  children,
  className,
  tone = "ink",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "ink" | "light" | "cobalt";
}) {
  const toneClass =
    tone === "light" ? "text-paper decoration-paper/40" : tone === "cobalt" ? "text-cobalt decoration-cobalt/40" : "text-ink decoration-ink/30";
  return (
    <Link
      href={href}
      className={cn(
        "group/tl inline-flex items-center gap-2.5 font-wide font-semibold underline underline-offset-[6px] decoration-1 transition-[text-decoration-color] duration-300 hover:decoration-current",
        toneClass,
        className,
      )}
    >
      {children}
      <ArrowRight className="h-2.5 w-4 transition-transform duration-300 ease-(--ease-out-quart) group-hover/tl:translate-x-[3px]" />
    </Link>
  );
}
