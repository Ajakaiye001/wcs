const euro = new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR" });

/** €12.50 style, Irish formatting. */
export function formatPrice(amount: number) {
  return euro.format(amount);
}
