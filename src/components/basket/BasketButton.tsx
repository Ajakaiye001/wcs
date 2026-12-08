"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { basketCount, useBasket } from "@/lib/basket";
import { cn } from "@/lib/cn";

/** Header basket link with a live item count. */
export function BasketButton({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const count = basketCount(useBasket());
  return (
    <Link
      href="/basket"
      onClick={onNavigate}
      aria-label={count ? `Basket, ${count} ${count === 1 ? "item" : "items"}` : "Basket, empty"}
      className={cn("relative flex h-11 items-center gap-2 px-2 text-[0.9375rem] font-semibold", className)}
    >
      <ShoppingBag aria-hidden="true" className="size-[1.35rem]" strokeWidth={1.9} />
      <span className="hidden sm:inline">Basket</span>
      {count > 0 && (
        <span className="tabular grid h-5 min-w-5 place-items-center rounded-full bg-cobalt px-1.5 text-[0.75rem] leading-none font-bold text-paper">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
