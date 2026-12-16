import type { Product, Specification } from "./types";

/**
 * Product catalogue.
 *
 * HOW TO EDIT (see README.md "Updating products" for the full guide):
 * - Add a product: copy one record, give it a unique `id` and `slug`, set `category`.
 * - Hide a product: set `published: false`.
 * - Feature on the homepage: set `featured: true` (the first four featured products are shown).
 * - Selling: `sale: { mode: "quote" }` for quote items; `sale: { mode: "buy", price, unit }` for fixed-price
 *   items ordered and paid for by phone (price in euro incl. VAT). Only use "buy" with a price the business has supplied.
 * - Specs: only add values the business has supplied. Mark `confirmed: true` once it confirms them.
 *
 * Records marked "supplied by the business" come from product lists and photos the business sent;
 * the others are written from the product information on its current website.
 * Records with `published: false` are SAMPLE PLACEHOLDERS awaiting real product details.
 */

const provisional = (label: string, value: string): Specification => ({
  label,
  value,
  confirmed: false,
});

/** Standard sheet lengths and prices supplied by the business (2026-12-08). Price per 1m wide sheet. */
const standardSheetLengths = [8, 10, 12, 14, 16, 18, 20].map((ft) => ({ value: `${ft}ft × 1m`, price: ft * 3 }));

/** Standard colours for corrugated and box profile sheets, as supplied. */
const standardColours = ["Goose-wing grey", "Cream", "Galvanised silver", "Mushroom"];

const sheetOrderHint = {
  sizeLabel: "Lengths needed",
  sizePlaceholder: "e.g. 6 × 12ft, 4 × 10ft",
  showColour: true,
};

