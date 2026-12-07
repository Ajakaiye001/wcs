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
  | "timber";

export type CategorySlug =
  | "roof-cladding"
  | "corrugated-sheeting"
  | "box-profile-sheeting"
  | "polycarbonate-corrugated-sheeting"
  | "trims-flashings"
  | "fixings-accessories"
  | "z-purlins-timber";

export type Category = {
  slug: CategorySlug;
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

export type Price = {
  amount: number;
  currency: "EUR";
  /** e.g. "per sheet", "per linear foot" */
  unit: string;
  note?: string;
};

export type Product = {
  id: string;
  /** URL segment: /products/<category>/<slug> */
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
  /** null = price on request. Never invent a price. */
  price: Price | null;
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
