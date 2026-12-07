/**
 * Central image registry. Every photo on the site is referenced by key from here,
 * so swapping a stand-in for a real photo of the business is a one-line change:
 *
 *   1. Drop the new file into /public/images/photos/
 *   2. Change `src` (and `alt`, `width`, `height`) on the matching entry below
 *   3. Set `standIn: false` and remove the credit
 *
 * All current photos are stand-ins from Unsplash (free licence, https://unsplash.com/license),
 * stored locally. They are placeholders until the business supplies its own photography.
 */

export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position for art-directed crops. */
  focus?: string;
  standIn: boolean;
  credit?: { name: string; url: string };
};

const unsplash = (name: string, slug: string) => ({
  name,
  url: `https://unsplash.com/photos/${slug}`,
});

export const images = {
  heroRoof: {
    src: "/images/photos/roof-dark-profile.jpg",
    alt: "Charcoal profiled steel roof planes meeting at a ridge under a pale overcast sky",
    width: 2000,
    height: 1335,
    focus: "50% 60%",
    standIn: true,
    credit: unsplash("Ryunosuke Kikuno", "black-and-white-glass-building-Mu9uo42SXEY"),
  },
  agriSteelFrame: {
    src: "/images/photos/agri-steel-frame-shed.jpg",
    alt: "Open-sided steel-framed hay shed with a telehandler stacking square bales onto a trailer",
    width: 2000,
    height: 1333,
    focus: "50% 50%",
    standIn: true,
    credit: unsplash("Viktor Friesen", "forklift-loading-hay-bales-onto-a-trailer-in-a-barn-uTKmnBP7mR8"),
  },
  agriHayShed: {
    src: "/images/photos/agri-hay-shed.jpg",
    alt: "Hay shed with a corrugated roof sheltering round bales and a vintage grey tractor",
    width: 2000,
    height: 1071,
    focus: "50% 55%",
    standIn: true,
    credit: unsplash("Andy Carne", "a-building-with-a-wagon-in-front-of-it-_mg-KOhJrSI"),
  },
  agriRedRoof: {
    src: "/images/photos/agri-red-roof.jpg",
    alt: "Long agricultural building with a red profiled steel roof beside an open field",
    width: 2000,
    height: 1333,
    focus: "50% 70%",
    standIn: true,
    credit: unsplash("Valentin Gerardi", "red-metal-roof-before-mountain-peaks-qilXrfg1SY0"),
  },
  agriWhiteBarn: {
    src: "/images/photos/agri-white-barn.jpg",
    alt: "White clad barn with a grey steel roof on a grassy rise under a heavy grey sky",
    width: 2000,
    height: 1006,
    focus: "60% 50%",
    standIn: true,
    credit: unsplash("Roger Starnes Sr", "a-white-barn-sits-on-a-grassy-hill--qbPmSbU0-g"),
  },
  boxProfileSky: {
    src: "/images/photos/box-profile-sky.jpg",
    alt: "Box profile steel sheeting seen from below, its ribs running up into a clear blue sky",
    width: 2000,
    height: 1125,
    focus: "50% 80%",
    standIn: true,
    credit: unsplash("Beatriz Miller", "a-metal-roof-with-a-blue-sky-in-the-background-7d8ndIUV32U"),
  },
  corrugatedClose: {
    src: "/images/photos/corrugated-close.jpg",
    alt: "Close-up of galvanised corrugated sheeting with fixings along the top edge",
    width: 2000,
    height: 1333,
    focus: "50% 50%",
    standIn: true,
    credit: unsplash("Trina Power", "a-close-up-of-a-metal-wall-with-vertical-lines-nzaf4pvF480"),
  },
  corrugatedGreenWall: {
    src: "/images/photos/corrugated-green-wall.jpg",
    alt: "Green corrugated steel wall beside red brick, with a long afternoon shadow across it",
    width: 2000,
    height: 1333,
    focus: "60% 50%",
    standIn: true,
    credit: unsplash("Ries Bosch", "shadows-fall-on-different-colored-textured-walls-C43wA6_Biek"),
  },
  domesticBlackClad: {
    src: "/images/photos/domestic-black-clad-house.jpg",
    alt: "Single-storey black clad building with lit glazed doors on a lawn at the edge of woodland",
    width: 2000,
    height: 1333,
    focus: "50% 62%",
    standIn: true,
    credit: unsplash("Clay Banks", "a-small-black-house-with-a-lot-of-windows-6LSKem6Fkt4"),
  },
  fixingsScrews: {
    src: "/images/photos/fixings-screws.jpg",
    alt: "A heap of zinc-plated self-tapping screws",
    width: 2000,
    height: 1333,
    focus: "50% 50%",
    standIn: true,
    credit: unsplash("Simon Kadula", "a-pile-of-metal-screws-that-are-stacked-on-top-of-each-other-TnlsqwNhbCA"),
  },
  garageShed: {
    src: "/images/photos/garage-timber-shed.jpg",
    alt: "Two-door garage building with a pitched roof and weathervane",
    width: 2000,
    height: 1333,
    focus: "50% 55%",
    standIn: true,
    credit: unsplash("Tama Moni", "a-wooden-building-with-two-doors-and-a-steeple-MNRBofGVnb8"),
  },
  industrialSteel: {
    src: "/images/photos/industrial-steel-building.jpg",
    alt: "Tall steel-clad industrial unit with a roller shutter door and louvred vents",
    width: 2000,
    height: 1125,
    focus: "55% 50%",
    standIn: true,
    credit: unsplash("Esphera ArqEng", "modern-industrial-building-with-large-garage-door-fUy6kEyceUk"),
  },
  polycarbonateClear: {
    src: "/images/photos/polycarbonate-clear.jpg",
    alt: "Overlapping clear corrugated polycarbonate sheets with a cool green tint",
    width: 2000,
    height: 833,
    focus: "50% 50%",
    standIn: true,
    credit: unsplash("Abhishek Kumar", "abstract-teal-background-with-angled-lines-5RnoqVOHAH0"),
  },
  polycarbonateFoliage: {
    src: "/images/photos/polycarbonate-foliage.jpg",
    alt: "Translucent corrugated roof sheets seen from below, with light and leaves showing through",
    width: 2000,
    height: 1333,
    focus: "40% 50%",
    standIn: true,
    credit: unsplash("Squids Z", "green-foliage-against-a-corrugated-roof-and-sky-5KXl9QCar-0"),
  },
  shedWhiteCorrugated: {
    src: "/images/photos/shed-white-corrugated.jpg",
    alt: "Farm outbuilding clad in white corrugated sheeting with a corrugated roof, set in open grassland",
    width: 2000,
    height: 1349,
    focus: "50% 55%",
    standIn: true,
    credit: unsplash("Chantal D", "white-house-xnt3FtO5NmY"),
  },
  steelPurlins: {
    src: "/images/photos/steel-purlins.jpg",
    alt: "Galvanised steel sections bolted together against a pale sky",
    width: 2000,
    height: 1500,
    focus: "50% 40%",
    standIn: true,
    credit: unsplash("Brett Jordan", "white-and-brown-wooden-fence-under-blue-sky-during-daytime-RxRDv-9RK6M"),
  },
  timberStack: {
    src: "/images/photos/timber-stack.jpg",
    alt: "Stacked lengths of sawn construction timber",
    width: 2000,
    height: 1333,
    focus: "50% 50%",
    standIn: true,
    credit: unsplash("Patrick Robert Doyle", "a-pile-of-wood-sitting-next-to-each-other-yVRn-d6JGzo"),
  },
  trimsCladBuilding: {
    src: "/images/photos/trims-clad-building.jpg",
    alt: "Corrugated clad wall finished with folded steel trims along the roof edge and corners",
    width: 2000,
    height: 1261,
    focus: "50% 40%",
    standIn: true,
    credit: unsplash("Parsoa Khorsand", "white-and-brown-wooden-house-zOhbMjmRx9o"),
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
