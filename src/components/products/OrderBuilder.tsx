"use client";

import { useId, useState } from "react";
import { Minus, Phone, Plus } from "lucide-react";
import { site } from "@/config/site";
import type { Product } from "@/data/types";
import { productEnquiryMessage, telHref, whatsappHref } from "@/lib/contact";
import { useSetActionMessage } from "@/lib/action-message";
import { buttonClasses } from "@/components/ui/buttons";
import { WhatsAppIcon } from "@/components/ui/Icons";

type OrderHint = Product["orderHint"];

/**
 * Lets a customer add lengths, quantity and colour before messaging.
 * Everything is optional: the WhatsApp button always works, with or without details.
 */
export function OrderBuilder({ productName, orderHint }: { productName: string; orderHint: OrderHint }) {
  const [size, setSize] = useState("");
  const [quantity, setQuantity] = useState("");
  const [colour, setColour] = useState("");
  const [delivery, setDelivery] = useState("");
  const id = useId();

  const message = productEnquiryMessage({ productName, size, quantity, colour, delivery });
  // The mobile action bar and floating button send the same message.
  useSetActionMessage(message);

  const step = (delta: number) =>
    setQuantity((q) => {
      const n = Math.max(0, (parseInt(q, 10) || 0) + delta);
      return n ? String(n) : "";
    });

  const field =
    "h-12 w-full rounded-xs border border-line-strong bg-paper px-3.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";

  return (
    <div className="bg-paper-2 p-5 sm:p-7">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-wide text-lg font-semibold">Order this product</h2>
        <p className="text-small text-muted">All fields optional</p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 xs:grid-cols-2">
        <div className="xs:col-span-2">
          <label htmlFor={`${id}-size`} className="mb-1.5 block text-small font-medium">
            {orderHint.sizeLabel}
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
          <div className="flex">
            <button
              type="button"
              onClick={() => step(-1)}
              className="grid size-12 shrink-0 place-items-center rounded-l-xs border border-r-0 border-line-strong bg-paper text-ink hover:bg-paper-3"
              aria-label="Decrease quantity"
            >
              <Minus aria-hidden="true" className="size-4" />
            </button>
            <input
              id={`${id}-qty`}
              inputMode="numeric"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value.replace(/[^\d]/g, "").slice(0, 5))}
              placeholder="0"
              className={`${field} tabular rounded-none text-center`}
              autoComplete="off"
            />
            <button
              type="button"
              onClick={() => step(1)}
              className="grid size-12 shrink-0 place-items-center rounded-r-xs border border-l-0 border-line-strong bg-paper text-ink hover:bg-paper-3"
              aria-label="Increase quantity"
            >
              <Plus aria-hidden="true" className="size-4" />
            </button>
          </div>
        </div>

        {orderHint.showColour ? (
          <div>
            <label htmlFor={`${id}-colour`} className="mb-1.5 block text-small font-medium">
              Colour / finish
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
        ) : (
          <div>
            <label htmlFor={`${id}-delivery`} className="mb-1.5 block text-small font-medium">
              Delivery to
            </label>
            <input
              id={`${id}-delivery`}
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              placeholder="Town or county"
              className={field}
              autoComplete="address-level2"
            />
          </div>
        )}

        {orderHint.showColour && (
          <div className="xs:col-span-2">
            <label htmlFor={`${id}-delivery`} className="mb-1.5 block text-small font-medium">
              Delivery to
            </label>
            <input
              id={`${id}-delivery`}
              value={delivery}
              onChange={(e) => setDelivery(e.target.value)}
              placeholder="Town or county"
              className={field}
              autoComplete="address-level2"
            />
          </div>
        )}
      </div>

      <figure className="mt-6">
        <figcaption className="font-label mb-2 flex items-center gap-2 text-muted">
          <WhatsAppIcon className="size-3.5" /> Your message
        </figcaption>
        <p
          className="relative rounded-xs rounded-tr-none border border-whatsapp/50 bg-[oklch(0.96_0.035_150)] px-4 py-3.5 text-small whitespace-pre-line text-ink"
          aria-live="polite"
        >
          {message}
        </p>
      </figure>

      <div className="mt-5 grid gap-3">
        <a
          href={whatsappHref(message)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses("whatsapp", "lg", "w-full")}
          aria-label={`WhatsApp to order ${productName} (opens WhatsApp)`}
        >
          <WhatsAppIcon className="size-5" />
          WhatsApp to order
        </a>
        <a href={telHref} className={buttonClasses("cobalt", "lg", "w-full")} aria-label={`Call to order: ${site.contact.phoneDisplay}`}>
          <Phone aria-hidden="true" className="size-[1.1rem]" strokeWidth={2} />
          Call to order
          <span className="tabular font-normal opacity-80">{site.contact.phoneDisplay}</span>
        </a>
      </div>
      <p className="mt-4 text-small text-muted">
        No online checkout or payment. We confirm the price, stock and delivery with you directly.
      </p>
    </div>
  );
}
