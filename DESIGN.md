# Design system: Midlands Agri & Roofing Store

## Visual theme

**Lane:** Swiss technical catalogue meets agricultural steel. A strict, visible 12-column grid, hairline rules, cross-section drawings of each profile, and large documentary photography of roofs and sheds. The signature motif is the **profile edge**: section boundaries are cut in the shape of a sheet's cross-section (corrugated wave, box-profile trapezoid), the way a sheet looks end-on.

**Scene sentence:** a farmer in a Westmeath yard on a bright overcast afternoon, glare on the screen, checking a profile and a length before ringing. This forces a light theme with strong contrast, big type and one-tap ordering.

## Colour (OKLCH, Committed strategy)

The palette comes from the client's logo (`brand/logo/LOGO.png`), which is a single green. **Forest** is that green exactly (#1D4A3C) and carries large surfaces (the enquiry block, primary buttons, the order rail) rather than being sprinkled as an accent. **Sage** is the logo's lighter sub-line green. Light neutrals are a warm stone; darks are green-black, so the green reads as the only colour. Full rules: `brand/guidelines/brand-guidelines.md`.

| Token | Value | Role |
|---|---|---|
| `paper` | `oklch(0.973 0.007 100)` #F7F6F1 | Page background (Stone) |
| `paper-2` | `oklch(0.948 0.009 105)` | Panels, alternate sections |
| `line` | `oklch(0.865 0.011 115)` | Hairlines, borders |
| `muted` | `oklch(0.47 0.016 150)` | Secondary text (6.3:1 on paper) |
| `ink` | `oklch(0.205 0.022 165)` #0D1A15 | Text, dark sections, footer |
| `forest` | `oklch(0.373 0.056 170)` #1D4A3C | Brand surfaces, primary buttons (9.25:1 with paper) |
| `forest-deep` | `oklch(0.305 0.048 170)` | Hover / pressed |
| `forest-bright` | `oklch(0.8 0.085 155)` | Focus rings, markers and rules on dark (9.85:1 on ink) |
| `forest-wash` | `oklch(0.94 0.022 160)` | Confirmation message background |
| `sage` | `oklch(0.46 0.033 172)` #455E56 | Secondary accents on light (6.5:1 on paper) |
| `whatsapp` | `oklch(0.77 0.19 150)` | WhatsApp buttons only, always with ink text |

Never put forest on ink (1.78:1).

## Typography

One family, chosen for voice: **Archivo** (Omnibus-Type), variable on weight and width.

- Display: width 112-118, weight 760-820, tracking -0.03em, leading 0.92. Feels like stamped steel plate lettering.
- Body: width 100, weight 400, 1rem/1.6, max 68ch.
- Labels: width 108, weight 600, 0.75rem, uppercase, tracking 0.14em.
- Figures: tabular numerals for specs, phone numbers and indices.

Fluid scale (`clamp`), ratio at least 1.25 between steps: display-xl, display-l, display-m, h3, body-l, body, small, label.

## Layout

- Container max 1440px; gutters `clamp(1.25rem, 3vw, 3rem)`.
- Section rhythm varies: hero, then a tight paper section, a dark section, an open product section, a drenched forest CTA with the logo symbol as a faint watermark, the ink footer.
- Media has square corners. Controls use a 2px radius. No rounded cards.

## Components

- **Buttons:** 52px tall (48 min on dense rows). Forest solid (Call), WhatsApp green with ink text, ink outline, and text-link with an arrow. Hover shifts tone and nudges the arrow 3px; focus is a 2px forest-bright ring offset 3px.
- **Profile glyphs:** single-stroke SVG cross-sections per category, used as category marks, dividers and as the product image fallback.
- **Placeholder tag:** dashed outline chip that reads "To confirm: ..." for any business detail the business has not supplied yet.

## Motion

Ease-out-quart/expo only. One orchestrated hero load (mask-rise headline, image settle, profile line draw). Scroll reveals are a 24px rise plus fade, run once. Shared-element view transition from product card image to product hero. Everything is disabled under `prefers-reduced-motion`.
