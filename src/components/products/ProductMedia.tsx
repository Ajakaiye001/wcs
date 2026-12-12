import Image from "next/image";
import { ViewTransition } from "react";
import { images } from "@/config/images";
import type { Product } from "@/data/types";
import { cn } from "@/lib/cn";
import { ProfileGlyph } from "@/components/ui/ProfileGlyph";

/**
 * Product image with a consistent frame. When a product has no photo yet, a drawn
 * cross-section plate stands in, clearly labelled until the business supplies photography.
 * Named for the shared-element morph between the catalogue and the product page.
 */
export function ProductMedia({
  product,
  sizes,
  className,
  eager = false,
  morph = true,
  plateLabel = true,
}: {
  product: Product;
  sizes: string;
  className?: string;
  /** Above-the-fold image: load immediately at high priority. */
  eager?: boolean;
  morph?: boolean;
  plateLabel?: boolean;
}) {
  const img = product.image ? images[product.image] : null;

  const inner = img ? (
    <div className={cn("relative overflow-hidden bg-paper-3", className)}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="object-cover transition-transform duration-[1.2s] ease-(--ease-out-expo) group-hover:scale-[1.035]"
        style={{ objectPosition: img.focus }}
      />
    </div>
  ) : (
    <ProfilePlate product={product} className={className} label={plateLabel} />
  );

  if (!morph) return inner;
  return (
    <ViewTransition name={`product-${product.id}`} share="morph" default="none">
      {inner}
    </ViewTransition>
  );
}

function ProfilePlate({ product, className, label }: { product: Product; className?: string; label: boolean }) {
  return (
    <div
      role="img"
      aria-label={`Cross-section drawing of ${product.name}. Product photo to follow.`}
      className={cn("relative overflow-hidden bg-paper-2 text-ink", className)}
      style={{
        backgroundImage:
          "linear-gradient(to right, oklch(0.205 0.022 165 / 0.06) 1px, transparent 1px), linear-gradient(to bottom, oklch(0.205 0.022 165 / 0.06) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
        backgroundPosition: "-1px -1px",
      }}
    >
      <div className="absolute inset-0 grid place-items-center p-[12%]">
        <ProfileGlyph
          kind={product.profile}
          strokeWidth={2}
          className="w-full max-w-[26rem] transition-transform duration-700 ease-(--ease-out-expo) group-hover:scale-[1.04]"
        />
      </div>
      {label && (
        <div className="font-label absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-3 text-[0.625rem] text-muted">
          <span>Profile drawing</span>
          <span>Photo to follow</span>
        </div>
      )}
    </div>
  );
}
