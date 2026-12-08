import type { Shop, ShopSlug } from "./types";

/**
 * The four shops, in display order. Each is a page at /shop/<slug> listing its categories' products.
 * Intros describe only what the business has said it sells; add detail as product lists arrive.
 */
export const shops: Shop[] = [
  {
    slug: "cladding-roofing",
    name: "Cladding, Roof Sheeting & Flashings",
    shortName: "Cladding & Roofing",
    summary: "Box profile, corrugated, tile effect and clear sheets, with trims and flashings.",
    intro:
      "Box profile and corrugated sheets in set lengths from 8ft to 20ft, tile effect sheets, clear polycarbonate, ridge capping and barge flashing, all with prices you can buy online. Need sheets cut to an exact length? Add them to a quote.",
    seoTitle: "Roof Sheeting & Cladding: Buy Online",
    seoDescription:
      "Box profile and corrugated roof sheets from €24, clear polycarbonate, tile effect sheets, ridge capping and barge flashing. Buy online from Leinster Cladding & Agri Store, Athlone.",
    image: "corrugatedGreen",
    profile: "box",
    order: 1,
  },
  {
    slug: "timber-purlins",
    name: "Timber, Purlins & Steel",
    shortName: "Timber & Purlins",
    summary: "Galvanised purlins, timber purlins and RSJ steel beams for the frame underneath.",
    intro:
      "Heavy duty galvanised purlins, 6 × 3 timber purlins and RSJ steel beams for sheds, farm buildings and general building work. Buy standard lengths online, or send us your sizes for a price.",
    seoTitle: "Galvanised Purlins, Timber & RSJ Beams",
    seoDescription:
      "Heavy duty galvanised purlins from €40, 6x3 timber purlins and 20ft RSJ steel beams. Buy online from Leinster Cladding & Agri Store, Athlone, Co. Westmeath.",
    image: "purlinsGalvanised2",
    profile: "zpurlin",
    order: 2,
  },
  {
    slug: "led-lighting",
    name: "LED Industrial Lighting",
    shortName: "LED Lighting",
    summary: "LED high bay lights and solar street lights for sheds, yards and workshops.",
    intro:
      "LED UFO high bay lights for sheds, garages, workshops, arenas and gyms, and solar-powered LED street lights with the pole included. Buy online, or ask us to price lighting for a whole building.",
    seoTitle: "LED High Bay & Solar Street Lights",
    seoDescription:
      "LED UFO high bay lights from €70 and solar LED street lights from €90, pole included. For farm sheds, workshops and yards. Buy online from Leinster Cladding & Agri Store.",
    image: "ufoHighbayHanging",
    profile: "led",
    order: 3,
  },
  {
    slug: "agri-store",
    name: "Agri Store",
    shortName: "Agri Store",
    summary: "Oxide and floor paint, security fencing and ratchet straps.",
    intro:
      "Industrial oxide paint, non-slip floor paint, V mesh security fencing and ratchet straps for the farm and yard. Order online and pay by card, or ask for a quote on bigger orders.",
    seoTitle: "Agri Store: Paint, Fencing & Yard Supplies",
    seoDescription:
      "Oxide gloss and non-slip floor paint in 20 litre buckets, V mesh security fencing and ratchet straps. Buy online from Leinster Cladding & Agri Store, Athlone.",
    image: "vMeshFencePosts",
    profile: "agri",
    order: 4,
  },
];

export const shopBySlug = Object.fromEntries(shops.map((s) => [s.slug, s])) as Record<ShopSlug, Shop>;

export function getShop(slug: string): Shop | undefined {
  return shopBySlug[slug as ShopSlug];
}

export function shopHref(slug: ShopSlug) {
  return `/shop/${slug}`;
}
