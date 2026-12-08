import type { Metadata } from "next";
import { Basket } from "@/components/basket/Basket";

export const metadata: Metadata = {
  title: "Your Basket",
  robots: { index: false, follow: true },
  alternates: { canonical: "/basket" },
};

export default function BasketPage() {
  return (
    <section className="pt-[calc(var(--header-h)+clamp(2.5rem,1.5rem+4vw,5rem))] pb-section">
      <div className="container-wcs">
        <p className="font-label text-muted">Basket</p>
        <h1 className="font-display mt-4 text-display-l">Your basket</h1>
        <div className="mt-12 lg:mt-16">
          <Basket />
        </div>
      </div>
    </section>
  );
}
