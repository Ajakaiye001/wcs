"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { Check, Minus, Phone, Plus, ShoppingBag } from "lucide-react";
import { site } from "@/config/site";
import type { Product } from "@/data/types";
import { productEnquiryMessage, telHref, whatsappHref } from "@/lib/contact";
import { useSetActionMessage } from "@/lib/action-message";
import { addToBasket } from "@/lib/basket";
import { formatPrice } from "@/lib/format";
import { joinChoices, unitPrice } from "@/lib/pricing";
import { buttonClasses } from "@/components/ui/buttons";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

export type PurchaseProduct = Pick<Product, "id" | "name" | "sale" | "orderHint" | "inStock"> & {
  href: string;
  image?: string;
};

const field =
  "h-12 w-full rounded-xs border border-line-strong bg-paper px-3.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest";

function QuantityStepper({ id, value, onChange }: { id: string; value: number; onChange: (n: number) => void }) {
  const set = (n: number) => onChange(Math.max(1, Math.min(999, n)));
  return (
    <div className="flex">
      <button
        type="button"
        onClick={() => set(value - 1)}
        className="grid size-12 shrink-0 place-items-center rounded-l-xs border border-r-0 border-line-strong bg-paper text-ink hover:bg-paper-3 disabled:opacity-40"
        aria-label="Decrease quantity"
        disabled={value <= 1}
      >
        <Minus aria-hidden="true" className="size-4" />
      </button>
      <input
        id={id}
        inputMode="numeric"
        value={value}
        onChange={(e) => set(parseInt(e.target.value.replace(/[^\d]/g, ""), 10) || 1)}
        className={cn(field, "tabular w-20 rounded-none text-center")}
        autoComplete="off"
      />
      <button
        type="button"
        onClick={() => set(value + 1)}
        className="grid size-12 shrink-0 place-items-center rounded-r-xs border border-l-0 border-line-strong bg-paper text-ink hover:bg-paper-3"
        aria-label="Increase quantity"
      >
        <Plus aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

function Added({ label, href = "/basket", linkLabel = "View basket" }: { label: string; href?: string; linkLabel?: string }) {
  return (
    <p role="status" className="flex flex-wrap items-center justify-between gap-3 border border-forest/30 bg-forest-wash px-4 py-3 text-small">
      <span className="flex items-center gap-2 font-medium text-ink">
        <Check aria-hidden="true" className="size-4 text-forest" strokeWidth={2.5} />
        {label}
      </span>
      <Link href={href} className="font-semibold text-forest underline underline-offset-4">
        {linkLabel}
      </Link>
    </p>
  );
}

export function PurchasePanel({ product }: { product: PurchaseProduct }) {
  return product.sale.mode === "buy" ? <BuyPanel product={product} /> : <QuotePanel product={product} />;
}

function BuyPanel({ product }: { product: PurchaseProduct }) {
  const sale = product.sale as Extract<Product["sale"], { mode: "buy" }>;
  const id = useId();
  const groups = sale.options ?? [];
  const [values, setValues] = useState<string[]>(() => groups.map((g) => g.choices[0]?.value ?? ""));
  const [quantity, setQty] = useState(1);
  const [added, setAdded] = useState<string | null>(null);
  const choice = joinChoices(values);
  const price = unitPrice(sale, choice) ?? sale.price;
  const pick = (group: number, value: string) => setValues((v) => v.map((x, i) => (i === group ? value : x)));
  const outOfStock = product.inStock === false;

  useSetActionMessage(productEnquiryMessage({ productName: product.name }));

  const add = () => {
    addToBasket({
      productId: product.id,
      mode: "buy",
      name: product.name,
      href: product.href,
      image: product.image,
      choice,
      quantity,
      unitPrice: price,
      unit: sale.unit,
    });
    setAdded(`${quantity} × ${product.name}${choice ? ` (${choice})` : ""} added to your basket`);
  };

  return (
    <div className="bg-paper-2 p-5 sm:p-7">
      <p className="flex items-baseline gap-3">
        <span className="font-display tabular text-[2.5rem] leading-none">{formatPrice(price)}</span>
        <span className="text-muted">{sale.unit}</span>
      </p>
      <p className="mt-2 text-small text-muted">
        Incl. VAT.{" "}
        {site.shop.deliveryFlatRate !== null
          ? `Delivery ${formatPrice(site.shop.deliveryFlatRate)} per order.`
          : "Delivery arranged when you call."}
        {product.inStock === true && <span className="ml-2 font-semibold text-ink">In stock</span>}
        {outOfStock && <span className="ml-2 font-semibold text-danger">Out of stock</span>}
      </p>

      {groups.map((group, gi) => (
        <fieldset key={group.label} className="mt-6">
          <legend className="mb-2 text-small font-medium">
            {group.label}
            {group.choices.length > 1 && <span className="ml-2 font-normal text-muted">{values[gi]}</span>}
          </legend>
          <div className="flex flex-wrap gap-2">
            {group.choices.map((c) => {
              const on = c.value === values[gi];
              return (
                <label
                  key={c.value}
                  className={cn(
                    "inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-xs border px-4 text-[0.9375rem] font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest",
                    on ? "border-ink bg-ink text-paper" : "border-line-strong bg-paper hover:border-ink",
                  )}
                >
                  <input
                    type="radio"
                    name={`${id}-choice-${gi}`}
                    value={c.value}
                    checked={on}
                    onChange={() => pick(gi, c.value)}
                    className="sr-only"
                  />
                  {c.value}
                  {c.price !== undefined && (
                    <span className={cn("tabular text-small", on ? "text-paper/70" : "text-muted")}>{formatPrice(c.price)}</span>
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <div>
          <label htmlFor={`${id}-qty`} className="mb-1.5 block text-small font-medium">
            Quantity
          </label>
          <QuantityStepper id={`${id}-qty`} value={quantity} onChange={setQty} />
        </div>
        <button type="button" onClick={add} disabled={outOfStock} className={buttonClasses("forest", "lg", "min-w-0 flex-1 disabled:opacity-50")}>
          <ShoppingBag aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />
          Add to basket
        </button>
      </div>

      <div className="mt-4 min-h-0" aria-live="polite">
        {added && <Added label={added} />}
      </div>

      <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4 text-small text-muted">
        Nothing to pay online. Call us to pay when your basket is ready.
        <a
          href={whatsappHref(productEnquiryMessage({ productName: product.name }))}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline underline-offset-4"
        >
          Questions? WhatsApp us
        </a>
      </p>
    </div>
  );
}

function QuotePanel({ product }: { product: PurchaseProduct }) {
  const sale = product.sale as Extract<Product["sale"], { mode: "quote" }>;
  const { orderHint } = product;
  const id = useId();
  const [size, setSize] = useState("");
  const [colour, setColour] = useState("");
  const [quantity, setQty] = useState(1);
  const [added, setAdded] = useState<string | null>(null);

  const details = [size.trim() && `${orderHint.sizeLabel}: ${size.trim()}`, colour.trim() && `Colour / finish: ${colour.trim()}`]
    .filter(Boolean)
    .join(". ");
  const message = productEnquiryMessage({ productName: product.name, size, quantity, colour });
  useSetActionMessage(message);

  const add = () => {
    addToBasket({ productId: product.id, mode: "quote", name: product.name, href: product.href, image: product.image, details, quantity });
    setAdded(`${product.name} added to your quote`);
    setSize("");
    setColour("");
    setQty(1);
  };

  return (
    <div className="bg-paper-2 p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="font-display text-[1.75rem] leading-none">
          {sale.guidePrice ? (
            <>
              <span className="text-[1rem] font-normal text-muted">From </span>
              <span className="tabular">{formatPrice(sale.guidePrice.from)}</span>
              <span className="ml-2 text-[1rem] font-normal text-muted">{sale.guidePrice.unit}</span>
            </>
          ) : (
            "Priced to your job"
          )}
        </p>
        <p className="font-label text-forest">Quote item</p>
      </div>
      <p className="mt-3 text-small text-muted">
        Add it to your quote with your lengths and quantity. We reply with a price.
      </p>

      <div className="mt-6 grid grid-cols-1 gap-4 xs:grid-cols-2">
        <div className="xs:col-span-2">
          <label htmlFor={`${id}-size`} className="mb-1.5 block text-small font-medium">
            {orderHint.sizeLabel} <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={`${id}-size`}
            value={size}
            onChange={(e) => setSize(e.target.value)}
            placeholder={orderHint.sizePlaceholder}
            className={field}
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor={`${id}-qty`} className="mb-1.5 block text-small font-medium">
            Quantity
          </label>
          <QuantityStepper id={`${id}-qty`} value={quantity} onChange={setQty} />
        </div>
        {orderHint.showColour && (
          <div>
            <label htmlFor={`${id}-colour`} className="mb-1.5 block text-small font-medium">
              Colour / finish <span className="font-normal text-muted">(optional)</span>
            </label>
            <input
              id={`${id}-colour`}
              value={colour}
              onChange={(e) => setColour(e.target.value)}
              placeholder="e.g. green or dark grey"
              className={field}
              autoComplete="off"
            />
          </div>
        )}
      </div>

      <div className="mt-6 grid gap-3">
        <button type="button" onClick={add} className={buttonClasses("forest", "lg", "w-full")}>
          <Plus aria-hidden="true" className="size-[1.1rem]" strokeWidth={2.25} />
          Add to quote
        </button>
        <div aria-live="polite">{added && <Added label={added} href="/quote" linkLabel="Go to quote form" />}</div>
        <div className="grid gap-3 xs:grid-cols-2">
          <a
            href={whatsappHref(message)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("whatsapp", "md", "w-full")}
            aria-label={`WhatsApp about ${product.name} now (opens WhatsApp)`}
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp now
          </a>
          <a href={telHref} className={buttonClasses("outline", "md", "w-full")} aria-label={`Call ${site.shortName}: ${site.contact.phoneDisplay}`}>
            <Phone aria-hidden="true" className="size-[1.05rem]" strokeWidth={2} />
            Call {site.contact.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
