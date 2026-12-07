import Link from "next/link";
import { categoryBySlug } from "@/data/categories";
import type { Product } from "@/data/types";
import { productEnquiryMessage, whatsappHref } from "@/lib/contact";
import { productHref } from "@/lib/catalogue";
import { cn } from "@/lib/cn";
import { ProductMedia } from "./ProductMedia";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";
import { ArrowRight, WhatsAppIcon } from "@/components/ui/Icons";

/** Short, factual chips pulled from supplied specs only. */
export function specChips(product: Product, max = 3) {
  const chips: string[] = [];
  for (const s of product.specifications) {
    if (s.label === "Thickness") chips.push(s.value);
    else if (s.label === "Sheet width") chips.push(`${s.value} wide`);
    else if (s.label === "Material" && s.value.length <= 18) chips.push(s.value);
  }
  if (product.sizeNote?.toLowerCase().startsWith("cut")) chips.push("Cut to order");
  return chips.slice(0, max);
}

type Variant = "grid" | "feature" | "row";

export function ProductCard({
  product,
  variant = "grid",
  sizes,
  headingLevel = "h3",
  className,
  eager = false,
}: {
  product: Product;
  variant?: Variant;
  sizes?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
  /** First visible cards: skip lazy loading. */
  eager?: boolean;
}) {
  const category = categoryBySlug[product.category];
  const href = productHref(product);
  const chips = specChips(product);
  const Heading = headingLevel;
  const message = productEnquiryMessage({ productName: product.name });

  const media = (
    <div className={cn("relative", variant === "row" ? "w-[38%] shrink-0 sm:w-[44%]" : "w-full")}>
      <ProductMedia
        product={product}
        eager={eager}
        plateLabel={variant !== "row"}
        sizes={
          sizes ??
          (variant === "feature"
            ? "(min-width: 1024px) 56vw, 100vw"
            : variant === "row"
              ? "(min-width: 1024px) 18vw, 40vw"
              : "(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw")
        }
        className={cn(variant === "feature" ? "aspect-[4/3] lg:aspect-[5/4]" : variant === "row" ? "aspect-square sm:aspect-[4/3]" : "aspect-[4/3]")}
      />
      {variant !== "row" && (
        <span className="pointer-events-none absolute top-0 left-0 flex items-center gap-2 bg-paper py-2 pr-3 pl-0 text-ink">
          <ProfileGlyph kind={product.profile} className="h-4 w-10 text-cobalt" strokeWidth={1.6} />
          <span className="font-label text-[0.625rem]">{category.shortName}</span>
        </span>
      )}
    </div>
  );

  return (
    <article
      className={cn(
        "group relative flex",
        variant === "row" ? "flex-row items-stretch gap-5 sm:gap-7" : "flex-col",
        product.published ? "" : "outline-2 outline-offset-4 outline-dashed outline-cobalt/50",
        className,
      )}
    >
      {media}
      <div className={cn("flex min-w-0 flex-1 flex-col", variant === "row" ? "py-1" : "pt-5")}>
        {!product.published && <p className="font-label mb-2 text-cobalt">Sample record: not published</p>}
        {variant === "row" && <p className="font-label text-muted">{category.shortName}</p>}
        <Heading
          className={cn(
            "font-wide font-semibold tracking-[-0.015em] text-ink",
            variant === "feature" ? "text-h3 sm:text-[2.125rem] sm:leading-[1.05]" : variant === "row" ? "mt-1.5 text-[1.1875rem] leading-tight sm:text-h3" : "text-h3",
          )}
        >
          <Link href={href} className="after:absolute after:inset-0 after:z-[1] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-cobalt">
            {product.name}
          </Link>
        </Heading>
        <p className={cn("mt-2.5 text-muted", variant === "row" ? "line-clamp-2 text-small sm:text-body" : "line-clamp-3 max-w-[48ch]")}>
          {product.summary}
        </p>

        {chips.length > 0 && variant !== "row" && (
          <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Key details">
            {chips.map((c) => (
              <li key={c} className="tabular rounded-xs border border-line px-2 py-1 text-[0.8125rem] font-medium text-ink/80">
                {c}
              </li>
            ))}
          </ul>
        )}

        <div className={cn("relative z-[2] mt-auto flex flex-wrap items-center gap-x-5 gap-y-3", variant === "row" ? "pt-3" : "pt-6")}>
          <Link
            href={href}
            tabIndex={-1}
            aria-hidden="true"
            className="inline-flex h-11 items-center gap-2.5 font-wide text-[0.9375rem] font-semibold text-ink"
          >
            View details
            <ArrowRight className="h-2.5 w-4 transition-transform duration-300 ease-(--ease-out-quart) group-hover:translate-x-[3px]" />
          </Link>
          <a
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`WhatsApp to enquire about ${product.name} (opens WhatsApp)`}
            className="inline-flex h-11 items-center gap-2 rounded-xs bg-whatsapp px-4 font-wide text-[0.875rem] font-semibold text-ink transition-colors duration-300 hover:bg-whatsapp-deep"
          >
            <WhatsAppIcon className="size-[1.1rem]" />
            {variant === "row" ? "Enquire" : "WhatsApp to enquire"}
          </a>
        </div>
      </div>
    </article>
  );
}
