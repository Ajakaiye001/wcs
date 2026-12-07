import { site } from "@/config/site";

/** Default share image (1200 x 630). Product and category pages use their own photo instead. */
export const defaultOgImage = {
  url: "/images/og/wcs-default.jpg",
  width: 1200,
  height: 630,
  alt: "WCS Westmeath Cladding Supplies: Quality Cladding. Built Around Your Project.",
};

/**
 * Shared Open Graph fields. A page's `openGraph` object replaces the layout's rather than
 * merging with it, so every page spreads these in to keep site name, locale, type and image.
 * A page that sets its own `images` after the spread overrides the default image.
 */
export const ogBase = {
  type: "website" as const,
  locale: "en_IE",
  siteName: `${site.shortName} ${site.name}`,
  images: [defaultOgImage],
};
