import type { Category, CategorySlug } from "./types";

/**
 * Product categories, in display order.
 * Descriptions are written from the information on the business's current website.
 */
export const categories: Category[] = [
  {
    slug: "roof-cladding",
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
    name: "Corrugated Sheeting",
    shortName: "Corrugated",
    summary: "The classic wave profile for roofs and walls. Strong, economical and quick to fix.",
    intro:
      "Corrugated steel sheeting for roofing and wall cladding on agricultural, industrial and domestic buildings. A versatile, economical profile that suits large sheds as well as small outbuildings.",
    image: "corrugatedGreenWall",
    profile: "corrugated",
    order: 2,
  },
  {
    slug: "box-profile-sheeting",
    name: "Box Profile Sheeting",
    shortName: "Box profile",
    summary: "Crisp trapezoidal ribs for a clean, modern roof or wall.",
    intro:
      "Box profile sheeting gives a sharp, contemporary look on roofs and side walls. It is a popular choice for farm buildings, commercial units and modern domestic designs, and it is cut to length to order.",
    image: "boxProfileSky",
    profile: "box",
    order: 3,
  },
  {
    slug: "polycarbonate-corrugated-sheeting",
    name: "Polycarbonate Corrugated Sheeting",
    shortName: "Polycarbonate",
    summary: "Clear, lightweight sheets that bring daylight into the building.",
    intro:
      "Lightweight corrugated polycarbonate for greenhouses, pergolas, patios, carports and rooflights. It lets natural light through while standing up to knocks and the weather.",
    image: "polycarbonateFoliage",
    profile: "polycarbonate",
    order: 4,
  },
  {
    slug: "trims-flashings",
    name: "Trims & Flashings",
    shortName: "Trims & flashings",
    summary: "Ridges, corners and edges finished to match and keep the water out.",
    intro:
      "Trims and flashings finish a roof or wall neatly and stop water getting in at the ridge, corners, verges and openings. Made in styles and colours to match your sheeting.",
    image: "trimsCladBuilding",
    profile: "flashing",
    order: 5,
  },
  {
    slug: "fixings-accessories",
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
    slug: "z-purlins-timber",
    name: "Z Purlins & Timber",
    shortName: "Purlins & timber",
    summary: "Steel Z purlins and treated timber for the frame underneath.",
    intro:
      "Steel Z purlins give strong, straight support for roof and wall sheeting. We also supply treated construction timber for purlins, battens and general building work.",
    image: "steelPurlins",
    profile: "zpurlin",
    order: 7,
  },
];

export const categoryBySlug = Object.fromEntries(
  categories.map((c) => [c.slug, c]),
) as Record<CategorySlug, Category>;

export function getCategory(slug: string): Category | undefined {
  return categoryBySlug[slug as CategorySlug];
}
