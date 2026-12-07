import type { Product, Specification } from "./types";

/**
 * Product catalogue.
 *
 * HOW TO EDIT (see README.md "Updating products" for the full guide):
 * - Add a product: copy one record, give it a unique `id` and `slug`, set `category`.
 * - Hide a product: set `published: false`.
 * - Feature on the homepage: set `featured: true` (the first four featured products are shown).
 * - Prices: leave `price: null` unless the business supplies a price. Never estimate one.
 * - Specs: only add values the business has supplied. Mark `confirmed: true` once it confirms them.
 *
 * Published records below are written from the product information on the business's current website.
 * Records with `published: false` are SAMPLE PLACEHOLDERS awaiting real product details.
 */

const provisional = (label: string, value: string): Specification => ({
  label,
  value,
  confirmed: false,
});

/** Lengths listed in the "This week's sale" panel on the current website (8ft to 20ft, 1m wide). */
const listedSheetLengths = ["8ft", "10ft", "12ft", "14ft", "16ft", "18ft", "20ft"];

const sheetOrderHint = {
  sizeLabel: "Lengths needed",
  sizePlaceholder: "e.g. 6 × 12ft, 4 × 10ft",
  showColour: true,
};

export const products: Product[] = [
  // ─── Box profile ────────────────────────────────────────────────
  {
    id: "wcs-001",
    slug: "coated-box-profile-sheeting",
    name: "Coated Box Profile Sheeting",
    category: "box-profile-sheeting",
    summary:
      "Coated steel box profile sheets for roofs and side walls, cut to the lengths you need.",
    description:
      "A coated box profile sheet suitable for both roof and side sheeting. The trapezoidal ribs give a clean, modern finish and a strong, weather-tight sheet that needs very little upkeep.\n\nSheets are cut to the length on your cut list, so you order what the building needs. Tell us the lengths and quantities and we will come back to you with a price.",
    uses: ["Farm sheds and cattle houses", "Commercial and industrial units", "Garages and workshops", "Side cladding and gable ends"],
    image: "boxProfileSky",
    gallery: ["industrialSteel"],
    profile: "box",
    specifications: [
      provisional("Material", "Coated steel"),
      provisional("Thickness", "0.6mm"),
      provisional("Sheet width", "1m"),
      provisional("Suitable for", "Roof and side sheeting"),
    ],
    availableSizes: listedSheetLengths,
    sizeNote: "Cut to order. Other lengths on request.",
    availableColours: [],
    colourNote: "Wide range of colours. Ask us for the current colour chart.",
    price: null,
    orderHint: sheetOrderHint,
    featured: true,
    published: true,
    sourceNote:
      "Spec, width and lengths from the 'This week's sale' panel on the current website (0.6mm coated, 8ft to 20ft × 1m). Confirm with the business.",
  },

  // ─── Corrugated ─────────────────────────────────────────────────
  {
    id: "wcs-002",
    slug: "coated-corrugated-sheeting",
    name: "Coated Corrugated Sheeting",
    category: "corrugated-sheeting",
    summary:
      "The traditional corrugated profile in coated steel, for roofing and wall cladding.",
    description:
      "Coated corrugated steel sheeting for roofs and walls. It is strong, economical on large jobs and quick to fix, which is why it is still the go-to sheet for farm buildings, stores and outbuildings.\n\nWe cut sheets to length to order. Send us your lengths, quantities and colour and we will price the job.",
    uses: ["Hay sheds and farm stores", "Garden sheds and outhouses", "Lean-tos and stables", "Wall cladding"],
    image: "corrugatedClose",
    gallery: ["corrugatedGreenWall", "shedWhiteCorrugated"],
    profile: "corrugated",
    specifications: [
      provisional("Material", "Coated steel"),
      provisional("Thickness", "0.6mm"),
      provisional("Sheet width", "1m"),
      provisional("Suitable for", "Roof and side sheeting"),
    ],
    availableSizes: listedSheetLengths,
    sizeNote: "Cut to order. Other lengths on request.",
    availableColours: [],
    colourNote: "Wide range of colours. Ask us for the current colour chart.",
    price: null,
    orderHint: sheetOrderHint,
    featured: true,
    published: true,
    sourceNote:
      "Spec, width and lengths from the 'This week's sale' panel on the current website. Confirm with the business.",
  },

  // ─── Roof cladding ──────────────────────────────────────────────
  {
    id: "wcs-003",
    slug: "custom-cut-steel-roof-cladding",
    name: "Custom-Cut Steel Roof Cladding",
    category: "roof-cladding",
    summary:
      "Steel roof cladding in a choice of colours and finishes, cut to order for your building.",
    description:
      "Roof cladding made from British and Swedish steel and cut to the lengths your roof needs. It is built to handle Irish weather year after year and needs very little maintenance.\n\nAvailable in a range of colours and finishes, so it can suit a farm building, a commercial unit or a house. Tell us about the roof and we will help you choose the right sheet.",
    uses: ["New roofs and re-roofing", "Agricultural buildings", "Domestic garages and extensions", "Commercial units"],
    image: "agriRedRoof",
    gallery: ["heroRoof"],
    profile: "roof",
    specifications: [
      provisional("Material", "British and Swedish steel"),
      provisional("Cutting", "Cut to length to order"),
    ],
    availableSizes: [],
    sizeNote: "Cut to the lengths on your cut list.",
    availableColours: [],
    colourNote: "Range of colours and finishes. Ask for what is in stock.",
    price: null,
    orderHint: sheetOrderHint,
    featured: false,
    published: true,
    sourceNote: "From the current website's Roof Cladding page. Confirm steel origin and profiles offered.",
  },

  // ─── Polycarbonate ──────────────────────────────────────────────
  {
    id: "wcs-004",
    slug: "clear-polycarbonate-corrugated-sheets",
    name: "Clear Polycarbonate Corrugated Sheets",
    category: "polycarbonate-corrugated-sheeting",
    summary:
      "Lightweight, impact-resistant clear sheets that let daylight into the building.",
    description:
      "Corrugated polycarbonate lets natural light into a building while keeping the weather out. It is lightweight and easy to handle, resistant to knocks, and UV-protected so it does not break down in the sun.\n\nUse it on its own for greenhouses, pergolas and patio covers, or as rooflights alongside steel sheets. Ask us which sheet matches your roof.",
    uses: ["Greenhouses", "Pergolas and patio covers", "Carports and lean-tos", "Rooflights in sheds"],
    image: "polycarbonateClear",
    gallery: ["polycarbonateFoliage"],
    profile: "polycarbonate",
    specifications: [
      provisional("Material", "Polycarbonate"),
      provisional("Profile", "Corrugated"),
      provisional("Properties", "Lightweight, impact-resistant, UV-protected"),
    ],
    availableSizes: [],
    availableColours: [],
    price: null,
    orderHint: { sizeLabel: "Sheet lengths needed", sizePlaceholder: "e.g. 8 × 10ft", showColour: false },
    featured: true,
    published: true,
    sourceNote: "From the current website's Polycarbonate page. Sizes and tints not listed; request from the business.",
  },

  // ─── Trims & flashings ──────────────────────────────────────────
  {
    id: "wcs-005",
    slug: "made-to-match-trims-and-flashings",
    name: "Made-to-Match Trims & Flashings",
    category: "trims-flashings",
    summary:
      "Ridge, corner, verge and edge trims finished to match your sheeting.",
    description:
      "Trims and flashings finish the job and protect it. They seal the ridge, corners, verges and openings against water getting in, and give the building a clean, professional edge.\n\nWe supply them in styles and colours to match your cladding. Tell us the profile and colour of your sheets and where the trims are going.",
    uses: ["Ridges and hips", "External and internal corners", "Verges and gable edges", "Around doors and windows"],
    image: "trimsCladBuilding",
    gallery: [],
    profile: "flashing",
    specifications: [provisional("Finish", "Styles and colours to match your cladding")],
    availableSizes: [],
    availableColours: [],
    colourNote: "Matched to your sheeting colour.",
    price: null,
    orderHint: { sizeLabel: "Trims and lengths needed", sizePlaceholder: "e.g. ridge 30ft, 4 corner trims 10ft", showColour: true },
    featured: false,
    published: true,
    sourceNote: "From the current website's Trims & Flashings page. Individual trim types not listed.",
  },

  // ─── Fixings & accessories ──────────────────────────────────────
  {
    id: "wcs-006",
    slug: "roofing-screws-bolts-and-washers",
    name: "Roofing Screws, Bolts & Washers",
    category: "fixings-accessories",
    summary:
      "The fixings to secure your sheets, matched to the cladding you order.",
    description:
      "A full range of screws, bolts and washers for fixing roof and wall sheets securely. Matched to the sheeting you buy from us, so you get the right fixing for the profile and the frame underneath.\n\nTell us what you are fixing to (steel or timber) and how many sheets, and we will work out what you need.",
    uses: ["Fixing sheets to steel purlins", "Fixing sheets to timber", "Side laps and trims"],
    image: "fixingsScrews",
    gallery: [],
    profile: "fixings",
    specifications: [provisional("Range", "Screws, bolts and washers")],
    availableSizes: [],
    availableColours: [],
    price: null,
    orderHint: { sizeLabel: "What are you fixing?", sizePlaceholder: "e.g. 40 sheets onto timber purlins", showColour: false },
    featured: false,
    published: true,
    sourceNote: "From the current website's Fixings & Accessories page.",
  },
  {
    id: "wcs-007",
    slug: "roofing-sealants",
    name: "Roofing Sealants",
    category: "fixings-accessories",
    summary: "Sealants for laps, trims and fixings to keep the weather out.",
    description:
      "Sealants that keep laps, trims and fixing points weather-tight. A small item that protects the life of the whole roof.\n\nAsk us which sealant suits your sheets and how much you will need for the job.",
    uses: ["Sheet end laps", "Trims and flashings", "Rooflights"],
    image: null,
    gallery: [],
    profile: "sealant",
    specifications: [],
    availableSizes: [],
    availableColours: [],
    price: null,
    orderHint: { sizeLabel: "What is it for?", sizePlaceholder: "e.g. laps on a 40ft roof", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Current website mentions sealants under Fixings & Accessories. No product photo yet.",
  },

  // ─── Z purlins & timber ─────────────────────────────────────────
  {
    id: "wcs-008",
    slug: "steel-z-purlins",
    name: "Steel Z Purlins",
    category: "z-purlins-timber",
    summary: "High-strength steel purlins to carry roof and wall sheeting.",
    description:
      "Steel Z purlins give the support your roof and wall cladding sits on. Made from high-strength steel, they carry the load well and stay straight over long spans.\n\nTell us the span, the spacing and the size of the building and we will help you work out what you need.",
    uses: ["Roof purlins", "Side rails for wall cladding", "Steel-framed sheds"],
    image: "steelPurlins",
    gallery: [],
    profile: "zpurlin",
    specifications: [provisional("Material", "High-strength steel")],
    availableSizes: [],
    availableColours: [],
    price: null,
    orderHint: { sizeLabel: "Sizes and lengths needed", sizePlaceholder: "e.g. 12 lengths at 20ft", showColour: false },
    featured: true,
    published: true,
    sourceNote: "From the current website's Z Purlins & Timber page. Section sizes not listed.",
  },
  {
    id: "wcs-009",
    slug: "treated-construction-timber",
    name: "Treated Construction Timber",
    category: "z-purlins-timber",
    summary: "Treated timber for purlins, battens and general building work.",
    description:
      "Timber treated to resist decay, for timber purlins, battens and general construction. Sourced from sustainably managed forests.\n\nLet us know the sizes and lengths you need and what the timber is for.",
    uses: ["Timber purlins", "Battens and rails", "Shed and outbuilding frames"],
    image: "timberStack",
    gallery: [],
    profile: "timber",
    specifications: [
      provisional("Treatment", "Treated against decay"),
      provisional("Sourcing", "Sustainably managed forests"),
    ],
    availableSizes: [],
    availableColours: [],
    price: null,
    orderHint: { sizeLabel: "Sizes and lengths needed", sizePlaceholder: "e.g. 20 × 6x2 at 16ft", showColour: false },
    featured: false,
    published: true,
    sourceNote: "From the current website's Z Purlins & Timber page. Sizes and treatment type not listed.",
  },

  // ─── SAMPLE PLACEHOLDERS (unpublished) ──────────────────────────
  // Replace each with real details from the business, then set published: true.
  ...(
    [
      ["wcs-101", "ridge-flashing", "Ridge Flashing", "trims-flashings", "flashing"],
      ["wcs-102", "barge-verge-flashing", "Barge / Verge Flashing", "trims-flashings", "flashing"],
      ["wcs-103", "corner-flashing", "Corner Flashing", "trims-flashings", "flashing"],
      ["wcs-104", "eaves-fillers", "Eaves Fillers", "fixings-accessories", "fixings"],
      ["wcs-105", "stitching-screws", "Stitching Screws", "fixings-accessories", "fixings"],
      ["wcs-106", "polycarbonate-rooflight-sheets", "Polycarbonate Rooflight Sheets", "polycarbonate-corrugated-sheeting", "polycarbonate"],
      ["wcs-107", "anti-condensation-roof-sheets", "Anti-Condensation Roof Sheets", "roof-cladding", "roof"],
      ["wcs-108", "timber-battens", "Timber Battens", "z-purlins-timber", "timber"],
    ] as const
  ).map(
    ([id, slug, name, category, profile]): Product => ({
      id,
      slug,
      name,
      category,
      summary: "SAMPLE RECORD. Awaiting product details from the business.",
      description: "SAMPLE RECORD. Replace with the real product description supplied by the business.",
      uses: [],
      image: null,
      gallery: [],
      profile,
      specifications: [],
      availableSizes: [],
      availableColours: [],
      price: null,
      orderHint: { sizeLabel: "Sizes needed", sizePlaceholder: "", showColour: false },
      featured: false,
      published: false,
      sourceNote: "Sample placeholder. Not confirmed as a stocked product.",
    }),
  ),
];
