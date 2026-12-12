# Midlands Agri & Roofing Store: brand identity

Built around the client's own logo ([`../logo/LOGO.png`](../logo/LOGO.png)). The PDF version of this guide is [`brand-guidelines.pdf`](brand-guidelines.pdf).

## 1. The logo

A gable roof over a ploughed field. The roof stands for the roofing and cladding side of the business, and the furrows running to the horizon stand for the agri side. Under it, **MIDLANDS** in heavy capitals and **AGRI & ROOFING STORE** in spaced capitals.

| Version | File | Use |
|---|---|---|
| Stacked (master) | `logo/logo-stacked-green.png`, `-white.png` | Square spaces: social profile pictures, signs, the van door, print |
| Horizontal | `logo/logo-horizontal-green.png`, `-white.png` | Wide, short spaces: the website header, email signatures, letterheads |
| Symbol | `logo/logo-symbol-green.png`, `-white.png` | Where the name is already shown, or there is no room: app icons, favicons, small phone headers, watermarks |

The horizontal version is the client's symbol placed beside the client's lettering. Neither part was redrawn.

**Colour versions.** Use the green logo on Stone, white or light photos. Use the white logo on Forest, Ink and dark photos. Nothing else: no black logo on colour, no green on Ink (1.78:1, it disappears), no other colours, gradients, outlines or shadows.

## 2. Clear space and minimum size

Keep a clear margin on every side equal to **x**, the height of the capitals in MIDLANDS. Nothing else (text, edges, other logos) goes inside it.

| Version | Smallest on screen | Smallest in print |
|---|---|---|
| Horizontal | 180 px wide | 45 mm wide |
| Stacked | 120 px wide | 30 mm wide |
| Symbol | 24 px | 8 mm |

Below these sizes AGRI & ROOFING STORE stops being readable; switch to the symbol.

**Don't:** stretch or squash it, rotate it, rearrange the parts, retype the name in another font, put it on a busy photo without a dark overlay, or put it in a box or badge.

## 3. Colour

The logo is one green. The palette keeps it that way: Forest does the brand work, and everything else is a warm neutral or a green-black.

| Name | Hex | RGB | CMYK (starting point) | Use |
|---|---|---|---|---|
| **Forest** | `#1D4A3C` | 29 74 60 | 61 0 19 71 | The logo green. Logo, main buttons, the enquiry block |
| **Sage** | `#455E56` | 69 94 86 | 27 0 9 63 | The logo's sub-line green. Secondary text and small accents |
| **Stone** | `#F7F6F1` | 247 246 241 | 0 0 2 3 | Page background. Warm off-white, not pure white |
| **Ink** | `#0D1A15` | 13 26 21 | 50 0 19 90 | Text, dark sections, footer. Green-black, not pure black |
| Stone 2 | `#EEEEE7` | 238 238 231 | 0 0 3 7 | Panels, alternate sections |
| Line | `#D2D4CB` | 210 212 203 | 1 0 4 17 | Hairlines and borders |
| Muted | `#555D56` | 85 93 86 | 9 0 8 64 | Secondary text |
| Forest bright | `#91CEA6` | 145 206 166 | 30 0 19 19 | Dark backgrounds only: focus rings, small markers |

Roughly: 60% Stone, 25% Ink, 15% Forest. WhatsApp green is used on WhatsApp buttons only, and brick red for form errors only.

CMYK figures are a straight conversion. Before printing signs or stationery in volume, get a printer's proof and match a Pantone to Forest.

**Contrast (WCAG):** Forest on Stone 9.25:1, Sage on Stone 6.49:1, Muted on Stone 6.29:1, Ink on Stone 16.5:1, Forest bright on Ink 9.85:1. All pass AA for body text; Forest and Ink pass AAA.

Machine-readable values: [`brand-colours.json`](brand-colours.json). Website tokens: `src/app/globals.css`.

## 4. Typography

One family: **Archivo** (Omnibus-Type, SIL Open Font License, free on Google Fonts). It is a variable font with a width axis, so one family covers heavy, wide headlines and plain body text.

| Role | Setting |
|---|---|
| Headlines | Weight 790, width 116, tracking −3%, tight leading. Echoes the heavy, wide capitals of MIDLANDS |
| Labels | Weight 620, width 110, uppercase, tracking 14%. Echoes the spaced AGRI & ROOFING STORE line |
| Body | Weight 400, width 100, 16 px / 1.6, lines no longer than about 70 characters |
| Prices and specs | Tabular figures so columns line up |

The logo lettering is artwork. Never retype the name in Archivo to stand in for the logo.

## 5. Graphic language

- **Profile edges.** Section boundaries are cut in the shape of a roof sheet seen end-on: a corrugated wave or a box-profile step.
- **The gable and furrows.** The symbol, large and faint (about 7% white on Forest), as a surface texture behind the enquiry block. Never cropped through the roof apex.
- **Profile drawings.** Thin single-line cross-sections of each sheet type, used as category marks and as the stand-in when a product has no photo.
- **Grid and hairlines.** A visible 12-column grid, 1 px rules, square photo corners and 2 px button corners. No rounded cards, no drop shadows on content.
- **Photography.** Real sheds, roofs and yards under natural, overcast light. No stock handshakes or hard hats. Darken photos under white text.

## 6. Voice

Plain, direct and practical, like the person behind the counter. Short sentences, real measurements, no hype.

- Say what it is and what it costs: "Box profile steel sheets for roofs and side walls, 1m wide."
- Tell people the next step: "Ring us and we will talk it through before you order."
- Don't invent claims, awards, guarantees or slogans. There is no tagline; the name does the work.

## 7. Files

| Folder | Contents |
|---|---|
| `brand/logo` | The client's `LOGO.png` and Canva PDF, plus transparent green and white PNGs: stacked, horizontal, symbol |
| `brand/guidelines` | This guide (PDF and Markdown) and `brand-colours.json` |
| `brand/mockups` | The identity on the website |
| `brand/archive/field-roof-concept` | The earlier Field & Roof concept kit (vector, not the final logo), kept for reference |

**Still needed:** a vector version of the logo (SVG, PDF, AI or EPS) for signs, vans, workwear and large print. The PNG is 1024 px, fine on screen, too small for print.
