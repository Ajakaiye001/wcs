"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Plus, ShoppingBag } from "lucide-react";
import { addToBasket } from "@/lib/basket";
import { cn } from "@/lib/cn";

type Props = {
  productId: string;
  name: string;
  href: string;
  image?: string;
  mode: "buy" | "quote";
  /** Buy items with options must be chosen on the product page. */
  needsChoice: boolean;
  /** Set when a buy item has exactly one choice, so the basket can price it. */
  choice?: string;
  unitPrice?: number;
  unit?: string;
  disabled?: boolean;
};

const btn =
  "relative z-[2] inline-flex h-11 items-center gap-2 rounded-xs px-4 font-wide text-[0.875rem] font-semibold transition-colors duration-300";

/** One-tap add from a product card. Items that need lengths or a choice still go to the product page. */
export function QuickAdd({ productId, name, href, image, mode, needsChoice, choice, unitPrice, unit, disabled }: Props) {
  const [added, setAdded] = useState(false);

  if (mode === "buy" && needsChoice) {
    return (
      <Link href={href} className={cn(btn, "bg-ink text-paper hover:bg-ink-3")}>
        Choose options
      </Link>
    );
  }

  const add = () => {
    addToBasket({ productId, mode, name, href, image, choice, quantity: 1, unitPrice, unit });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2200);
  };

  return (
    <button
      type="button"
      onClick={add}
      disabled={disabled}
      aria-label={`${mode === "buy" ? "Add to basket" : "Add to quote"}: ${name}`}
      className={cn(
        btn,
        mode === "buy" ? "bg-forest text-paper hover:bg-forest-deep" : "border border-ink/80 text-ink hover:bg-ink hover:text-paper",
        "disabled:opacity-50",
      )}
    >
      {added ? (
        <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
      ) : mode === "buy" ? (
        <ShoppingBag aria-hidden="true" className="size-4" strokeWidth={2} />
      ) : (
        <Plus aria-hidden="true" className="size-4" strokeWidth={2.25} />
      )}
      <span aria-live="polite">{added ? "Added" : mode === "buy" ? "Add to basket" : "Add to quote"}</span>
    </button>
  );
}
