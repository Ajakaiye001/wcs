import type { Metadata } from "next";
import { CataloguePage } from "@/components/products/CataloguePage";
import { ogBase } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Products: Roof Cladding, Sheeting, Trims & Fixings",
  description:
    "Browse roof cladding, corrugated and box profile sheeting, polycarbonate, trims and flashings, fixings, Z purlins and timber from WCS in Athlone. Call or WhatsApp to order.",
  alternates: { canonical: "/products" },
  openGraph: { ...ogBase, url: "/products", title: "Products | WCS Westmeath Cladding Supplies" },
};

export default function ProductsPage() {
  return <CataloguePage active="all" />;
}
