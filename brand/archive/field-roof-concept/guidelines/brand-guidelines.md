# Midlands Agri & Roofing Store: brand guidelines

The illustrated version is [brand-guidelines.pdf](brand-guidelines.pdf). This is the same content as plain text.

## 1. The logo

A shed gable whose wall is a ploughed field. The furrows run up to the ridge of the roof, the way field rows meet the horizon. One shape carries both halves of the business: the roof and cladding, and the land under it. The furrows also read as the ribs of a clad wall.

Construction: 256-unit grid, symbol 208 × 204 units, 30° roof pitch. Every furrow line points at the apex and stops 10 units under the eave, so the roof stays one solid band.

| Version | File | Use it for |
|---|---|---|
| Horizontal (primary) | `final/svg/midlands-horizontal-*.svg` | Website header, van sides, signs, letterheads, invoices |
| Stacked | `final/svg/midlands-stacked-*.svg` | Square spaces: social posts, packaging fronts, the back of a jacket |
| Symbol | `final/svg/midlands-symbol-*.svg` | Chest embroidery, stamps, labels, social avatars |
| Small-size symbol | `final/svg/midlands-symbol-small-*.svg` | Below 48 px or 12 mm: favicons, app icons, small embroidery |
| Wordmark | `final/svg/midlands-wordmark-*.svg` | Only where the symbol already appears on the same item |

Every version comes in `color` (green symbol, charcoal name), `black`, `white` and `green` (all forest green). The white versions have their furrows cut 1.5 units wider so they don't fill in when light-on-dark.

## 2. Clear space

Keep a clear zone of **x** on every side, where **x** is the height of the roof (eave to apex) at the size you are using. That is 29% of the symbol's height. Nothing else (text, edges, other logos) goes inside it.

## 3. Minimum size

| Version | Screen | Print |
|---|---|---|
| Horizontal | 200 px wide | 40 mm wide |
| Stacked | 150 px wide | 30 mm wide |
| Wordmark | 150 px wide | 30 mm wide |
| Symbol | 48 px | 12 mm |
| Small-size symbol | 16 px | 6 mm |

These keep "AGRI & ROOFING STORE" at least 6 px (1.2 mm) tall. Below them, use the symbol on its own. For embroidery, ask for a sew-out at the intended size before ordering in bulk.

## 4. Colour

| Name | HEX | RGB | CMYK (starting point) | Use |
|---|---|---|---|---|
| Forest green | `#183C2B` | 24 60 43 | 60 0 28 76 | Primary: symbol, vans, signs, uniforms, buttons |
| Charcoal | `#252B29` | 37 43 41 | 14 0 5 83 | The name in the full-colour logo, text, sign boards |
| Field off-white | `#F4F2EA` | 244 242 234 | 0 1 4 4 | Backgrounds; the logo on dark colours |
| Muted field green | `#71866A` | 113 134 106 | 16 0 21 47 | Support only: dividers, patterns, large graphics |

CMYK values are straight conversions from the screen colours, not print-matched. Ask the printer for a proof, and for a Pantone (spot colour) match for signs and vans, before the first big run. No Pantone references are given because none have been matched on a physical swatch.

Contrast (WCAG): forest green on white 12.2:1, on off-white 10.9:1; charcoal on off-white 12.9:1; muted green on white 3.95:1 (large graphics only, not small text). Forest green on charcoal is 1.2:1: never put the green logo on charcoal; use the white version.

Approved pairs: full colour on white or off-white · white on forest green · white on charcoal · black for one-colour print · all-green for one-colour print in the brand colour.

Machine-readable values: [brand-colours.json](brand-colours.json).

## 5. Typography

One family: **Archivo** (Omnibus-Type, SIL Open Font License 1.1, free for logo and commercial use; on Google Fonts). The website already uses it.

| Role | Setting |
|---|---|
| Logo name, MIDLANDS | Archivo, weight 850, width 125 (Expanded), tracking 0 |
| Logo sub-line, AGRI & ROOFING STORE | Archivo, weight 650, width 112, tracking +200 (0.2 em) |
| Headings | Archivo, weight 800, width 112–125 |
| Body | Archivo, weight 400–500, normal width |
| Fallback | Arial, Helvetica, sans-serif |

The logo lettering is converted to outlines, so the logo files work without the font installed. Never retype the name in place of the artwork.

## 6. Please don't

Stretch or squash it · rotate it · recolour it outside the palette · add shadows, outlines, gradients or effects · rearrange or resize its parts · retype the name in another font · place it on busy backgrounds without a solid panel behind it · use the muted green for the symbol · put the green logo on charcoal.

## 7. Files

| Folder | What it is | Use it for |
|---|---|---|
| `final/svg` | Vector masters (SVG), all versions | Website, sign makers, vinyl cutting, editing |
| `exports/pdf` | Vector PDFs (RGB) of the horizontal, stacked and symbol versions | Printers, van and sign makers who ask for PDF |
| `exports/png` | Transparent PNGs | Word, email signatures, social posts |
| `exports/web-icons` | `favicon.ico`, `favicon.svg` (switches to off-white in dark mode), app icons, `site.webmanifest` | The website |
| `mockups` | The logo on a van, sign, jacket, website and card | Showing people, not printing |

Never enlarge a PNG for a sign or van: send the SVG or PDF.

## 8. Before printing in volume

- Get a professional trademark search before registering the logo or printing in volume. These guidelines don't confirm it is free to register.
- Ask printers for a colour proof and a Pantone match.
- Cutters, plotters and embroidery software are happiest with single merged outlines; the SVG masters are already merged paths with no strokes, masks or embedded images.
