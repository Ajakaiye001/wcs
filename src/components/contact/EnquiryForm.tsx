"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ChevronDown, Mail } from "lucide-react";
import { site } from "@/config/site";
import { categories } from "@/data/categories";
import { formEnquiryMessage, mailtoHref, whatsappHref, type EnquiryFields } from "@/lib/contact";
import { buttonClasses } from "@/components/ui/buttons";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

type FieldName = keyof EnquiryFields;
type Errors = Partial<Record<FieldName | "contact" | "details", string>>;

const empty: EnquiryFields = { name: "", phone: "", email: "", product: "", requirements: "", message: "" };

function validate(f: EnquiryFields): Errors {
  const e: Errors = {};
  if (!f.name.trim()) e.name = "Enter your name so we know who we are talking to.";
  const phone = f.phone.trim();
  const email = f.email.trim();
  if (!phone && !email) e.contact = "Enter a phone number or an email address so we can reply.";
  if (phone && phone.replace(/\D/g, "").length < 7) e.phone = "That phone number looks too short. Check it and try again.";
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter an email address like name@example.ie.";
  if (!f.requirements.trim() && !f.message.trim())
    e.details = "Tell us a little about the job, even a rough size or what you are building.";
  return e;
}

/**
 * The site has no email service, so the enquiry is composed here and handed to WhatsApp
 * (or the customer's email app). Nothing is sent until the customer presses send there,
 * and the status message says exactly that.
 */
