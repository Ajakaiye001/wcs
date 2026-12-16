"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { clearMode, removeLine, setQuantity, useBasket } from "@/lib/basket";
import { quoteRequestMessage, whatsappHref, type QuoteContact } from "@/lib/contact";
import { Field } from "@/components/contact/EnquiryForm";
import { buttonClasses } from "@/components/ui/buttons";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

type Item = { id: number; product: string; size: string; quantity: string; colour: string };
type Errors = Partial<Record<"items" | "name" | "phone" | "email", string>>;

const blankItem = (id: number): Item => ({ id, product: "", size: "", quantity: "", colour: "" });
const isFilled = (i: Item) => Boolean(i.product || i.size.trim() || i.quantity.trim() || i.colour.trim());

/**
 * Quote request form. The site has no server or email service, so the answers are written out
 * as a WhatsApp message and the customer presses send there. Items added to the quote from
 * product pages are already listed.
 */
export function QuoteForm({ groups }: { groups: { shop: string; products: string[] }[] }) {
  const saved = useBasket().filter((l) => l.mode === "quote");
  const nextId = useRef(1);
  const [items, setItems] = useState<Item[]>([blankItem(0)]);
  const [contact, setContact] = useState<QuoteContact>({ name: "", phone: "", email: "", location: "", notes: "" });
  const [submitted, setSubmitted] = useState(false);
  const [handoff, setHandoff] = useState<null | { href: string; blocked: boolean }>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const formId = useId();
  const fid = (n: string) => `${formId}-${n}`;

  const filled = items.filter(isFilled);

  const validate = (): Errors => {
    const e: Errors = {};
    if (!saved.length && !filled.length && !contact.notes.trim()) e.items = "Add at least one item, or describe the job in the notes.";
    else if (filled.some((i) => !i.product)) e.items = "Choose a product for each item. Pick “Something else” if it isn't listed.";
    if (!contact.name.trim()) e.name = "Enter your name.";
    const phone = contact.phone.trim();
    if (!phone) e.phone = "Enter a phone number so we can reply.";
    else if (phone.replace(/\D/g, "").length < 7) e.phone = "That phone number looks too short. Check it and try again.";
    const email = contact.email.trim();
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter an email address like name@example.ie.";
    return e;
  };

  // Errors appear after the first try, then clear as they are fixed.
  const errors = submitted ? validate() : {};
  const errorList = Object.entries(errors) as [keyof Errors, string][];

  const setItem = (id: number, key: keyof Omit<Item, "id">) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setItems((all) => all.map((i) => (i.id === id ? { ...i, [key]: value } : i)));
    setHandoff(null);
  };
  const setField = (key: keyof QuoteContact) => (e: { target: { value: string } }) => {
    const { value } = e.target;
    setContact((c) => ({ ...c, [key]: value }));
    setHandoff(null);
  };

  function addItem() {
    const id = nextId.current++;
    setItems((all) => [...all, blankItem(id)]);
    requestAnimationFrame(() => document.getElementById(fid(`product${id}`))?.focus());
  }

  function send(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(validate()).length) {
      setHandoff(null);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    const href = whatsappHref(
      quoteRequestMessage(
        [
          ...saved,
          ...filled.map((i) => ({
            name: i.product,
            quantity: i.quantity,
            details: [i.size.trim() && `Size / length: ${i.size.trim()}`, i.colour.trim() && `Colour / finish: ${i.colour.trim()}`]
              .filter(Boolean)
              .join(". "),
          })),
        ],
        contact,
      ),
    );
    const win = window.open(href, "_blank");
    if (win) win.opener = null;
    setHandoff({ href, blocked: !win });
  }

  const target: Record<keyof Errors, string> = {
    items: fid(`product${items[0]?.id ?? 0}`),
    name: fid("name"),
    phone: fid("phone"),
    email: fid("email"),
  };

  return (
    <form onSubmit={send} noValidate aria-label="Quote request" className="bg-paper-2 p-5 sm:p-8 lg:p-10">
      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mb-8 border border-danger bg-danger-wash p-5 text-small outline-none focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <p className="font-semibold">Check {errorList.length === 1 ? "this" : "these"} before sending:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorList.map(([k, msg]) => (
              <li key={k}>
                <a href={`#${target[k]}`} className="underline underline-offset-2">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <h2 className="font-wide text-h3 font-semibold tracking-[-0.01em]">What do you need?</h2>

      {saved.length > 0 && (
        <div className="mt-5">
          <p className="text-small text-muted">Already on your quote:</p>
          <ul className="mt-2 border-t border-line-strong">
            {saved.map((l) => (
              <li key={l.key} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-line-strong py-3">
                <div className="min-w-0 flex-1 basis-48">
                  <p className="font-semibold">{l.name}</p>
                  {l.details && <p className="text-small text-muted">{l.details}</p>}
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex items-center gap-2 text-small text-muted">
                    Qty
                    <input
                      type="number"
                      min={1}
                      max={999}
                      value={l.quantity}
                      onChange={(e) => {
                        setQuantity(l.key, Math.max(1, parseInt(e.target.value, 10) || 1));
                        setHandoff(null);
                      }}
                      aria-label={`Quantity of ${l.name}`}
                      className="tabular h-11 w-20 rounded-xs border border-line-strong bg-paper px-3 text-base text-ink"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      removeLine(l.key);
                      setHandoff(null);
                    }}
                    aria-label={`Remove ${l.name}`}
                    className="grid size-11 place-items-center text-muted hover:text-danger"
                  >
                    <Trash2 aria-hidden="true" className="size-4" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {items.map((item, n) => (
        <fieldset key={item.id} className={cn("mt-6", !(n === 0 && saved.length > 0) && "border-t border-line-strong pt-5")}>
          <legend className="sr-only">Item {n + 1}</legend>
          <div className="mb-3 flex min-h-11 items-center justify-between">
            <p aria-hidden="true" className="font-wide font-semibold">
              {saved.length > 0 ? "Another item" : `Item ${n + 1}`}
              {saved.length > 0 && <span className="ml-2 text-small font-normal text-muted">Optional</span>}
            </p>
            {items.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  setItems((all) => all.filter((i) => i.id !== item.id));
                  setHandoff(null);
                }}
                aria-label={`Remove item ${n + 1}`}
                className="inline-flex h-11 items-center gap-1.5 text-small text-muted hover:text-danger"
              >
                <Trash2 aria-hidden="true" className="size-4" />
                Remove
              </button>
            )}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id={fid(`product${item.id}`)}
              label="Product"
              className="sm:col-span-2"
              error={errors.items && !item.product && (isFilled(item) || !filled.length) ? errors.items : undefined}
            >
              {(p) => (
                <div className="relative">
                  <select {...p} value={item.product} onChange={setItem(item.id, "product")} className={cn(p.className, "appearance-none pr-11")}>
                    <option value="">Choose a product</option>
                    {groups.map((g) => (
                      <optgroup key={g.shop} label={g.shop}>
                        {g.products.map((name) => (
                          <option key={name} value={name}>
                            {name}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <option value="Something else">Something else</option>
                  </select>
                  <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
                </div>
              )}
            </Field>
            <Field id={fid(`size${item.id}`)} label="Size or length" hint="Optional" className="sm:col-span-2">
              {(p) => <input {...p} value={item.size} onChange={setItem(item.id, "size")} placeholder="e.g. 10 at 4.2m, 6 at 3m" autoComplete="off" />}
            </Field>
            <Field id={fid(`quantity${item.id}`)} label="Quantity" hint="Optional">
              {(p) => <input {...p} value={item.quantity} onChange={setItem(item.id, "quantity")} inputMode="numeric" autoComplete="off" />}
            </Field>
            <Field id={fid(`colour${item.id}`)} label="Colour or finish" hint="Optional">
              {(p) => <input {...p} value={item.colour} onChange={setItem(item.id, "colour")} autoComplete="off" />}
            </Field>
          </div>
        </fieldset>
      ))}

      <button type="button" onClick={addItem} className={buttonClasses("outline", "md", "mt-6 w-full sm:w-auto")}>
        <Plus aria-hidden="true" className="size-4" strokeWidth={2.25} />
        Add another item
      </button>

      <h2 className="font-wide mt-12 text-h3 font-semibold tracking-[-0.01em]">Your details</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field id={fid("name")} label="Name" required error={errors.name}>
          {(p) => <input {...p} value={contact.name} onChange={setField("name")} autoComplete="name" />}
        </Field>
        <Field id={fid("phone")} label="Phone" required error={errors.phone}>
          {(p) => <input {...p} type="tel" value={contact.phone} onChange={setField("phone")} autoComplete="tel" />}
        </Field>
        <Field id={fid("email")} label="Email" hint="Optional" error={errors.email}>
          {(p) => <input {...p} type="email" value={contact.email} onChange={setField("email")} autoComplete="email" />}
        </Field>
        <Field id={fid("location")} label="Delivery to" hint="Town or county, optional">
          {(p) => <input {...p} value={contact.location} onChange={setField("location")} autoComplete="address-level2" />}
        </Field>
        <Field id={fid("notes")} label="About the job" hint="Optional" className="sm:col-span-2">
          {(p) => (
            <textarea
              {...p}
              rows={4}
              value={contact.notes}
              onChange={setField("notes")}
              placeholder="What you are building, rough dimensions, when you need it"
              className={cn(p.className, "h-auto min-h-28 py-3 leading-relaxed")}
            />
          )}
        </Field>
      </div>

      <button type="submit" className={buttonClasses("whatsapp", "lg", "mt-8 w-full sm:w-auto")}>
        <WhatsAppIcon className="size-5" />
        Send quote on WhatsApp
      </button>

      <div aria-live="polite" className="mt-5 text-small">
        {handoff ? (
          <div className="border-t border-line-strong pt-4">
            <p>
              <strong className="font-semibold">
                {handoff.blocked ? "Your browser blocked the new tab." : "WhatsApp has opened with your quote request."}
              </strong>{" "}
              {!handoff.blocked && "It is not sent until you press send in WhatsApp. Nothing opened? "}
              <a href={handoff.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
                Open WhatsApp
              </a>
              {handoff.blocked && ", then press send."}
            </p>
            {saved.length > 0 && (
              <button type="button" onClick={() => clearMode("quote")} className="mt-1 min-h-11 font-semibold underline underline-offset-4">
                Sent it? Clear the saved items
              </button>
            )}
          </div>
        ) : (
          <p className="text-muted">WhatsApp opens with your answers written out. Press send there to send it to us.</p>
        )}
      </div>
    </form>
  );
}
