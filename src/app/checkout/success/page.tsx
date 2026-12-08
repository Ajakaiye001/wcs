import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/buttons";
import { ClearPaid } from "./ClearPaid";

export const metadata: Metadata = {
  title: "Order Confirmation",
  robots: { index: false, follow: false },
};

type Session = { payment_status?: string; customer_details?: { email?: string | null } | null; amount_total?: number | null };

/** Asks Stripe whether this checkout session was actually paid, rather than trusting the URL. */
async function getSession(id: string): Promise<Session | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !/^cs_(test|live)_[A-Za-z0-9]+$/.test(id)) return null;
  try {
    const res = await fetch(`https://api.stripe.com/v1/checkout/sessions/${id}`, {
      headers: { Authorization: `Bearer ${key}` },
      cache: "no-store",
    });
    return res.ok ? ((await res.json()) as Session) : null;
  } catch {
    return null;
  }
}

async function Result({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  const session = session_id ? await getSession(session_id) : null;
  const paid = session?.payment_status === "paid";

  return paid ? (
    <>
      <ClearPaid />
      <h1 className="font-display text-display-l">Thank you. Your order is paid.</h1>
      <p className="mt-6 max-w-[56ch] text-body-l text-muted">
        {session?.customer_details?.email
          ? `Stripe will email a receipt to ${session.customer_details.email}.`
          : "Stripe will email you a receipt."}{" "}
        We will be in touch to arrange delivery or collection.
      </p>
    </>
  ) : (
    <>
      <h1 className="font-display text-display-l">We couldn&apos;t confirm this payment.</h1>
      <p className="mt-6 max-w-[56ch] text-body-l text-muted">
        If you paid, your receipt from Stripe is your proof of payment. Call us on {site.contact.phoneDisplay} and we will check it for you.
      </p>
    </>
  );
}

export default function CheckoutSuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  return (
    <section className="pt-[calc(var(--header-h)+clamp(2.5rem,1.5rem+4vw,5rem))] pb-section">
      <div className="container-wcs">
        <p className="font-label text-muted">Checkout</p>
        <div className="mt-4">
          <Suspense fallback={<p className="text-body-l text-muted">Checking your payment…</p>}>
            <Result searchParams={searchParams as Promise<{ session_id?: string }>} />
          </Suspense>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/" variant="ink" size="md" arrow>
            Back to the shop
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
