/**
 * Business configuration: the ONE place for the name, contact details and business facts.
 *
 * Every component reads from here. To change the name, phone number, WhatsApp number,
 * email or address, edit this file only. See README.md "Changing contact details".
 *
 * Status flags:
 *   confirmed: false  -> taken from the current public website, awaiting confirmation by the business
 *   confirmed: true   -> confirmed by the business for the new site
 */

export const site = {
  /** Full public name: titles, footer, search data. */
  name: "Midlands Agri & Roofing Store",
  /** Short form where space is tight: button labels, WhatsApp greetings, page-title suffix. */
  shortName: "Midlands Agri & Roofing",
  tagline: "Roof cladding, sheeting and accessories, cut to order in Athlone.",

  /**
   * Canonical production URL (no trailing slash). Used for canonical tags, sitemap and Open Graph.
   * CONFIRM: the domain for the new name. This default is the old Westmeath Cladding Supplies domain;
   * set NEXT_PUBLIC_SITE_URL when deploying.
   */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://westmeathcladdingsupplies.ie",

  contact: {
    /** How the number is shown to people. */
    phoneDisplay: "085 761 7871",
    /** International format, shown where space allows. */
    phoneInternational: "+353 85 761 7871",
    /** Used in tel: links. E.164, no spaces. */
    phoneE164: "+353857617871",
    /**
     * WhatsApp number in international format, digits only, no "+" or leading zero.
     * Used to build https://wa.me/<number>?text=<message>
     */
    whatsappNumber: "353851176774",
    /** How the WhatsApp number is shown to people. Separate from the phone number for calls. */
    whatsappDisplay: "085 117 6774",
    /** CONFIRM: still the old Westmeath Cladding Supplies address. Replace if the new name has its own. */
    email: "info@westmeathcladdingsupplies.ie",
    confirmed: false,
  },

  location: {
    locality: "Athlone",
    county: "Westmeath",
    countyDisplay: "Co. Westmeath",
    country: "Ireland",
    countryCode: "IE",
    /** Full street address and Eircode are not yet supplied. */
    streetAddress: null as string | null,
    eircode: null as string | null,
    /** Athlone town centre. Replace with the yard's exact coordinates once confirmed. */
    geo: { lat: 53.4239, lng: -7.9407, precise: false },
    confirmed: false,
  },

  /**
   * Opening hours are not yet supplied. When confirmed, set e.g.
   * [{ days: "Mon to Fri", hours: "8:00 to 17:30" }, { days: "Sat", hours: "9:00 to 13:00" }]
   */
  openingHours: null as { days: string; hours: string }[] | null,

  social: {
    facebook: null as string | null,
    instagram: null as string | null,
  },

  /**
   * Business claims shown on the site. Each is taken from the current public website
   * and must be confirmed by the business before launch. Set `show: false` to hide one.
   */
  claims: {
    cutToOrder: { show: true, confirmed: false, source: "current website: 'we specialize in cutting all roof boxing and cladding to order'" },
    nationwideDelivery: { show: true, confirmed: false, source: "current website: 'fast and reliable nationwide delivery'" },
    steelOrigin: { show: true, confirmed: false, source: "current website: 'highest quality British and Swedish steel'" },
    experience: { show: true, confirmed: false, years: 40, source: "current website: 'over 40 years of industry experience'" },
  },

  /** How the contact form sends enquiries. "whatsapp" needs no server or email service. */
  enquiryMode: "whatsapp",

  /**
   * Online shop settings. Card payments go through Stripe when STRIPE_SECRET_KEY is set
   * (see README "Online payments"). All prices in products.ts are euro INCLUDING VAT.
   */
  shop: {
    /**
     * CONFIRM: delivery charge for online orders, in euro incl. VAT, added at checkout.
     * null = not set yet: checkout tells the customer delivery is arranged and charged separately.
     */
    deliveryFlatRate: null as number | null,
    /** Countries Stripe will accept a delivery address for (ISO codes). */
    deliveryCountries: ["IE"],
  },
} as const;

export const nav = [
  { label: "Cladding & Roofing", href: "/shop/cladding-roofing" },
  { label: "Timber & Purlins", href: "/shop/timber-purlins" },
  { label: "LED Lighting", href: "/shop/led-lighting" },
  { label: "Agri Store", href: "/shop/agri-store" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export type Site = typeof site;
