import type { Sale } from "@/data/types";

/** Price rules for "buy" products. No catalogue data here, so client components can use it. */

/** Selected options travel as one string, e.g. "12ft × 1m · Cream", in option-group order. */
export const CHOICE_SEPARATOR = " · ";

export function joinChoices(values: string[]): string | undefined {
  return values.length ? values.join(CHOICE_SEPARATOR) : undefined;
}

/**
 * Price of one unit for a "buy" product and its selected options, or null when the
 * selection is not valid (missing, extra or unknown values). Used by the checkout.
 */
export function unitPrice(sale: Extract<Sale, { mode: "buy" }>, choice?: string): number | null {
  const groups = sale.options ?? [];
  if (!groups.length) return choice ? null : sale.price;
  const values = (choice ?? "").split(CHOICE_SEPARATOR);
  if (values.length !== groups.length) return null;
  let price = sale.price;
  for (let i = 0; i < groups.length; i++) {
    const c = groups[i].choices.find((x) => x.value === values[i]);
    if (!c) return null;
    if (c.price !== undefined) price = c.price;
  }
  return price;
}

/** Every price the product can be bought at (for "from €X" labels and structured data). */
export function allPrices(sale: Extract<Sale, { mode: "buy" }>): number[] {
  const priced = (sale.options ?? []).find((g) => g.choices.some((c) => c.price !== undefined));
  return priced ? priced.choices.map((c) => c.price ?? sale.price) : [sale.price];
}

/** Lowest price a "buy" product can be bought for, for "from €X" labels. */
export function fromPrice(sale: Extract<Sale, { mode: "buy" }>): number {
  return Math.min(...allPrices(sale));
}

/** true when the customer has to pick something on the product page before buying. */
export function needsChoice(sale: Sale): boolean {
  return sale.mode === "buy" && (sale.options ?? []).some((g) => g.choices.length > 1);
}

/** The fixed selection for a buy item whose every option group has exactly one choice. */
export function fixedChoice(sale: Sale): string | undefined {
  if (sale.mode !== "buy" || !sale.options?.length || needsChoice(sale)) return undefined;
  return joinChoices(sale.options.map((g) => g.choices[0].value));
}
