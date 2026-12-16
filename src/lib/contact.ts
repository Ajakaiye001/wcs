import { site } from "@/config/site";
import { formatPrice } from "./format";

/** tel: link built from the central phone number. */
export const telHref = `tel:${site.contact.phoneE164}`;

/** mailto: link with optional subject and body, properly encoded. */
export function mailtoHref(subject?: string, body?: string) {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${site.contact.email}${query ? `?${query}` : ""}`;
}

/**
 * Build a WhatsApp click-to-chat link: https://wa.me/<number>?text=<encoded message>
 * wa.me opens the WhatsApp app on phones and WhatsApp Web / Desktop on computers.
 */
export function whatsappHref(message?: string) {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

type ProductMessageInput = {
  productName: string;
  size?: string;
  quantity?: string | number;
  colour?: string;
  delivery?: string;
  notes?: string;
};

/** The standard product enquiry, with any order details the customer added. */
export function productEnquiryMessage({
  productName,
  size,
  quantity,
  colour,
  delivery,
  notes,
}: ProductMessageInput) {
  const lines = [
    `Hello ${site.shortName}, I'm interested in ${productName}. Could you provide more information and pricing?`,
  ];
  const details: string[] = [];
  if (size?.trim()) details.push(`Size / length: ${size.trim()}`);
  if (quantity !== undefined && String(quantity).trim()) details.push(`Quantity: ${String(quantity).trim()}`);
  if (colour?.trim()) details.push(`Colour / finish: ${colour.trim()}`);
  if (delivery?.trim()) details.push(`Delivery to: ${delivery.trim()}`);
  if (notes?.trim()) details.push(`Notes: ${notes.trim()}`);
  if (details.length) lines.push("", ...details);
  return lines.join("\n");
}

export const generalEnquiryMessage =
  `Hello ${site.shortName}, I have a project in mind and would like some advice on materials and pricing.`;

export type EnquiryFields = {
  name: string;
  phone: string;
  email: string;
  product: string;
  requirements: string;
  message: string;
};

/** The contact form's enquiry, laid out so it reads well in WhatsApp or an email. */
export function formEnquiryMessage(f: EnquiryFields) {
  const lines = [`Hello ${site.shortName}, I'd like to make an enquiry.`, ""];
  lines.push(`Name: ${f.name.trim()}`);
  if (f.phone.trim()) lines.push(`Phone: ${f.phone.trim()}`);
  if (f.email.trim()) lines.push(`Email: ${f.email.trim()}`);
  if (f.product.trim()) lines.push(`Product / service: ${f.product.trim()}`);
  if (f.requirements.trim()) lines.push("", "Project requirements:", f.requirements.trim());
  if (f.message.trim()) lines.push("", "Message:", f.message.trim());
  lines.push("", `(Sent from the enquiry form on the ${site.shortName} website)`);
  return lines.join("\n");
}

type MessageLine = { name: string; quantity: number | string; choice?: string; details?: string; unitPrice?: number };

function describe(l: MessageLine) {
  const quantity = String(l.quantity).trim();
  return `- ${quantity ? `${quantity} × ` : ""}${l.name}${l.choice ? ` (${l.choice})` : ""}${l.details ? `. ${l.details}` : ""}`;
}

export type QuoteContact = { name: string; phone: string; email: string; location: string; notes: string };

/** The quote form's request, laid out so it reads well in WhatsApp or an email. */
export function quoteRequestMessage(lines: MessageLine[], c: QuoteContact) {
  const out = [`Hello ${site.shortName}, I'd like a quote please.`, ""];
  if (lines.length) out.push("Items:", ...lines.map(describe), "");
  out.push(`Name: ${c.name.trim()}`);
  if (c.phone.trim()) out.push(`Phone: ${c.phone.trim()}`);
  if (c.email.trim()) out.push(`Email: ${c.email.trim()}`);
  if (c.location.trim()) out.push(`Delivery to: ${c.location.trim()}`);
  if (c.notes.trim()) out.push("", "Notes:", c.notes.trim());
  out.push("", `(Quote request from the ${site.shortName} website)`);
  return out.join("\n");
}

/** The basket's priced items, so the business has the list in front of them when the customer calls to pay. */
export function basketOrderMessage(lines: MessageLine[]) {
  const total = lines.reduce((n, l) => n + (l.unitPrice ?? 0) * Number(l.quantity), 0);
  return [
    `Hello ${site.shortName}, I'd like to order:`,
    "",
    ...lines.map((l) => `${describe(l)}${l.unitPrice !== undefined ? `: ${formatPrice(l.unitPrice * Number(l.quantity))}` : ""}`),
    "",
    `Total: ${formatPrice(total)} incl. VAT, before delivery`,
    "",
    "I'll call you to pay.",
  ].join("\n");
}
