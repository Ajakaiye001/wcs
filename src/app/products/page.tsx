import type { Metadata } from "next";
import { CataloguePage } from "@/components/products/CataloguePage";
import { ogBase } from "@/lib/seo";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Roof Cladding, Sheeting, Trims & Fixings",
  description:
    `Browse roof cladding, corrugated and box profile sheeting, polycarbonate, trims and flashings, fixings, Z purlins and timber from ${site.name} in Athlone. Call or WhatsApp to order.`,
  alternates: { canonical: "/products" },
  openGraph: { ...ogBase, url: "/products", title: `Products | ${site.name}` },
};

export default function ProductsPage() {
  return <CataloguePage active="all" />;
}
