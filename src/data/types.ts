import type { ImageKey } from "@/config/images";

/** Cross-section drawing used for category marks and as the image fallback. */
export type ProfileKind =
  | "roof"
  | "corrugated"
  | "box"
  | "polycarbonate"
  | "flashing"
  | "fixings"
  | "sealant"
  | "zpurlin"
  | "timber"
  | "led"
  | "agri"
  | "beam"
  | "paint";

/** The four shops. Every category belongs to one shop; product URLs are /shop/<shop>/<product>. */
export type ShopSlug = "cladding-roofing" | "timber-purlins" | "led-lighting" | "agri-store";

export type Shop = {
  slug: ShopSlug;
  name: string;
  /** Header and chip label. */
  shortName: string;
  /** One line for tiles and menus. */
  summary: string;
  /** Two or three sentences for the shop page intro. */
  intro: string;
  /** Page title (the " | site name" suffix is added). Written for search. */
  seoTitle: string;
  seoDescription: string;
  image: ImageKey;
  profile: ProfileKind;
  order: number;
};

export type CategorySlug =
  | "roof-cladding"
  | "corrugated-sheeting"
  | "box-profile-sheeting"
  | "polycarbonate-corrugated-sheeting"
  | "trims-flashings"
  | "fixings-accessories"
  | "galvanised-purlins"
  | "timber"
  | "steel-beams"
  | "led-lighting"
  | "paints-coatings"
  | "agri-products";

export type Category = {
  slug: CategorySlug;
  shop: ShopSlug;
  name: string;
  /** Short label for filter chips. */
  shortName: string;
  /** One line for cards and lists. */
  summary: string;
  /** Two or three sentences for the category page intro and meta description. */
  intro: string;
  image: ImageKey;
  profile: ProfileKind;
  /** Display order. */
  order: number;
};

export type Specification = {
  label: string;
  value: string;
  /** false = taken from the current public website, awaiting confirmation by the business. */
  confirmed: boolean;
};

/** A choice that changes the item, e.g. length or wattage. A choice may carry its own price. */
export type SaleChoice = { value: string; price?: number };

/**
 * One set of choices, e.g. { label: "Length", choices: [...] }. A product can have several
 * (length and colour). Only ONE group should carry prices; the others leave `price` out.
 */
export type SaleOptionGroup = { label: string; choices: SaleChoice[] };

/**
 * How a product is sold. Prices are in euro INCLUDING VAT, e.g. 12.5 = €12.50.
 * Never invent a price: a product without a supplied price must be "quote".
 *
 * - "buy":   fixed-price items. The customer adds them to the basket, then calls to pay.
 * - "quote": large or made-to-order items. Added to a quote request; the business replies with a price.
 */
export type Sale =
  | {
      mode: "buy";
      price: number;
      /** e.g. "each", "per sheet" */
      unit: string;
      /** Optional choices the customer must make, e.g. length then colour. */
      options?: SaleOptionGroup[];
    }
  | {
      mode: "quote";
      /** Optional guide price supplied by the business, shown as "from €X". */
      guidePrice?: { from: number; unit: string };
    };

export type Product = {
  id: string;
  /** URL segment: /shop/<shop>/<slug>. Must be unique across the whole catalogue. */
  slug: string;
  name: string;
  category: CategorySlug;
  /** One or two sentences for cards. */
  summary: string;
  /** Full description for the product page. Paragraphs separated by blank lines. */
  description: string;
  /** Typical uses, shown as a list on the product page. */
  uses: string[];
  /** Main photo. null = show the profile drawing instead. */
  image: ImageKey | null;
  gallery: ImageKey[];
  profile: ProfileKind;
  specifications: Specification[];
  /** Sizes or lengths offered. Empty = not yet supplied. */
  availableSizes: string[];
  sizeNote?: string;
  /** Named colours offered. Empty = not yet supplied. */
  availableColours: string[];
  colourNote?: string;
  sale: Sale;
  /** true / false once the business says; leave out when stock is not tracked. */
  inStock?: boolean;
  /** Labels for the order builder on the product page. */
  orderHint: {
    sizeLabel: string;
    sizePlaceholder: string;
    showColour: boolean;
  };
  featured: boolean;
  /** Unpublished records are hidden everywhere (sitemap included). */
  published: boolean;
  /** Where the content came from, and what still needs confirming. Not shown on the site. */
  sourceNote?: string;
};
