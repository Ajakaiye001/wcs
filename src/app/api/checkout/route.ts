import { site } from "@/config/site";
import { getBuyableProduct, unitPrice } from "@/lib/catalogue";

/**
 * Creates a Stripe Checkout Session for the "buy" lines in the basket and returns its URL.
 *
 * - Needs STRIPE_SECRET_KEY (a test key, sk_test_..., until the business goes live).
 * - Every price is looked up here from the catalogue: prices sent by the browser are ignored.
 * - Live keys are refused outside a production build, so a developer can never take a real payment by accident.
 * - Talks to Stripe's REST API directly, so there is no extra dependency.
 */

type IncomingLine = { productId?: unknown; choice?: unknown; quantity?: unknown };

const MAX_LINES = 50;

function fail(status: number, error: string, message: string) {
  return Response.json({ error, message }, { status });
}

export async function POST(request: Request) {
  let body: { lines?: IncomingLine[] };
  try {
    body = await request.json();
  } catch {
    return fail(400, "bad_request", "The basket could not be read.");
  }
  const incoming = Array.isArray(body.lines) ? body.lines : [];
  if (incoming.length === 0 || incoming.length > MAX_LINES) {
    return fail(400, "empty", "There is nothing to pay for in the basket.");
  }

  const params = new URLSearchParams();
  let i = 0;
  for (const line of incoming) {
    const product = typeof line.productId === "string" ? getBuyableProduct(line.productId) : undefined;
    const choice = typeof line.choice === "string" && line.choice ? line.choice : undefined;
    const quantity = typeof line.quantity === "number" ? Math.round(line.quantity) : NaN;
    const price = product ? unitPrice(product.sale, choice) : null;
    if (!product || price === null || !(quantity >= 1 && quantity <= 999) || product.inStock === false) {
      return fail(409, "stale_basket", "Something in your basket has changed. Please check it and try again.");
    }
    const p = `line_items[${i}]`;
    params.set(`${p}[quantity]`, String(quantity));
    params.set(`${p}[price_data][currency]`, "eur");
    params.set(`${p}[price_data][unit_amount]`, String(Math.round(price * 100)));
    params.set(`${p}[price_data][product_data][name]`, product.name);
    params.set(
      `${p}[price_data][product_data][description]`,
      [choice, product.sale.unit].filter(Boolean).join(", "),
    );
    params.set(`${p}[price_data][product_data][metadata][product_id]`, product.id);
    i++;
  }

  const origin = new URL(request.url).origin;
  params.set("mode", "payment");
  params.set("success_url", `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`);
  params.set("cancel_url", `${origin}/basket`);
  params.set("locale", "en");
  params.set("billing_address_collection", "required");
  params.set("phone_number_collection[enabled]", "true");
  site.shop.deliveryCountries.forEach((c, n) => params.set(`shipping_address_collection[allowed_countries][${n}]`, c));
  if (site.shop.deliveryFlatRate !== null) {
    const s = "shipping_options[0][shipping_rate_data]";
    params.set(`${s}[type]`, "fixed_amount");
    params.set(`${s}[display_name]`, "Delivery");
    params.set(`${s}[fixed_amount][amount]`, String(Math.round(site.shop.deliveryFlatRate * 100)));
    params.set(`${s}[fixed_amount][currency]`, "eur");
  } else {
    params.set(
      "custom_text[shipping_address][message]",
      "We will contact you to arrange delivery or collection.",
    );
  }
  params.set("custom_text[submit][message]", `Prices include VAT. ${site.name}, ${site.location.locality}.`);
  params.set("metadata[source]", "website");

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return fail(503, "not_configured", "Online payment is not switched on yet.");
  }
  if (key.startsWith("sk_live_") && process.env.NODE_ENV !== "production") {
    return fail(503, "live_key_in_development", "A live Stripe key cannot be used outside production.");
  }

  let res: Response;
  try {
    res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
      cache: "no-store",
    });
  } catch {
    return fail(502, "stripe_unreachable", "We could not reach the payment provider. Please try again.");
  }
  const data = (await res.json().catch(() => null)) as { url?: string; error?: { message?: string } } | null;
  if (!res.ok || !data?.url) {
    console.error("Stripe checkout error", res.status, data?.error?.message);
    return fail(502, "stripe_error", "The payment page could not be opened. Please try again, or order by phone.");
  }
  return Response.json({ url: data.url });
}