export function EnquiryForm() {
  const [fields, setFields] = useState<EnquiryFields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [handoff, setHandoff] = useState<null | { channel: "whatsapp" | "email"; href: string; blocked: boolean }>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const fid = (n: string) => `${id}-${n}`;

  const set = (name: FieldName) => (e: { target: { value: string } }) => {
    const next = { ...fields, [name]: e.target.value };
    setFields(next);
    // Once someone has tried to send, re-check as they fix things.
    if (submitted) setErrors(validate(next));
    if (handoff) setHandoff(null);
  };

  const message = formEnquiryMessage(fields);

  function check(): boolean {
    const e = validate(fields);
    setErrors(e);
    setSubmitted(true);
    if (Object.keys(e).length) {
      setHandoff(null);
      // Move to the summary so screen reader and keyboard users hear what to fix.
      requestAnimationFrame(() => summaryRef.current?.focus());
      return false;
    }
    return true;
  }

  function sendWhatsApp(e: FormEvent) {
    e.preventDefault();
    if (!check()) return;
    const href = whatsappHref(message);
    const win = window.open(href, "_blank");
    if (win) win.opener = null;
    setHandoff({ channel: "whatsapp", href, blocked: !win });
  }

  function sendEmail() {
    if (!check()) return;
    const href = mailtoHref(`Website enquiry from ${fields.name.trim()}`, message);
    window.location.href = href;
    setHandoff({ channel: "email", href, blocked: false });
  }

  const errorList = Object.entries(errors) as [keyof Errors, string][];
  const target: Record<keyof Errors, string> = {
    name: fid("name"),
    phone: fid("phone"),
    email: fid("email"),
    contact: fid("phone"),
    product: fid("product"),
    requirements: fid("requirements"),
    message: fid("message"),
    details: fid("requirements"),
  };

  const contactError = errors.contact;
  const detailsError = errors.details;

  return (
    <form ref={formRef} onSubmit={sendWhatsApp} noValidate aria-labelledby={fid("title")} className="bg-paper-2 p-5 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
        <h2 id={fid("title")} className="font-wide text-h3 font-semibold tracking-[-0.01em]">
          Send an enquiry
        </h2>
        <p className="text-small text-muted">Opens in WhatsApp, ready to send</p>
      </div>

      {submitted && errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 border border-danger bg-danger-wash p-5 text-small text-ink outline-none focus-visible:outline-2 focus-visible:outline-offset-2"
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

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id={fid("name")} label="Name" required error={errors.name} className="sm:col-span-2">
          {(p) => <input {...p} value={fields.name} onChange={set("name")} autoComplete="name" />}
        </Field>

        <fieldset className="contents">
          <legend className="sr-only">How we can reply</legend>
          <p id={fid("reply-hint")} className="-mb-2 text-small text-muted sm:col-span-2">
            How should we reply? Give a phone number, an email, or both.
          </p>
          <Field
            id={fid("phone")}
            label="Phone"
            describe={fid("reply-hint")}
            error={errors.phone}
            groupError={contactError ? fid("contact-error") : undefined}
          >
            {(p) => <input {...p} type="tel" inputMode="tel" value={fields.phone} onChange={set("phone")} autoComplete="tel" />}
          </Field>
          <Field
            id={fid("email")}
            label="Email"
            describe={fid("reply-hint")}
            error={errors.email}
            groupError={contactError ? fid("contact-error") : undefined}
          >
            {(p) => (
              <input {...p} type="email" inputMode="email" value={fields.email} onChange={set("email")} autoComplete="email" />
            )}
          </Field>
          {contactError && (
            <p id={fid("contact-error")} className="-mt-2 text-small font-medium text-danger sm:col-span-2">
              {contactError}
            </p>
          )}
        </fieldset>

        <Field id={fid("product")} label="Product or service" hint="Optional" className="sm:col-span-2">
          {(p) => (
            <div className="relative">
              <select {...p} value={fields.product} onChange={set("product")} className={cn(p.className, "appearance-none pr-11")}>
                <option value="">Not sure yet / general enquiry</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.name}>
                    {c.name}
                  </option>
                ))}
                <option value="Something else">Something else</option>
              </select>
              <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted" />
            </div>
          )}
        </Field>

        <Field
          id={fid("requirements")}
          label="Project requirements"
          hint="Sizes, lengths, quantities, colour"
          className="sm:col-span-2"
          groupError={detailsError ? fid("details-error") : undefined}
        >
          {(p) => (
            <textarea
              {...p}
              rows={4}
              value={fields.requirements}
              onChange={set("requirements")}
              placeholder="e.g. Hay shed roof, about 18m x 9m. Box profile, dark grey. Delivery to Moate."
              className={cn(p.className, "h-auto min-h-28 py-3 leading-relaxed")}
            />
          )}
        </Field>

        <Field
          id={fid("message")}
          label="Message"
          hint="Anything else"
          className="sm:col-span-2"
          groupError={detailsError ? fid("details-error") : undefined}
        >
          {(p) => (
            <textarea
              {...p}
              rows={3}
              value={fields.message}
              onChange={set("message")}
              className={cn(p.className, "h-auto min-h-24 py-3 leading-relaxed")}
            />
          )}
        </Field>
        {detailsError && (
          <p id={fid("details-error")} className="-mt-2 text-small font-medium text-danger sm:col-span-2">
            {detailsError}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" className={buttonClasses("whatsapp", "lg", "w-full sm:w-auto")}>
          <WhatsAppIcon className="size-5" />
          Send on WhatsApp
        </button>
        <button
          type="button"
          onClick={sendEmail}
          className="inline-flex h-12 items-center justify-center gap-2.5 px-2 text-[0.9375rem] font-semibold underline decoration-ink/30 underline-offset-4 hover:decoration-ink"
        >
          <Mail aria-hidden="true" className="size-4" />
          Send by email instead
        </button>
      </div>

      <div aria-live="polite" className="mt-5 min-h-6 text-small">
        {handoff?.channel === "whatsapp" && !handoff.blocked && (
          <p className="border-t border-line pt-4 text-ink">
            <strong className="font-semibold">WhatsApp has opened with your enquiry.</strong> It is not sent until you press
            send in WhatsApp. Nothing opened?{" "}
            <a href={handoff.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
              Open WhatsApp
            </a>
            .
          </p>
        )}
        {handoff?.channel === "whatsapp" && handoff.blocked && (
          <p className="border-t border-line pt-4 text-ink">
            <strong className="font-semibold">Your browser blocked the new tab.</strong>{" "}
            <a href={handoff.href} target="_blank" rel="noopener noreferrer" className="font-semibold underline underline-offset-2">
              Open WhatsApp with your enquiry
            </a>
            , then press send.
          </p>
        )}
        {handoff?.channel === "email" && (
          <p className="border-t border-line pt-4 text-ink">
            <strong className="font-semibold">Your email app should open with the enquiry filled in.</strong> It is not sent
            until you press send. If nothing opened, email{" "}
            <a href={handoff.href} className="font-semibold underline underline-offset-2">
              {site.contact.email}
            </a>
            .
          </p>
        )}
        {!handoff && (
          <p className="text-muted">
            We never see your details until you send the message yourself. Nothing is stored on this website.
          </p>
        )}
      </div>
    </form>
  );
}

type ControlProps = {
  id: string;
  name: string;
  className: string;
  "aria-invalid"?: true;
  "aria-describedby"?: string;
  required?: boolean;
};

/** Labelled form control with hint and error text. Shared with the quote form. */
export function Field({
  id,
  label,
  hint,
  required,
  error,
  groupError,
  describe,
  className,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  required?: boolean;
  error?: string;
  /** id of a message shared by several fields (e.g. "phone or email"). */
  groupError?: string;
  /** id of shared help text (not an error). */
  describe?: string;
  className?: string;
  children: (props: ControlProps) => ReactNode;
}) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [describe, hint && hintId, error && errorId, groupError].filter(Boolean).join(" ") || undefined;
  const invalid = Boolean(error || groupError);
  return (
    <div className={className}>
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-small font-medium">
          {label}
          {required && <span className="text-muted"> (required)</span>}
        </label>
        {hint && (
          <span id={hintId} className="text-[0.8125rem] text-muted">
            {hint}
          </span>
        )}
      </div>
      {children({
        id,
        name: id.split("-").pop() ?? id,
        required,
        "aria-invalid": invalid ? true : undefined,
        "aria-describedby": describedBy,
        className: cn(
          "h-12 w-full rounded-xs border bg-paper px-3.5 text-base text-ink placeholder:text-muted/70 focus-visible:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest",
          invalid ? "border-danger" : "border-line-strong",
        ),
      })}
      {error && (
        <p id={errorId} className="mt-1.5 text-small font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
