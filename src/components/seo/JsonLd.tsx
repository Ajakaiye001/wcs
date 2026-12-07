import { site } from "@/config/site";
import { categories } from "@/data/categories";

/** Renders a JSON-LD block. `<` is escaped so content can never close the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * LocalBusiness structured data. Only includes details that exist in the central config;
 * opening hours and a street address are added automatically once they are filled in.
 */
export function localBusinessJsonLd() {
  const { contact, location } = site;
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    telephone: contact.phoneInternational,
    email: contact.email,
    description: site.tagline,
    areaServed: { "@type": "Country", name: "Ireland" },
    address: {
      "@type": "PostalAddress",
      ...(location.streetAddress ? { streetAddress: location.streetAddress } : {}),
      ...(location.eircode ? { postalCode: location.eircode } : {}),
      addressLocality: location.locality,
      addressRegion: `County ${location.county}`,
      addressCountry: location.countryCode,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Cladding and roofing supplies",
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        url: `${site.url}/products/${c.slug}`,
      })),
    },
  };
  if (location.geo.precise) {
    data.geo = { "@type": "GeoCoordinates", latitude: location.geo.lat, longitude: location.geo.lng };
  }
  if (site.openingHours?.length) {
    data.openingHours = site.openingHours.map((h) => `${h.days} ${h.hours}`);
  }
  return data;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}
