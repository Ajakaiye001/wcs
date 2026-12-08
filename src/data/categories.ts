import type { Category, CategorySlug, ShopSlug } from "./types";

/**
 * Product categories, in display order.
 * Descriptions are written from the information on the business's current website.
 */
export const categories: Category[] = [
  {
    slug: "roof-cladding",
    shop: "cladding-roofing",
    name: "Roof Cladding",
    shortName: "Roof cladding",
    summary: "Steel roof sheets cut to the length your building needs.",
    intro:
      "Steel roof sheets for sheds, garages, farm buildings and homes, cut to the lengths on your cut list. Choose a profile, a colour and a finish, and we cut the sheets to order so there is less waste on site.",
    image: "agriRedRoof",
    profile: "roof",
    order: 1,
  },
  {
    slug: "corrugated-sheeting",
    shop: "cladding-roofing",
    name: "Corrugated Sheeting",
    shortName: "Corrugated",
    summary: "The classic wave profile for roofs and walls. Strong, economical and quick to fix.",
    intro:
      "Corrugated steel sheeting for roofs and side walls on farm, industrial and domestic buildings. Standard colours come in set lengths from 8ft to 20ft and can be bought online; dark grey and green are cut to any length.",
    image: "corrugatedGreen",
    profile: "corrugated",
    order: 2,
  },
  {
    slug: "box-profile-sheeting",
    shop: "cladding-roofing",
    name: "Box Profile Sheeting",
    shortName: "Box profile",
    summary: "Crisp trapezoidal ribs for a clean, modern roof or wall.",
    intro:
      "Box profile sheeting gives a sharp, modern look on roofs and side walls of farm buildings, commercial units and homes. Standard colours come in set lengths from 8ft to 20ft and can be bought online; dark grey and green are cut to any length.",
    image: "boxProfileGrey",
    profile: "box",
    order: 3,
  },
  {
    slug: "polycarbonate-corrugated-sheeting",
    shop: "cladding-roofing",
    name: "Clear Polycarbonate Sheeting",
    shortName: "Polycarbonate",
    summary: "Clear sheets in box profile and corrugated, to bring daylight into the building.",
    intro:
      "Clear polycarbonate sheeting in box profile and corrugated profiles, for rooflights, greenhouses, carports and lean-tos. Set lengths from 8ft to 20ft, ready to buy online.",
    image: "polycarbonateBox4",
    profile: "polycarbonate",
    order: 4,
  },
  {
    slug: "trims-flashings",
    shop: "cladding-roofing",
    name: "Trims & Flashings",
    shortName: "Trims & flashings",
    summary: "Ridges, corners and edges finished to match and keep the water out.",
    intro:
      "Trims and flashings finish a roof or wall neatly and stop water getting in at the ridge, corners, verges and openings. Made in styles and colours to match your sheeting.",
    image: "boxProfileDarkGreyFlashing",
    profile: "flashing",
    order: 5,
  },
  {
    slug: "fixings-accessories",
    shop: "cladding-roofing",
    name: "Fixings & Accessories",
    shortName: "Fixings",
    summary: "Screws, bolts, washers and sealants matched to your sheets.",
    intro:
      "Everything needed to fix your cladding properly: screws, bolts, washers and sealants matched to the sheeting you order, so the whole job comes from one place.",
    image: "fixingsScrews",
    profile: "fixings",
    order: 6,
  },
  {
    slug: "galvanised-purlins",
    shop: "timber-purlins",
    name: "Galvanised Purlins",
    shortName: "Purlins",
    summary: "Heavy duty galvanised steel purlins for strong, straight support under sheeting.",
    intro:
      "Heavy duty galvanised steel purlins for roof and wall sheeting on sheds, farm buildings and industrial units. 7 inch purlins in 16ft, 20ft and 22ft lengths can be bought online.",
    image: "purlinsGalvanised2",
    profile: "zpurlin",
    order: 7,
  },
  {
    slug: "timber",
    shop: "timber-purlins",
    name: "Timber",
    shortName: "Timber",
    summary: "Treated construction timber for purlins, battens and general building work.",
    intro:
      "Treated construction timber for purlins, battens, framing and general building work, supplied to the sizes your job needs.",
    image: "timberPurlins6x3",
    profile: "timber",
    order: 8,
  },
  {
    slug: "steel-beams",
    shop: "timber-purlins",
    name: "Steel Beams (RSJ)",
    shortName: "Steel beams",
    summary: "RSJ steel beams for openings, lintels and building frames.",
    intro:
      "RSJ steel beams for openings, lintels, mezzanines and building frames. 6 × 3 inch beams in 20ft lengths can be bought online; ask us about other sections.",
    image: "rsjBeams",
    profile: "beam",
    order: 9,
  },
  {
    slug: "led-lighting",
    shop: "led-lighting",
    name: "LED Industrial Lighting",
    shortName: "LED lighting",
    summary: "LED lighting for sheds, yards, workshops and industrial units.",
    intro:
      "LED high bay lights for sheds, workshops and arenas, and solar-powered LED street lights for yards and lanes.",
    image: "ufoHighbayHanging",
    profile: "led",
    order: 10,
  },
  {
    slug: "paints-coatings",
    shop: "agri-store",
    name: "Paints & Coatings",
    shortName: "Paints",
    summary: "Oxide gloss for steel and timber, and non-slip floor paint, in 20 litre buckets.",
    intro:
      "Industrial oxide gloss paint for steel, iron and timber, and non-slip floor paint for sheds, garages, parlours and factory floors. Sold in 20 litre buckets.",
    image: "oxidePaintPallets",
    profile: "paint",
    order: 11,
  },
  {
    slug: "agri-products",
    shop: "agri-store",
    name: "Fencing & Farm Supplies",
    shortName: "Fencing & supplies",
    summary: "Security fencing, ratchet straps and other farm and yard supplies.",
    intro:
      "V mesh security fencing for yards and compounds, ratchet straps and other farm and yard supplies, ready to buy online.",
    image: "vMeshFencing",
    profile: "agri",
    order: 12,
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug[slug as CategorySlug];
}

export function categoriesInShop(shop: ShopSlug): Category[] {
  return categories.filter((c) => c.shop === shop);
}
