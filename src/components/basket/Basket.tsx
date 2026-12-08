"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { Lock, Minus, Plus, Trash2 } from "lucide-react";
import { site } from "@/config/site";
import { shops } from "@/data/shops";
import { basketOrderMessage, mailtoHref, quoteRequestMessage, telHref, whatsappHref, type QuoteContact } from "@/lib/contact";
import { clearMode, removeLine, setQuantity, useBasket, type BasketLine } from "@/lib/basket";
import { formatPrice } from "@/lib/format";
import { buttonClasses } from "@/components/ui/buttons";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

export function Basket() {
  const lines = useBasket();
  const buy = lines.filter((l) => l.mode === "buy");
  const quote = lines.filter((l) => l.mode === "quote");

  if (lines.length === 0) return <EmptyBasket />;

  return (
    <div className="grid gap-y-20">
      {buy.length > 0 && <PayOnline lines={buy} />}
      {quote.length > 0 && <QuoteRequest lines={quote} />}
    </div>
  );
}

function EmptyBasket() {
  return (
    <div className="border border-dashed border-line-strong p-8 sm:p-12">
      <p className="font-display text-display-m">Your basket is empty.</p>
      <p className="mt-4 max-w-[52ch] text-body-l text-muted">
        Add smaller items to pay online, or add sheeting, purlins and other made-to-order items to a quote request.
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
        <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-2">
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

function SectionHead({ id, index, title, body }: { id: string; index: string; title: string; body: string }) {
  return (
    <div className="flex flex-col gap-3 border-b border-ink pb-5 sm:flex-row sm:items-end sm:justify-between">
      <h2 id={id} className="font-display text-display-m">
        <span className="tabular mr-3 text-cobalt">{index}</span>
        {title}
      </h2>
      <p className="max-w-[44ch] text-small text-muted sm:text-right">{body}</p>
    </div>
  );
}

function PayOnline({ lines }: { lines: BasketLine[] }) {
  const [state, setState] = useState<{ status: "idle" | "loading" | "error" | "unavailable"; message?: string }>({ status: "idle" });
  const subtotal = lines.reduce((n, l) => n + (l.unitPrice ?? 0) * l.quantity, 0);
  const delivery = site.shop.deliveryFlatRate;
  const total = subtotal + (delivery ?? 0);

  const checkout = async () => {
    setState({ status: "loading" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: lines.map((l) => ({ productId: l.productId, choice: l.choice, quantity: l.quantity })) }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string; message?: string };
      if (res.ok && data.url) {
        window.location.assign(data.url);
        return;
      }
      if (data.error === "not_configured" || data.error === "live_key_in_development") {
        setState({ status: "unavailable" });
        return;
      }
      setState({ status: "error", message: data.message ?? "The payment page could not be opened. Please try again." });
    } catch {
      setState({ status: "error", message: "No connection. Check your internet and try again." });
    }
  };

  return (
    <section aria-labelledby="pay-title">
      <SectionHead id="pay-title" index="01" title="Pay online" body="Card payment through Stripe. You are taken to a secure payment page to pay." />
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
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
              <dd className="tabular text-right font-medium">{delivery !== null ? formatPrice(delivery) : "Arranged after you order"}</dd>
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-ink pt-4">
              <dt className="font-wide font-semibold">Total</dt>
              <dd className="font-display tabular text-[1.75rem] leading-none">{formatPrice(total)}</dd>
            </div>
            <p className="mt-2 text-right text-small text-muted">Incl. VAT</p>
          </dl>
          <button
            type="button"
            onClick={checkout}
            disabled={state.status === "loading"}
            className={buttonClasses("cobalt", "lg", "mt-4 w-full")}
          >
            <Lock aria-hidden="true" className="size-[1.05rem]" strokeWidth={2.25} />
            {state.status === "loading" ? "Opening secure checkout…" : "Checkout securely"}
          </button>
          <div aria-live="polite" className="mt-4 text-small">
            {state.status === "error" && <p className="border border-danger/40 bg-danger-wash px-4 py-3 text-danger">{state.message}</p>}
            {state.status === "unavailable" && (
              <div className="border border-line-strong bg-paper px-4 py-4">
                <p className="font-semibold text-ink">Online payment isn&apos;t switched on yet.</p>
                <p className="mt-1 text-muted">Send this order on WhatsApp or call us, and we will confirm the total and how to pay.</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <a
                    href={whatsappHref(basketOrderMessage(lines))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonClasses("whatsapp", "sm")}
                  >
                    <WhatsAppIcon className="size-4" />
                    Send order on WhatsApp
                  </a>
                  <a href={telHref} className={buttonClasses("outline", "sm")}>
                    Call {site.contact.phoneDisplay}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function QuoteRequest({ lines }: { lines: BasketLine[] }) {
  const id = useId();
  const [c, setC] = useState<QuoteContact>({ name: "", phone: "", email: "", location: "", notes: "" });
  const [errors, setErrors] = useState<Partial<Record<"name" | "contact", string>>>({});
  const [sent, setSent] = useState<null | "whatsapp" | "email">(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const update = (k: keyof QuoteContact) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setC((prev) => ({ ...prev, [k]: e.target.value }));

  const validate = () => {
    const next: typeof errors = {};
    if (!c.name.trim()) next.name = "Enter your name.";
    const phoneOk = c.phone.replace(/\D/g, "").length >= 7;
    const emailOk = EMAIL_RE.test(c.email.trim());
    if (!c.phone.trim() && !c.email.trim()) next.contact = "Enter a phone number or an email address so we can send the price.";
    else if (c.phone.trim() && !phoneOk) next.contact = "That phone number looks too short.";
    else if (c.email.trim() && !emailOk) next.contact = "That email address doesn't look right.";
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return false;
    }
    return true;
  };

  const message = quoteRequestMessage(lines, c);
  const send = (channel: "whatsapp" | "email") => {
    if (!validate()) return;
    if (channel === "whatsapp") {
      const win = window.open(whatsappHref(message), "_blank");
      if (win) win.opener = null;
    } else {
      window.location.href = mailtoHref("Quote request from the website", message);
    }
    setSent(channel);
  };

  const field =
    "w-full rounded-xs border bg-paper px-3.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt";
  const errorList = Object.values(errors);

  return (
    <section aria-labelledby="quote-title">
      <SectionHead id="quote-title" index="02" title="Quote request" body="Sheeting, purlins and made-to-order items. Send the list and we reply with a price." />
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <ul className="lg:col-span-7">
          {lines.map((l) => (
            <LineRow key={l.key} line={l} priced={false} />
          ))}
        </ul>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            send("whatsapp");
          }}
          className="bg-paper-2 p-6 lg:col-span-5 lg:mt-5"
        >
          <h3 className="font-wide text-lg font-semibold">Where should we send the price?</h3>
          {errorList.length > 0 && (
            <div ref={summaryRef} tabIndex={-1} role="alert" className="mt-4 border border-danger/40 bg-danger-wash px-4 py-3 text-small text-danger">
              <ul className="list-inside list-disc">
                {errorList.map((e) => (
                  <li key={e}>{e}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-5 grid gap-4">
            <div>
              <label htmlFor={`${id}-name`} className="mb-1.5 block text-small font-medium">
                Name
              </label>
              <input id={`${id}-name`} value={c.name} onChange={update("name")} autoComplete="name" aria-invalid={!!errors.name} className={cn(field, "h-12", errors.name ? "border-danger" : "border-line-strong")} />
            </div>
            <div className="grid gap-4 xs:grid-cols-2">
              <div>
                <label htmlFor={`${id}-phone`} className="mb-1.5 block text-small font-medium">
                  Phone
                </label>
                <input id={`${id}-phone`} type="tel" value={c.phone} onChange={update("phone")} autoComplete="tel" aria-invalid={!!errors.contact} className={cn(field, "h-12", errors.contact ? "border-danger" : "border-line-strong")} />
              </div>
              <div>
                <label htmlFor={`${id}-email`} className="mb-1.5 block text-small font-medium">
                  Email
                </label>
                <input id={`${id}-email`} type="email" value={c.email} onChange={update("email")} autoComplete="email" aria-invalid={!!errors.contact} className={cn(field, "h-12", errors.contact ? "border-danger" : "border-line-strong")} />
              </div>
            </div>
            <p className="-mt-2 text-small text-muted">A phone number or an email is enough.</p>
            <div>
              <label htmlFor={`${id}-loc`} className="mb-1.5 block text-small font-medium">
                Delivery to <span className="font-normal text-muted">(town or county, optional)</span>
              </label>
              <input id={`${id}-loc`} value={c.location} onChange={update("location")} autoComplete="address-level2" className={cn(field, "h-12 border-line-strong")} />
            </div>
            <div>
              <label htmlFor={`${id}-notes`} className="mb-1.5 block text-small font-medium">
                Anything else? <span className="font-normal text-muted">(optional)</span>
              </label>
              <textarea id={`${id}-notes`} value={c.notes} onChange={update("notes")} rows={3} className={cn(field, "border-line-strong py-3")} />
            </div>
          </div>
          <div className="mt-6 grid gap-3">
            <button type="submit" className={buttonClasses("whatsapp", "lg", "w-full")}>
              <WhatsAppIcon className="size-5" />
              Send quote request on WhatsApp
            </button>
            <button type="button" onClick={() => send("email")} className="h-11 text-small font-semibold underline underline-offset-4">
              Send by email instead
            </button>
          </div>
          <div aria-live="polite" className="mt-3 text-small text-muted">
            {sent ? (
              <div>
                <p>
                  {sent === "whatsapp" ? "WhatsApp has opened" : "Your email app has opened"} with your list. It isn&apos;t sent until you press send there.
                </p>
                <button type="button" onClick={() => clearMode("quote")} className="mt-2 font-semibold text-ink underline underline-offset-4">
                  Sent it? Clear the quote list
                </button>
              </div>
            ) : (
              <p>Nothing is stored on this website. You send the request yourself.</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
