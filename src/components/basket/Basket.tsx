"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Phone, Plus, Trash2 } from "lucide-react";
import { site } from "@/config/site";
import { shops } from "@/data/shops";
import { basketOrderMessage, telHref, whatsappHref } from "@/lib/contact";
import { clearMode, removeLine, setQuantity, useBasket, type BasketLine } from "@/lib/basket";
import { formatPrice } from "@/lib/format";
import { buttonClasses } from "@/components/ui/buttons";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function Basket() {
  const lines = useBasket();
  const buy = lines.filter((l) => l.mode === "buy");
  const quote = lines.filter((l) => l.mode === "quote");

  if (lines.length === 0) return <EmptyBasket />;

  return (
    <div className="grid grid-cols-1 gap-y-20">
      {buy.length > 0 && <PhoneOrder lines={buy} />}
      {quote.length > 0 && <QuoteItems lines={quote} />}
    </div>
  );
}

function EmptyBasket() {
  return (
    <div className="border border-dashed border-line-strong p-8 sm:p-12">
      <p className="font-display text-display-m">Your basket is empty.</p>
      <p className="mt-4 max-w-[52ch] text-body-l text-muted">
        Add priced items and call us to pay, or add sheeting, purlins and other made-to-order items to a quote request.
      </p>
      <ul className="mt-8 flex flex-wrap gap-2">
        {shops.map((s) => (
          <li key={s.slug}>
            <Link href={`/shop/${s.slug}`} className="inline-flex h-11 items-center rounded-xs border border-line-strong px-4 font-medium hover:border-ink">
              {s.shortName}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Thumb({ line }: { line: BasketLine }) {
  return (
    <div className="relative size-20 shrink-0 overflow-hidden bg-paper-3 sm:size-24">
      {line.image && <Image src={line.image} alt="" fill sizes="96px" className="object-cover" />}
    </div>
  );
}

function Stepper({ line }: { line: BasketLine }) {
  return (
    <div className="flex h-10 items-center rounded-xs border border-line-strong">
      <button
        type="button"
        onClick={() => setQuantity(line.key, line.quantity - 1)}
        className="grid h-full w-10 place-items-center hover:bg-paper-3"
        aria-label={`Decrease quantity of ${line.name}`}
      >
        <Minus aria-hidden="true" className="size-3.5" />
      </button>
      <span className="tabular w-9 text-center text-small font-semibold" aria-live="polite">
        <span className="sr-only">Quantity </span>
        {line.quantity}
      </span>
      <button
        type="button"
        onClick={() => setQuantity(line.key, line.quantity + 1)}
        className="grid h-full w-10 place-items-center hover:bg-paper-3"
        aria-label={`Increase quantity of ${line.name}`}
      >
        <Plus aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}

function LineRow({ line, priced }: { line: BasketLine; priced: boolean }) {
  return (
    <li className="flex gap-4 border-b border-line py-5 sm:gap-6">
      <Thumb line={line} />
      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <Link href={line.href} className="font-wide font-semibold hover:underline">
            {line.name}
          </Link>
          {line.choice && <p className="mt-1 text-small text-muted">{line.choice}</p>}
          {line.details && <p className="mt-1 text-small text-muted">{line.details}</p>}
          {priced && line.unitPrice !== undefined && (
            <p className="tabular mt-1 text-small text-muted">
              {formatPrice(line.unitPrice)} {line.unit}
            </p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:flex-col sm:flex-nowrap sm:items-end sm:gap-2">
          <Stepper line={line} />
          {priced && line.unitPrice !== undefined && (
            <p className="tabular font-semibold">{formatPrice(line.unitPrice * line.quantity)}</p>
          )}
          <button
            type="button"
            onClick={() => removeLine(line.key)}
            className="inline-flex h-10 items-center gap-1.5 text-small text-muted hover:text-danger"
            aria-label={`Remove ${line.name}`}
          >
            <Trash2 aria-hidden="true" className="size-4" />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

function SectionHead({ id, title, body }: { id: string; title: string; body: string }) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
      <h2 id={id} className="font-display text-display-m">
        {title}
      </h2>
      <p className="max-w-[44ch] text-small text-muted sm:text-right">{body}</p>
    </div>
  );
}

function PhoneOrder({ lines }: { lines: BasketLine[] }) {
  const subtotal = lines.reduce((n, l) => n + (l.unitPrice ?? 0) * l.quantity, 0);
  const delivery = site.shop.deliveryFlatRate;

  return (
    <section aria-labelledby="order-title">
      <SectionHead id="order-title" title="Your order" body="Nothing is paid on the website. Call us with this list and we take the order and payment on the phone." />
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
        <ul className="lg:col-span-8">
          {lines.map((l) => (
            <LineRow key={l.key} line={l} priced />
          ))}
        </ul>
        <div className="lg:col-span-4 lg:pt-5">
          <dl className="bg-paper-2 p-6">
            <div className="flex justify-between gap-4 py-1.5">
              <dt className="text-muted">Subtotal</dt>
              <dd className="tabular font-medium">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4 py-1.5">
              <dt className="text-muted">Delivery</dt>
              <dd className="tabular text-right font-medium">{delivery !== null ? formatPrice(delivery) : "Arranged when you call"}</dd>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink pt-4">
              <dt className="font-wide font-semibold">Total</dt>
              <dd className="font-display tabular text-[1.75rem] leading-none">{formatPrice(subtotal + (delivery ?? 0))}</dd>
            </div>
            <p className="mt-2 text-right text-small text-muted">Incl. VAT{delivery === null && ", before delivery"}</p>
          </dl>
          <a href={telHref} className={buttonClasses("forest", "lg", "mt-4 w-full max-xs:px-3")}>
            <Phone aria-hidden="true" className="size-[1.05rem]" strokeWidth={2.25} />
            Call to pay: {site.contact.phoneDisplay}
          </a>
          <a
            href={whatsappHref(basketOrderMessage(lines))}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("outline", "md", "mt-3 w-full")}
          >
            <WhatsAppIcon className="size-5" />
            WhatsApp us the list first
          </a>
          <p className="mt-4 text-small text-muted">
            Sending the list is optional. It means we have your order in front of us when you ring.
          </p>
          <button type="button" onClick={() => clearMode("buy")} className="mt-2 inline-flex min-h-11 items-center text-small font-semibold underline underline-offset-4">
            Already ordered? Clear these items
          </button>
        </div>
      </div>
    </section>
  );
}

function QuoteItems({ lines }: { lines: BasketLine[] }) {
  return (
    <section aria-labelledby="quote-title">
      <SectionHead id="quote-title" title="Items to quote" body="Sheeting, purlins and made-to-order items. Send the quote form and we reply with a price." />
      <div className="grid grid-cols-1 gap-x-12 gap-y-10 lg:grid-cols-12">
        <ul className="lg:col-span-8">
          {lines.map((l) => (
            <LineRow key={l.key} line={l} priced={false} />
          ))}
        </ul>
        <div className="lg:col-span-4 lg:pt-5">
          <Link href="/quote" className={buttonClasses("forest", "lg", "w-full")}>
            Fill in the quote form
          </Link>
          <p className="mt-4 text-small text-muted">These items are already on the form. Add your name and phone number, then send it on WhatsApp.</p>
        </div>
      </div>
    </section>
  );
}
