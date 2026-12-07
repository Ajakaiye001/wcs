# Design system: Leinster Cladding & Agri Store

## Visual theme

**Lane:** Swiss technical catalogue meets agricultural steel. A strict, visible 12-column grid, hairline rules, cross-section drawings of each profile, and large documentary photography of roofs and sheds. The signature motif is the **profile edge**: section boundaries are cut in the shape of a sheet's cross-section (corrugated wave, box-profile trapezoid), the way a sheet looks end-on.

**Scene sentence:** a farmer in a Westmeath yard on a bright overcast afternoon, glare on the screen, checking a profile and a length before ringing. This forces a light theme with strong contrast, big type and one-tap ordering.

## Colour (OKLCH, Committed strategy)

The cobalt comes from the old WCS (Westmeath Cladding Supplies) logo and is pushed deeper and richer. It carries large surfaces (the order rail, the enquiry block) rather than being sprinkled as an accent. Neutrals are tinted toward the cobalt hue, like galvanised steel.

| Token | Value | Role |
|---|---|---|
| `paper` | `oklch(0.972 0.004 255)` | Page background |
| `paper-2` | `oklch(0.945 0.006 255)` | Panels, alternate sections |
| `line` | `oklch(0.86 0.008 255)` | Hairlines, borders |
| `muted` | `oklch(0.47 0.015 260)` | Secondary text (5.3:1 on paper) |
| `ink` | `oklch(0.19 0.018 262)` | Text, dark sections, footer |
| `cobalt` | `oklch(0.42 0.19 263)` | Brand surfaces, Call buttons (7:1 with white) |
| `cobalt-deep` | `oklch(0.33 0.16 264)` | Hover / pressed |
| `cobalt-bright` | `oklch(0.66 0.16 258)` | Focus rings and rules on dark |
| `whatsapp` | `oklch(0.77 0.19 150)` | WhatsApp buttons only, always with ink text |

## Typography

One family, chosen for voice: **Archivo** (Omnibus-Type), variable on weight and width.

- Display: width 112-118, weight 760-820, tracking -0.03em, leading 0.92. Feels like stamped steel plate lettering.
- Body: width 100, weight 400, 1rem/1.6, max 68ch.
- Labels: width 108, weight 600, 0.75rem, uppercase, tracking 0.14em.
- Figures: tabular numerals for specs, phone numbers and indices.

Fluid scale (`clamp`), ratio at least 1.25 between steps: display-xl, display-l, display-m, h3, body-l, body, small, label.

## Layout

- Container max 1440px; gutters `clamp(1.25rem, 3vw, 3rem)`.
- Section rhythm varies: hero, then a tight paper section, a dark section, an open product section, a drenched cobalt CTA, the ink footer.
- Media has square corners. Controls use a 2px radius. No rounded cards.

## Components

- **Buttons:** 52px tall (48 min on dense rows). Cobalt solid (Call), WhatsApp green with ink text, ink outline, and text-link with an arrow. Hover shifts tone and nudges the arrow 3px; focus is a 2px cobalt-bright ring offset 3px.
- **Profile glyphs:** single-stroke SVG cross-sections per category, used as category marks, dividers and as the product image fallback.
- **Placeholder tag:** dashed outline chip that reads "To confirm: ..." for any business detail the business has not supplied yet.

## Motion

Ease-out-quart/expo only. One orchestrated hero load (mask-rise headline, image settle, profile line draw). Scroll reveals are a 24px rise plus fade, run once. Shared-element view transition from product card image to product hero. Everything is disabled under `prefers-reduced-motion`.