export const products: Product[] = [
  // ─── Standard sheeting (supplied by the business, 2026-12-08) ───
  // CONFIRM: listing says "€2.99 per ft" but the sheet prices work out at €3.00/ft. The sheet prices are used.
  {
    id: "wcs-002",
    slug: "corrugated-sheets",
    name: "Corrugated Sheeting",
    category: "corrugated-sheeting",
    summary: "Corrugated steel sheets for roofs and side walls, 1m wide, in set lengths from 8ft to 20ft.",
    description:
      "Corrugated steel sheeting suitable for both roof and side sheeting. The classic wave profile is strong, economical and quick to fix, which makes it a favourite for hay sheds, stores, stables and outbuildings.\n\nChoose a length and colour and add the sheets to your basket. Need dark grey or green, or a length that is not listed? See our cut-to-length sheeting.",
    uses: ["Hay sheds and farm stores", "Garden sheds and outhouses", "Lean-tos and stables", "Side cladding"],
    image: "corrugatedWhite",
    gallery: ["corrugatedCream", "corrugatedGalvanised"],
    profile: "corrugated",
    specifications: [
      { label: "Sheet width", value: "1m", confirmed: true },
      { label: "Lengths", value: "8ft to 20ft", confirmed: true },
      { label: "Suitable for", value: "Roof and side sheeting", confirmed: true },
      provisional("Material", "Coated steel"),
    ],
    availableSizes: standardSheetLengths.map((l) => l.value),
    availableColours: standardColours,
    sale: { mode: "buy", price: 24, unit: "per sheet", options: [{ label: "Length", choices: standardSheetLengths }, { label: "Colour", choices: standardColours.map((value) => ({ value })) }] },
    orderHint: sheetOrderHint,
    featured: true,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Prices per sheet, assumed incl. VAT.",
  },
  {
    id: "wcs-001",
    slug: "box-profile-sheets",
    name: "Box Profile Sheeting",
    category: "box-profile-sheeting",
    summary: "Box profile steel sheets for roofs and side walls, 1m wide, in set lengths from 8ft to 20ft.",
    description:
      "Box profile steel sheeting suitable for both roof and side sheeting. The crisp trapezoidal ribs give a clean, modern finish on farm buildings, commercial units, garages and workshops.\n\nChoose a length and colour and add the sheets to your basket. Need dark grey or green, or a length that is not listed? See our cut-to-length sheeting.",
    uses: ["Farm sheds and cattle houses", "Commercial and industrial units", "Garages and workshops", "Side cladding and gable ends"],
    image: "boxProfileGrey",
    gallery: ["boxProfileCream", "boxProfileGalvanised"],
    profile: "box",
    specifications: [
      { label: "Sheet width", value: "1m", confirmed: true },
      { label: "Lengths", value: "8ft to 20ft", confirmed: true },
      { label: "Suitable for", value: "Roof and side sheeting", confirmed: true },
      provisional("Material", "Coated steel"),
    ],
    availableSizes: standardSheetLengths.map((l) => l.value),
    availableColours: standardColours,
    sale: { mode: "buy", price: 24, unit: "per sheet", options: [{ label: "Length", choices: standardSheetLengths }, { label: "Colour", choices: standardColours.map((value) => ({ value })) }] },
    orderHint: sheetOrderHint,
    featured: true,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Prices per sheet, assumed incl. VAT.",
  },

  // ─── Cut to length (supplied by the business, 2026-12-08) ───────
  {
    id: "lcas-002",
    slug: "dark-grey-green-sheeting-cut-to-length",
    name: "Dark Grey & Green Sheeting, Cut to Length",
    category: "roof-cladding",
    summary: "0.6mm corrugated or box profile sheets in dark grey or green, cut to any length you need.",
    description:
      "Dark grey and green steel sheeting in 0.6mm gauge, in corrugated or box profile, cut to any length your building needs. Priced at €3.95 per foot of sheet.\n\nAdd it to a quote with your lengths, profile and colour, or call or message us to order. We will confirm the total before you pay.",
    uses: ["Roofs and side walls", "Farm buildings and sheds", "Garages and workshops", "Matching existing dark grey or green buildings"],
    image: "boxProfileDarkGrey2",
    gallery: ["corrugatedGreen", "boxProfileGreenFlashing"],
    profile: "box",
    specifications: [
      { label: "Gauge", value: "0.6mm", confirmed: true },
      { label: "Profiles", value: "Corrugated or box profile", confirmed: true },
      { label: "Cutting", value: "Cut to any length", confirmed: true },
    ],
    availableSizes: [],
    sizeNote: "Cut to any required length.",
    availableColours: ["Dark grey", "Green"],
    // CONFIRM: €3.95 per foot as supplied, assumed incl. VAT and per foot of a 1m wide sheet.
    sale: { mode: "quote", guidePrice: { from: 3.95, unit: "per foot" } },
    orderHint: { sizeLabel: "Profile and lengths needed", sizePlaceholder: "e.g. box profile, 10 × 14ft", showColour: true },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos).",
  },
  {
    id: "lcas-003",
    slug: "tile-effect-cladding-sheets",
    name: "Tile Effect Cladding Sheets",
    category: "roof-cladding",
    summary: "Dark grey steel sheets with a roof-tile profile, 0.7 gauge, 1m wide.",
    description:
      "Steel roof sheets pressed to look like a tiled roof, in dark grey. They give a house, garage or extension the look of a tiled roof with the speed of fixing steel sheets.\n\nChoose a length and add the sheets to your basket. Ask us about ridge and barge flashings to finish the roof.",
    uses: ["Garages and extensions", "Garden rooms and sheds", "Re-roofing outbuildings", "Porches and canopies"],
    image: "tileEffect1",
    gallery: ["tileEffectRoof", "tileEffect3"],
    profile: "roof",
    specifications: [
      { label: "Gauge", value: "0.7", confirmed: true },
      { label: "Colour", value: "Dark grey", confirmed: true },
      { label: "Sheet width", value: "1m", confirmed: true },
    ],
    availableSizes: ["6.5ft", "10ft", "11ft"],
    availableColours: ["Dark grey"],
    sale: {
      mode: "buy",
      price: 30,
      unit: "per sheet",
      options: [{ label: "Length", choices: [{ value: "6.5ft × 1m", price: 30 }, { value: "10ft × 1m", price: 42 }, { value: "11ft × 1m", price: 45 }] }],
    },
    orderHint: sheetOrderHint,
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). '0.7 gage' as written; confirm whether that is 0.7mm.",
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
    sale: { mode: "quote" },
    orderHint: sheetOrderHint,
    featured: false,
    published: true,
    sourceNote: "From the current website's Roof Cladding page. Confirm steel origin and profiles offered.",
  },

  // ─── Polycarbonate (supplied by the business, 2026-12-08) ───────
  {
    id: "wcs-004",
    slug: "clear-polycarbonate-sheeting",
    name: "Clear Polycarbonate Sheeting",
    category: "polycarbonate-corrugated-sheeting",
    summary: "Clear, shatterproof polycarbonate sheets in box profile or corrugated, 1m wide, 8ft to 20ft.",
    description:
      "Clear polycarbonate sheeting in box profile and corrugated profiles. It is shatterproof and impact resistant, lets plenty of daylight through, and is UV protected so it stands up to the sun.\n\nUse it for rooflights alongside steel sheets, or on its own for greenhouses, carports and lean-tos. Choose the profile that matches your roof and the length you need.",
    uses: ["Rooflights in sheds and farm buildings", "Greenhouses", "Carports and lean-tos", "Patio and yard covers"],
    image: "polycarbonateBox1",
    gallery: ["polycarbonateBox3", "polycarbonateBox4"],
    profile: "polycarbonate",
    specifications: [
      { label: "Material", value: "Clear polycarbonate", confirmed: true },
      { label: "Profiles", value: "Box profile or corrugated", confirmed: true },
      { label: "Sheet width", value: "1m", confirmed: true },
      { label: "Properties", value: "Shatterproof, impact resistant, UV protected", confirmed: true },
    ],
    availableSizes: ["8ft", "10ft", "12ft", "14ft", "16ft", "18ft", "20ft"],
    availableColours: [],
    sale: {
      mode: "buy",
      price: 40,
      unit: "per sheet",
      options: [
        { label: "Profile", choices: [{ value: "Box profile" }, { value: "Corrugated" }] },
        {
          label: "Length",
          choices: [8, 10, 12, 14, 16, 18, 20].map((ft) => ({ value: `${ft}ft × 1m`, price: ft * 5 })),
        },
      ],
    },
    orderHint: { sizeLabel: "Sheet lengths needed", sizePlaceholder: "e.g. 8 × 10ft", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Listing also says 'unbreakable'; not used on the site. Prices assumed incl. VAT.",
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
    sale: { mode: "quote" },
    orderHint: { sizeLabel: "Trims and lengths needed", sizePlaceholder: "e.g. ridge 30ft, 4 corner trims 10ft", showColour: true },
    featured: false,
    published: true,
    sourceNote: "From the current website's Trims & Flashings page. Individual trim types not listed.",
  },

  {
    id: "wcs-101",
    slug: "ridge-capping-8x8-3m",
    name: "Ridge Capping 8 × 8 inch, 3m",
    category: "trims-flashings",
    summary: "8 × 8 inch ridge capping in 3m lengths to seal the top of the roof.",
    description:
      "Ridge capping covers the joint where the two sides of a roof meet and keeps the weather out. Each piece is 8 × 8 inch and 3m long.\n\nWorking out how many you need? Divide the ridge length by 3m and allow a little for the overlaps. Ask us if you need a colour to match your sheets.",
    uses: ["Ridges on sheds and farm buildings", "Re-roofing", "Finishing new steel roofs"],
    image: "flashingGalvanised",
    gallery: [],
    profile: "flashing",
    specifications: [
      { label: "Size", value: "8 × 8 inch", confirmed: true },
      { label: "Length", value: "3m", confirmed: true },
    ],
    availableSizes: ["3m"],
    availableColours: [],
    colourNote: "Ask us about colours to match your sheets.",
    sale: { mode: "buy", price: 28, unit: "per 3m length" },
    orderHint: { sizeLabel: "Lengths needed", sizePlaceholder: "e.g. 6 × 3m", showColour: true },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Colour/finish not stated; confirm.",
  },
  {
    id: "wcs-102",
    slug: "barge-flashing-6x6-3m",
    name: "Barge Flashing 6 × 6 inch, 3m",
    category: "trims-flashings",
    summary: "6 × 6 inch barge flashing in 3m lengths to finish the gable edges.",
    description:
      "Barge flashing finishes the gable edge of a roof, covering the end of the sheets and keeping wind and rain out. Each piece is 6 × 6 inch and 3m long.\n\nAsk us if you need a colour to match your sheets.",
    uses: ["Gable edges", "Verges on sheds and farm buildings", "Re-roofing"],
    image: "flashingColoured",
    gallery: [],
    profile: "flashing",
    specifications: [
      { label: "Size", value: "6 × 6 inch", confirmed: true },
      { label: "Length", value: "3m", confirmed: true },
    ],
    availableSizes: ["3m"],
    availableColours: [],
    colourNote: "Ask us about colours to match your sheets.",
    sale: { mode: "buy", price: 24.5, unit: "per 3m length" },
    orderHint: { sizeLabel: "Lengths needed", sizePlaceholder: "e.g. 4 × 3m", showColour: true },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Colour/finish not stated; confirm.",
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
    sale: { mode: "quote" },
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
    sale: { mode: "quote" },
    orderHint: { sizeLabel: "What is it for?", sizePlaceholder: "e.g. laps on a 40ft roof", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Current website mentions sealants under Fixings & Accessories. No product photo yet.",
  },

  // ─── Purlins, timber and steel ──────────────────────────────────
  {
    id: "wcs-008",
    slug: "galvanised-heavy-duty-purlins-7-inch",
    name: "Galvanised Heavy Duty Purlins, 7 inch",
    category: "galvanised-purlins",
    summary: "7 inch heavy duty galvanised steel purlins in 16ft, 20ft and 22ft lengths.",
    description:
      "Heavy duty galvanised steel purlins, 7 inches wide, to carry roof and wall sheeting on sheds, farm buildings and industrial units. Galvanising protects the steel from rust.\n\nChoose a length and add the purlins to your basket. Need other sizes or a whole frame priced? Send us the spans and we will work it out.",
    uses: ["Roof purlins", "Side rails for wall cladding", "Steel-framed sheds"],
    image: "purlinsGalvanised1",
    gallery: ["purlinsGalvanised2"],
    profile: "zpurlin",
    specifications: [
      { label: "Width", value: "7 inch", confirmed: true },
      { label: "Finish", value: "Galvanised", confirmed: true },
      { label: "Lengths", value: "16ft, 20ft, 22ft", confirmed: true },
    ],
    availableSizes: ["16ft", "20ft", "22ft"],
    availableColours: [],
    sale: {
      mode: "buy",
      price: 40,
      unit: "per length",
      options: [{ label: "Length", choices: [{ value: "16ft", price: 40 }, { value: "20ft", price: 50 }, { value: "22ft", price: 55 }] }],
    },
    orderHint: { sizeLabel: "Lengths needed", sizePlaceholder: "e.g. 12 × 20ft", showColour: false },
    featured: true,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Prices assumed incl. VAT.",
  },
  {
    id: "wcs-009",
    slug: "treated-construction-timber",
    name: "Treated Construction Timber",
    category: "timber",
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
    sale: { mode: "quote" },
    orderHint: { sizeLabel: "Sizes and lengths needed", sizePlaceholder: "e.g. 20 × 6x2 at 16ft", showColour: false },
    featured: false,
    published: true,
    sourceNote: "From the current website's Z Purlins & Timber page. Sizes and treatment type not listed.",
  },

  // ─── Timber (supplied by the business, 2026-12-08) ──────────────
  {
    id: "lcas-001",
    slug: "timber-purlins-6x3-16ft",
    name: "6x3 Timber Purlins, 16ft",
    category: "timber",
    summary: "6 × 3 inch sawn timber purlins in 16ft lengths.",
    description:
      "Sawn 6 × 3 inch timber purlins, sold in 16ft lengths. A strong section for roof purlins, rails and general framing on sheds and farm buildings.\n\nBuying for a whole roof? Add the lengths to your basket, or ask us to price a bigger order.",
    uses: ["Roof purlins", "Shed and lean-to framing", "Rails and general building work"],
    image: "timberPurlins6x3",
    gallery: [],
    profile: "timber",
    specifications: [
      { label: "Section", value: "6 × 3 inch", confirmed: true },
      { label: "Length", value: "16ft", confirmed: true },
    ],
    availableSizes: ["16ft"],
    availableColours: [],
    // CONFIRM: €30 as supplied. Assumed to include VAT and to be the price of one 16ft length.
    sale: { mode: "buy", price: 30, unit: "per 16ft length" },
    orderHint: { sizeLabel: "Lengths needed", sizePlaceholder: "e.g. 20 × 16ft", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Name, size, length and price supplied by the business in chat on 2026-12-08, with a yard photo (added to the site 2026-12-08).",
  },

  {
    id: "lcas-004",
    slug: "rsj-steel-beam-6x3-20ft",
    name: "RSJ Steel Beam 6 × 3 inch, 20ft",
    category: "steel-beams",
    summary: "6 × 3 inch RSJ steel beams in 20ft lengths.",
    description:
      "RSJ (rolled steel joist) beams, 6 × 3 inch, in 20ft lengths. Used for openings, lintels, mezzanine floors and building frames.\n\nAn engineer should size beams that carry a load. Tell us what you need and we can help with other sections and lengths.",
    uses: ["Openings and lintels", "Mezzanine floors", "Shed and building frames"],
    image: "rsjBeams",
    gallery: [],
    profile: "beam",
    specifications: [
      { label: "Section", value: "6 × 3 inch", confirmed: true },
      { label: "Length", value: "20ft", confirmed: true },
    ],
    availableSizes: ["20ft"],
    availableColours: [],
    sale: { mode: "buy", price: 145, unit: "per 20ft beam" },
    orderHint: { sizeLabel: "Beams needed", sizePlaceholder: "e.g. 2 × 20ft", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Price assumed incl. VAT.",
  },

  // ─── LED lighting (supplied by the business, 2026-12-08) ────────
  {
    id: "lcas-005",
    slug: "led-ufo-high-bay-lights",
    name: "LED UFO High Bay Lights",
    category: "led-lighting",
    summary: "Round LED high bay lights in 100W, 200W and 300W for sheds, workshops and arenas.",
    description:
      "High quality LED UFO high bay lights for high ceilings. Hang them from the roof steel to light a whole shed, workshop or arena.\n\nSuitable for garages, farm buildings, arenas, workshops and gyms. Choose the wattage to suit the height and size of the building; ask us if you are not sure.",
    uses: ["Farm buildings", "Garages and workshops", "Arenas", "Gyms"],
    image: "ufoHighbayHanging",
    gallery: ["ufoHighbay"],
    profile: "led",
    specifications: [{ label: "Wattages", value: "100W, 200W, 300W", confirmed: true }],
    availableSizes: [],
    availableColours: [],
    sale: {
      mode: "buy",
      price: 70,
      unit: "each",
      options: [{ label: "Wattage", choices: [{ value: "100W", price: 70 }, { value: "200W", price: 95 }, { value: "300W", price: 115 }] }],
    },
    orderHint: { sizeLabel: "Lights needed", sizePlaceholder: "e.g. 6 × 200W", showColour: false },
    featured: true,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Prices assumed incl. VAT. Lumens, IP rating and warranty not supplied.",
  },
  {
    id: "lcas-006",
    slug: "led-solar-street-lights",
    name: "LED Solar Street Lights",
    category: "led-lighting",
    summary: "Solar-powered LED street lights, 120W or 180W, pole included.",
    description:
      "Solar-powered LED street lights with the solar panel built in, so there is no cable to run. The mounting pole is included.\n\nGood for yards, lanes, farm entrances and car parks. Choose 120W or 180W.",
    uses: ["Farm yards", "Lanes and entrances", "Car parks", "Sites without mains power"],
    image: "solarStreetLights",
    gallery: ["solarStreetLightBoxed"],
    profile: "led",
    specifications: [
      { label: "Power", value: "Solar", confirmed: true },
      { label: "Wattages", value: "120W, 180W", confirmed: true },
      { label: "Included", value: "Pole", confirmed: true },
    ],
    availableSizes: [],
    availableColours: [],
    sale: {
      mode: "buy",
      price: 90,
      unit: "each, pole included",
      options: [{ label: "Wattage", choices: [{ value: "120W", price: 90 }, { value: "180W", price: 110 }] }],
    },
    orderHint: { sizeLabel: "Lights needed", sizePlaceholder: "e.g. 4 × 180W", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Prices assumed incl. VAT.",
  },

  // ─── Agri store (supplied by the business, 2026-12-08) ──────────
  {
    id: "lcas-007",
    slug: "industrial-oxide-paint-20-litre",
    name: "Industrial Oxide Paint, 20 Litre",
    category: "paints-coatings",
    summary: "Hard-wearing oxide gloss for steel, iron and wood, in 20 litre buckets.",
    description:
      "Tough, hard-wearing alkyd gloss oxide paint for steel, iron and wood surfaces. Sold in 20 litre buckets, so there is enough to do sheds, gates, railings and steelwork.\n\nAvailable in Ferguson grey, black, Brunswick green, red oxide and brown oxide. Read the safety label before use.",
    uses: ["Steel sheds and frames", "Gates and railings", "Farm machinery and trailers", "Timber cladding"],
    image: "oxidePaintPallets",
    gallery: ["oxidePaintFergusonGrey", "oxidePaintBlack"],
    profile: "paint",
    specifications: [
      { label: "Size", value: "20 litres", confirmed: true },
      { label: "Finish", value: "Alkyd gloss", confirmed: true },
      { label: "For", value: "Steel, iron and wood", confirmed: true },
    ],
    availableSizes: ["20 litre"],
    availableColours: ["Ferguson grey", "Black", "Brunswick green", "Red oxide", "Brown oxide"],
    sale: {
      mode: "buy",
      price: 95,
      unit: "per 20 litre bucket",
      options: [{ label: "Colour", choices: ["Ferguson grey", "Black", "Brunswick green", "Red oxide", "Brown oxide"].map((value) => ({ value })) }],
    },
    orderHint: { sizeLabel: "Buckets needed", sizePlaceholder: "e.g. 2 × red oxide", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Finish and surfaces taken from the bucket label in the photos. Price assumed incl. VAT.",
  },
  {
    id: "lcas-008",
    slug: "super-coat-industrial-floor-paint-20-litre",
    name: "Super-Coat Industrial Floor Paint, 20 Litre",
    category: "paints-coatings",
    summary: "Non-slip floor paint for factories, garages and high-traffic areas, in 20 litre drums.",
    description:
      "Super-Coat industrial floor paint gives a non-slip finish for factories, garages, parlours and other high-traffic floors, including areas with forklift use.\n\nAvailable in light grey, dark grey, red and blue, in 20 litre drums.",
    uses: ["Factory and warehouse floors", "Garages and workshops", "Milking parlours", "Forklift and high-traffic areas"],
    image: "floorPaintUnit",
    gallery: ["floorPaintRed", "floorPaintGrey"],
    profile: "paint",
    specifications: [
      { label: "Size", value: "20 litres", confirmed: true },
      { label: "Finish", value: "Non-slip", confirmed: true },
    ],
    availableSizes: ["20 litre"],
    availableColours: ["Light grey", "Dark grey", "Red", "Blue"],
    sale: {
      mode: "buy",
      price: 95,
      unit: "per 20 litre drum",
      options: [{ label: "Colour", choices: ["Light grey", "Dark grey", "Red", "Blue"].map((value) => ({ value })) }],
    },
    orderHint: { sizeLabel: "Drums needed", sizePlaceholder: "e.g. 3 × light grey", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Price assumed incl. VAT.",
  },
  {
    id: "lcas-009",
    slug: "v-mesh-security-fencing-panel",
    name: "V Mesh Security Fencing Panel",
    category: "agri-products",
    summary: "1.5m × 2m V mesh fence panel, with a post and fixings.",
    description:
      "V mesh security fencing for yards, compounds and boundaries. Each set is one 1.5m × 2m panel with a post and the attachments to fix it.\n\nTell us the length of the fence line and we will help you work out how many sets you need.",
    uses: ["Yard and compound security", "Boundaries", "Commercial sites"],
    image: "vMeshFencing",
    gallery: ["vMeshFencePosts"],
    profile: "agri",
    specifications: [
      { label: "Panel size", value: "1.5m × 2m", confirmed: true },
      { label: "Includes", value: "1 panel, 1 post and attachments", confirmed: true },
    ],
    availableSizes: ["1.5m × 2m"],
    availableColours: [],
    sale: { mode: "buy", price: 49, unit: "per panel, post and fixings" },
    orderHint: { sizeLabel: "Panels needed", sizePlaceholder: "e.g. 10 panels", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Price assumed incl. VAT.",
  },
  {
    id: "lcas-010",
    slug: "ratchet-straps-8m-5-ton",
    name: "Ratchet Strap 8m, 5 Ton",
    category: "agri-products",
    summary: "8 metre, 5 ton ratchet straps for securing loads.",
    description:
      "Heavy duty ratchet straps, 8 metres long and rated at 5 ton, for securing loads on trailers and lorries.",
    uses: ["Trailers and lorries", "Securing bales and machinery", "Sheeting and timber loads"],
    image: "ratchetStraps",
    gallery: [],
    profile: "agri",
    specifications: [
      { label: "Length", value: "8m", confirmed: true },
      { label: "Rating", value: "5 ton", confirmed: true },
    ],
    availableSizes: [],
    availableColours: [],
    // CONFIRM: €22.50 assumed to be per strap (the photo shows a set of ten).
    sale: { mode: "buy", price: 22.5, unit: "each" },
    orderHint: { sizeLabel: "Straps needed", sizePlaceholder: "e.g. 10", showColour: false },
    featured: false,
    published: true,
    sourceNote: "Supplied by the business in chat on 2026-12-08 (product listing and photos). Price assumed incl. VAT and per strap.",
  },

  // ─── SAMPLE PLACEHOLDERS (unpublished) ──────────────────────────
  // Replace each with real details from the business, then set published: true.
  ...(
    [
      ["wcs-103", "corner-flashing", "Corner Flashing", "trims-flashings", "flashing"],
      ["wcs-104", "eaves-fillers", "Eaves Fillers", "fixings-accessories", "fixings"],
      ["wcs-105", "stitching-screws", "Stitching Screws", "fixings-accessories", "fixings"],
      ["wcs-106", "polycarbonate-rooflight-sheets", "Polycarbonate Rooflight Sheets", "polycarbonate-corrugated-sheeting", "polycarbonate"],
      ["wcs-107", "anti-condensation-roof-sheets", "Anti-Condensation Roof Sheets", "roof-cladding", "roof"],
      ["wcs-108", "timber-battens", "Timber Battens", "timber", "timber"],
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
      sale: { mode: "quote" },
      orderHint: { sizeLabel: "Sizes needed", sizePlaceholder: "", showColour: false },
      featured: false,
      published: false,
      sourceNote: "Sample placeholder. Not confirmed as a stocked product.",
    }),
  ),
];
