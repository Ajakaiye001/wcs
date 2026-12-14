# Midlands Agri & Roofing Store: website

The website for Midlands Agri & Roofing Store, a roof cladding and sheeting supplier in Athlone, Co. Westmeath.

The site was first built under the name Westmeath Cladding Supplies (WCS). Its domain and email address still use that name until the new ones are confirmed, and the repository and some internal identifiers (`container-wcs`, product ids `wcs-001`) keep it too. Those are never shown to visitors.

It is a shop first. The range is split into **four shops** (Cladding & Roofing, Timber & Purlins, LED Lighting, Agri Store), and every product is sold one of two ways:

- **Buy online:** smaller, fixed-price items go in the basket and are paid by card through **Stripe Checkout**.
- **Request a quote:** sheeting, made-to-order and bulk items go on a quote list. The customer sends the list on WhatsApp or by email and the business replies with a price.

One basket holds both kinds. There are no customer accounts.

> **Before launch:** much of the business information is provisional, copied from the current public website. Work through [CLIENT-CHECKLIST.md](CLIENT-CHECKLIST.md) with the business first.

---

## Contents

1. [What's included](#whats-included)
2. [Running the site](#running-the-site)
3. [Changing the phone number, WhatsApp number or email](#changing-the-phone-number-whatsapp-number-or-email)
4. [Updating products](#updating-products)
5. [Online payments (Stripe)](#online-payments-stripe)
6. [Replacing photos, the logo and icons](#replacing-photos-the-logo-and-icons)
7. [The enquiry form](#the-enquiry-form)
8. [SEO](#seo)
9. [Deploying](#deploying)
10. [What was tested](#what-was-tested)
11. [Known issues and next steps](#known-issues-and-next-steps)
12. [Photo credits](#photo-credits)

---

## What's included

**Pages**

| Route | What it does |
| --- | --- |
| `/` | Hero, the four shops, featured products (buy-online items first), why Midlands Agri & Roofing, applications, quote CTA |
| `/shop` | The four shops |
| `/shop/[shop]` | One shop: banner, category chips, instant search, product grid with prices and add buttons |
| `/shop/[shop]/[category]` | A category inside a shop. Only exists in shops with more than one category (today: Cladding & Roofing, Timber & Purlins) |
| `/shop/[shop]/[product]` | Product detail: photo, description, specification, then either price + "Add to basket" or "Add to quote" |
| `/basket` | The basket: pay-online section (Stripe) and quote-request section (WhatsApp or email). `noindex` |
| `/checkout/success` | Shown after Stripe. Checks the payment with Stripe before saying it is paid |
| `/api/checkout` | Creates the Stripe Checkout session (server only) |
| `/about` | Who the business is, the trade, who they supply, where they are |
| `/contact` | Phone, WhatsApp, email, location, opening hours, enquiry form |
| `/sitemap.xml`, `/robots.txt` | Generated from the shop and product data |
| 404 | Custom "page not found" with routes back into the catalogue |

**Ordering**

- **Basket** in the header with a live item count. It is stored in the browser (localStorage), survives reloads and stays in step across tabs.
- Product cards show the price ("€30.00 per 16ft length · incl. VAT") or "Price on quote", with a one-click **Add to basket** / **Add to quote** button. Buy items with options (e.g. sizes at different prices) link to the product page to choose.
- If online payment is not switched on yet (no Stripe key), "Checkout securely" falls back to **Send order on WhatsApp** with the basket written out, plus a call button.
- Old `/products/...` URLs redirect permanently (308) to their new `/shop/...` address.
- Call and WhatsApp buttons in the header, on every product page and in the footer.
- On phones, a fixed **Call / WhatsApp bar** at the bottom of the screen. The page reserves space for it, so it never covers content.
- On desktop, a floating WhatsApp button (on the homepage it appears once you scroll past the hero).
- WhatsApp links use `https://wa.me/<number>?text=<message>`, which opens the WhatsApp app on phones and WhatsApp Web or Desktop on computers.
- The standard message is: *"Hello Midlands Agri & Roofing, I'm interested in [Product Name]. Could you provide more information and pricing?"* The quote request in the basket lists every quote item with its lengths, quantity and colour, plus the customer's name, phone or email and delivery town.

**Catalogue**

- Search matches product names, descriptions, uses, categories and specs. It updates as you type, with no page reload, and the search text stays as you switch category.
- If a search finds nothing in the current category but finds matches elsewhere, it says so and links to them.
- If nothing matches at all, an "Ask on WhatsApp" button sends *"Hello Midlands Agri & Roofing, do you supply [search]? I couldn't find it on the website."*
- Category filters are real links (`/shop/cladding-roofing/box-profile-sheeting`), so each category can be shared and indexed.

**Design**

- A light, technical-catalogue look in the logo's forest green on warm stone, with green-black dark sections and Archivo as the single typeface (see `brand/guidelines`).
- The recurring motif is the **profile edge**: section boundaries and dividers are cut like a corrugated or box-profile sheet seen end-on, and each product type has a drawn cross-section.
- Products without a photo show a labelled cross-section drawing ("Photo to follow") instead of a broken or fake image.
- Motion is limited to reveals on scroll, the headline rising in, and a shared-element transition when a product card opens its page. Everything respects the "reduce motion" setting.

**Accessibility**

- Skip link, visible focus rings, semantic headings (one `h1` per page) and labelled landmarks.
- The mobile menu is a native modal dialog: focus moves into it, Escape closes it and focus returns to the Menu button.
- Form fields have labels, hints and inline errors linked to their fields, plus an error summary that receives focus.
- Colour contrast targets WCAG 2.2 AA.

**Privacy**

- No analytics, tracking or marketing cookies are installed, so no cookie banner is needed. If analytics are added later, a consent banner must be added with them.

---

## Running the site

You need Node.js 20 or newer.

```bash
npm install
npm run dev          # development server on http://localhost:3000
npm run build        # production build
npm run start        # serve the production build
npm run lint         # ESLint
```

Built with Next.js 16 (App Router, Turbopack, Cache Components), React 19, TypeScript, Tailwind CSS v4 and Lucide icons.

> **Note:** don't run `npm run build` while `npm run dev` is running. Both write to `.next/`. Stop the dev server first, and delete `.next` if you see odd errors.

**Environment variables** (optional; copy into `.env.local`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | The live domain. Used for canonical URLs, the sitemap and social previews. Defaults to the old `https://westmeathcladdingsupplies.ie` until the domain for the new name is confirmed, so **set this when deploying**. |
| `STRIPE_SECRET_KEY` | Turns on online card payment. Use a **test** key (`sk_test_...`) until launch. See [Online payments](#online-payments-stripe). **Server only: never prefix it with `NEXT_PUBLIC_` and never commit it.** |
| `NEXT_PUBLIC_SHOW_DRAFT_PRODUCTS` | Set to `true` to show the unpublished sample products while reviewing the catalogue with the business. **Never set this in production.** |

### Project structure

```
src/
  config/site.ts        ← ALL business details: phone, WhatsApp, email, address, hours, claims
  config/images.ts      ← every photo: file, alt text, crop, credit
  data/products.ts      ← the product catalogue, with prices (buy) or quote
  data/shops.ts         ← the four shops: name, intro, SEO title/description, photo
  data/categories.ts    ← categories, each belonging to one shop
  lib/catalogue.ts      ← lookups, prices, URLs
  lib/basket.ts         ← the basket (browser storage)
  lib/contact.ts        ← builds tel:, mailto: and WhatsApp links and messages
  app/                  ← pages (home, shop, basket, checkout, about, contact, 404, sitemap, robots)
  app/api/checkout/     ← creates the Stripe payment page
  components/           ← UI, grouped by area (home, products, basket, contact, layout, ui)
public/images/photos/   ← stand-in photos (Unsplash)
public/images/products/ ← product photos supplied by the business
public/images/og/       ← the default social sharing image
```

---

## Changing the business name

Set `name` (full name: titles, footer, search data) and `shortName` (button labels, WhatsApp greetings, the page-title suffix) at the top of [`src/config/site.ts`](src/config/site.ts). Every page, message and piece of search data reads from there.

Three things show the name as artwork rather than text, so they need changing by hand:

- the logo images in [`public/brand/`](public/brand), made from the client's `brand/logo/LOGO.png` (a new name needs new logo artwork);
- the large faint word at the foot of [`src/components/layout/SiteFooter.tsx`](src/components/layout/SiteFooter.tsx) (its font size is divided by the word's width in ems, so adjust that number for a different word);
- the sharing image `public/images/og/og-default.jpg`.

---

## Changing the phone number, WhatsApp number or email

Everything lives in **one file**: [`src/config/site.ts`](src/config/site.ts). No contact detail is typed anywhere else, so one edit updates the header, footer, buttons, mobile bar, WhatsApp links, the contact page and the search-engine data.

```ts
contact: {
  phoneDisplay: "085 761 7871",        // how the number is shown to people
  phoneInternational: "+353 85 761 7871",
  phoneE164: "+353857617871",          // used in tel: links: + then digits, no spaces
  whatsappNumber: "353851176774",      // digits only, country code first, no + and no leading 0
  whatsappDisplay: "085 117 6774",     // how the WhatsApp number is shown
  email: "info@westmeathcladdingsupplies.ie",
  confirmed: false,                     // set to true once the business confirms
},
```

**WhatsApp number format:** take the mobile number, drop the leading `0` and put `353` in front. `085 117 6774` becomes `353851176774`. The business uses a separate WhatsApp number from the phone number for calls, so change `whatsappNumber` and `whatsappDisplay` together.

In the same file:

- **Address and Eircode:** set `location.streetAddress` and `location.eircode`. The "To confirm" placeholders disappear and a "Get directions" link appears on the contact page.
- **Map position:** set `location.geo` to the yard's exact coordinates and `precise: true`.
- **Opening hours:** set `openingHours`, e.g. `[{ days: "Mon to Fri", hours: "8:00 to 17:30" }, { days: "Sat", hours: "9:00 to 13:00" }]`.
- **Social links:** `social.facebook`, `social.instagram`.
- **Business claims:** each claim taken from the current website (cut to order, nationwide delivery, British and Swedish steel, 40+ years) has a `show` switch. Set `show: false` to remove that claim everywhere it appears.

The default social sharing image (`public/images/og/og-default.jpg`) contains no phone number, so it doesn't need changing when the number does.

---

## Updating products

Products are in [`src/data/products.ts`](src/data/products.ts). Each product is one record:

```ts
{
  id: "wcs-001",                         // unique, never reused
  slug: "coated-box-profile-sheeting",   // the URL: /shop/<shop>/<slug>
  name: "Coated Box Profile Sheeting",
  category: "box-profile-sheeting",      // a category slug; the category decides the shop
  summary: "One sentence for cards and search results.",
  description: "Paragraph one.\n\nParagraph two.",   // blank line = new paragraph
  uses: ["Farm sheds and cattle houses", "Garages and workshops"],
  image: "boxProfileSky",                // a key from src/config/images.ts, or null for the drawing
  gallery: ["industrialSteel"],          // extra photos (keys), can be empty
  profile: "box",                        // cross-section drawing: roof, corrugated, box, polycarbonate,
                                         // flashing, fixings, sealant, zpurlin, timber, led, agri
  specifications: [{ label: "Thickness", value: "0.6mm", confirmed: false }],
  availableSizes: ["8ft", "10ft", "12ft"],
  sizeNote: "Cut to order. Other lengths on request.",
  availableColours: [],                  // e.g. ["Juniper green", "Anthracite"], once confirmed
  colourNote: "Wide range of colours. Ask us for the current colour chart.",
  sale: { mode: "quote" },               // or { mode: "buy", price: 30, unit: "per 16ft length" }
  inStock: true,                         // optional; false shows "Out of stock" and blocks checkout
  orderHint: { sizeLabel: "Lengths needed", sizePlaceholder: "e.g. 6 × 12ft", showColour: true },
  featured: true,                        // the first four featured products show on the homepage
  published: true,                       // false hides it everywhere (and from the sitemap)
  sourceNote: "Where this information came from.",
}
```

**To add a product:** copy a record, give it a new `id` and `slug`, set its `category`, and fill in only what the business has confirmed. It appears in the catalogue, its category, search, the sitemap and related products automatically. The catalogue handles 30+ products without changes.

**To hide a product:** set `published: false`.

**Buy or quote:** every product has a `sale`:

```ts
// Sold online at a fixed price. Euro, INCLUDING VAT.
sale: { mode: "buy", price: 30, unit: "per 16ft length" }

// Sold online with options. One option group may carry prices (choices without a price use the main price);
// other groups, like colour, just add a choice. The customer must pick one of each.
sale: { mode: "buy", price: 24, unit: "per sheet", options: [
  { label: "Length", choices: [{ value: "8ft × 1m", price: 24 }, { value: "10ft × 1m", price: 30 }] },
  { label: "Colour", choices: [{ value: "Cream" }, { value: "Mushroom" }] },
] }

// Priced to the job. Optional guide price shows as "From €X":
sale: { mode: "quote" }
sale: { mode: "quote", guidePrice: { from: 12, unit: "per metre" } }
```

Only enter prices the business has supplied. Never an estimate. The checkout always reads prices from this file on the server, so a price change takes effect on the next deploy and a customer cannot change what they pay.

**Specs:** only enter values the business has supplied. Every product page notes that customers should confirm sizes, gauge and finish when ordering.

**Sample records:** the records with ids `wcs-101` to `wcs-108` are unpublished placeholders (ridge flashing, barge flashing, stitching screws and so on), clearly marked "SAMPLE RECORD". Fill them in and set `published: true`, or delete them.

**Categories** are in [`src/data/categories.ts`](src/data/categories.ts) (shop, name, short name, summary, intro, photo, cross-section, order). **Shops** are in [`src/data/shops.ts`](src/data/shops.ts); each shop's `seoTitle` and `seoDescription` are its search-result title and snippet, so word them the way customers search.

---

## Online payments (Stripe)

Online payment uses **Stripe Checkout**: the customer is sent to a Stripe-hosted payment page, so card details never touch this website. There is no Stripe package to install; the site calls Stripe's API directly.

**Until a key is set, nothing is charged:** "Checkout securely" says online payment isn't switched on yet and offers WhatsApp or a call instead.

**To switch it on (test mode first):**

1. The business creates a Stripe account at stripe.com (this needs their details and bank account; we have not created one).
2. In the Stripe dashboard, turn on **Test mode**, go to Developers → API keys, and copy the **secret key** (`sk_test_...`).
3. Put it in `.env.local` as `STRIPE_SECRET_KEY=sk_test_...` and restart the site.
4. Pay with Stripe's test card `4242 4242 4242 4242`, any future expiry date and any CVC. You should land on `/checkout/success` with "Your order is paid", and the payment appears in the Stripe dashboard under Test mode.
5. When the business is ready to take real payments, set the **live** key (`sk_live_...`) in the hosting provider's environment variables (Vercel → Settings → Environment Variables). Live keys are refused outside a production build, so a developer cannot take a real payment by accident.

**What the checkout does:**

- Rebuilds every line from `products.ts` on the server (unknown, quote-only or out-of-stock items are rejected and the customer is asked to check the basket).
- Collects billing address, delivery address (Ireland) and phone number.
- Delivery: if `site.shop.deliveryFlatRate` in `site.ts` is set (e.g. `25`), that charge is added at checkout. While it is `null`, Stripe shows "We will contact you to arrange delivery or collection." **Confirm delivery charges with the business before setting this.**
- The success page asks Stripe whether the session was actually paid before saying so, then empties the paid part of the basket. Quote items stay.

**Orders and receipts:** paid orders appear in the Stripe dashboard (Payments). Turn on **email receipts to customers** and **email notifications for successful payments** in Stripe's settings, so the business hears about each order. The website stores nothing itself.

**Before taking live payments** the business should have terms of sale, a returns/refund policy and a privacy notice on the site. Those are their documents to write; we have not invented any.

---

## Replacing photos, the logo and icons

### Photos

Product photos supplied by the business are in `public/images/products/` (converted to JPEG, max 2000px wide, screenshot bars cropped off). The remaining photos are **stand-ins** from Unsplash (free licence), stored locally in `public/images/photos/`, still used for the hero, about page and a few older products. Nothing is hotlinked. Replace stand-ins as more of the business's photography arrives:

1. Put the new photo in `public/images/photos/`. Landscape, at least 2000px wide, JPEG.
2. In [`src/config/images.ts`](src/config/images.ts), update that entry's `src`, `alt`, `width` and `height`, and adjust `focus` (the crop point, e.g. `"50% 60%"`) if needed.
3. Set `standIn: false` and remove the `credit`.

Next.js resizes and serves modern formats automatically, so there's no need to make several sizes.

### Logo

The site uses the client's own logo artwork, [`brand/logo/LOGO.png`](brand/logo/LOGO.png) (stacked, green on white, 1024 × 1024). Transparent versions cut from it are in [`public/brand/`](public/brand): `logo-horizontal-*`, `logo-stacked-*` and `logo-symbol-*`, each in `green` (light backgrounds) and `white` (dark backgrounds). The horizontal version places the client's symbol beside their lettering so it fits the header.

[`src/components/brand/Wordmark.tsx`](src/components/brand/Wordmark.tsx) shows it: `tone="color"` for the green version, the default `tone="light"` for white. The header, mobile menu and footer use it; below 360 px the header shows the symbol alone.

The logo is a raster image (PNG), so it's sharp on screens at these sizes but not suitable for signs, vans or embroidery. For those, it needs redrawing as vector artwork (SVG/PDF). The brand identity built on it (colours, type, logo rules, voice) is in [`brand/guidelines`](brand/guidelines/brand-guidelines.md). The earlier vector kit in `brand/archive/field-roof-concept` is the concept it was based on, not this exact artwork.

### Icons and the sharing image

- `src/app/icon.png`, `src/app/favicon.ico`, `src/app/apple-icon.png`: the client's symbol in white on a forest-green tile, made from `brand/logo/LOGO.png`. At 16 px its seven furrows blur together; a simplified vector version would read better in browser tabs.
- `public/images/og/og-default.jpg` (1200 × 630): the image shown when the site is shared on WhatsApp, Facebook, LinkedIn and so on. Product and category pages use their own photo instead. It carries the real logo; regenerate it when real photography replaces the stand-in hero photo.

---

## The enquiry form

The site has **no email service or server-side storage**, so the contact form doesn't pretend to "send". When the customer presses **Send on WhatsApp**:

1. The form checks the details: a name, a phone number or email, and something about the job.
2. It opens WhatsApp in a new tab with the enquiry already written out.
3. The page says plainly that **nothing is sent until they press send in WhatsApp**. If the browser blocks the new tab, it shows a direct link instead.

**Send by email instead** opens the customer's email app with the same enquiry addressed to the business.

Nothing typed into the form is stored or sent anywhere by the website.

**To add real form delivery later** (e.g. an email service such as Resend or Postmark, or a form backend), add a server action that sends the enquiry, switch `enquiryMode` in `site.ts`, and only show a success message once delivery is confirmed. This needs WCS's approval and an account with the chosen service.

---

## SEO

- Unique titles and descriptions on every page, canonical URLs, Open Graph and Twitter cards.
- `LocalBusiness` (HomeAndConstructionBusiness) structured data on every page, built from `site.ts`. Opening hours, street address and exact coordinates are added automatically once they're filled in.
- Breadcrumb structured data on shop, category, product, about and contact pages.
- `Product` structured data on every product page. Buy-online products include an `Offer` with the price in EUR, so they can show a price in Google results; quote products carry no price.
- `ItemList` structured data on shop and category pages.
- Each shop has its own written search title and description (`src/data/shops.ts`).
- `sitemap.xml` lists the shops, categories and published products only. `robots.txt` points to it.
- Unpublished products and the basket are `noindex`.
- Descriptive URLs: `/shop/timber-purlins/timber-purlins-6x3-16ft`. Old `/products/...` URLs redirect permanently.

After launch: add the site to Google Search Console and submit `https://<domain>/sitemap.xml`, and make sure the Google Business Profile uses the same name, address and phone number as `site.ts`.

---

## Deploying

The pages are static apart from on-demand image resizing, the checkout API and the payment-confirmation page, so it runs on any Node host. The simplest option is **Vercel**:

1. Push the repository to GitHub (or GitLab or Bitbucket).
2. Import it at vercel.com. The framework is detected automatically.
3. Set `NEXT_PUBLIC_SITE_URL` to the live domain, and `STRIPE_SECRET_KEY` when payments are approved.
4. Point the domain's DNS at Vercel and add the domain in the project settings.

Any host that runs `npm run build` and `npm run start` (Node 20+) also works.

> **Not done:** nothing has been deployed, and no domain, hosting or paid service has been set up. That needs the business's authorisation.

---

## What was tested

Checked against the production build (`npm run build` then `npm run start`):

- **Build:** compiles with no errors or warnings. TypeScript and ESLint are clean. All 36 routes prerender, including every category and product page.
- **Every sitemap URL at 390px and 1440px:** loads, exactly one `h1`, no horizontal scrolling, no images missing alt text, no broken images, no console errors.
- **Layouts:** checked visually at 375/390, 768, 1024 and 1440px for home, catalogue, product, about, contact and 404.
- **Navigation:** home to products to category to product and back, all client-side, with the shared-element photo transition.
- **Search:** filters as you type, keeps the query across categories, offers matches in other categories, and the empty state builds the right WhatsApp message.
- **Product order builder:** the message preview and the WhatsApp link update with lengths, quantity, colour and delivery; the header, floating and mobile-bar WhatsApp buttons carry the same product message.
- **Enquiry form:** empty submit (error summary gets focus, fields marked invalid), errors clear as they're fixed, correct WhatsApp message, blocked-popup fallback link, invalid email, email route.
- **Keyboard:** skip link, focus rings on every stop, mobile menu (opens, traps focus, Escape closes and returns focus, links navigate and close it).
- **Metadata:** titles, canonicals, Open Graph images, sitemap, robots, icons and 404 status codes.
- **Performance** (lab, throttled "slow 4G" plus 4× CPU on a phone profile): LCP about 1.6 to 2.1s, CLS at most 0.03, about 370 to 560 KB per page.

**Shop (December 2026 restructure):** production build of 40 routes, ESLint and TypeScript clean. Old URLs return 308 to the right new pages. Checkout API: empty basket 400, quote-only item 409, valid basket 503 "not switched on" (no key). Product page shows €30.00 with a matching `Offer` in its structured data. Add 3 to basket gives "Basket, 3 items" and a €90.00 total. The WhatsApp order fallback and the quote request (errors on empty submit, correct message) work, and the basket survives a reload. No horizontal scrolling at 360, 390 and 1440px.

**Not tested:** a real Stripe payment (needs the business's test key), real phones (the WhatsApp and `tel:` hand-offs were checked as links, not on a handset), screen readers other than through the accessibility tree, and Safari/Firefox (testing was in Chromium).

---

## Known issues and next steps

- **Business details are provisional.** See [CLIENT-CHECKLIST.md](CLIENT-CHECKLIST.md). Gaps are marked on the site with dashed "To confirm" labels; search the code for `<ToConfirm` to find them all.
- **Some photos are still stand-ins** (hero, about page, older products) and some aren't Irish scenes (the roof-cladding category photo has mountains in the background). Replace them with the business's own photos of their sheets, yard and finished jobs.
- **Product range is growing:** 21 published products (14 supplied by the business on 8 December 2026, with its own photos in `public/images/products/`), plus 6 unpublished samples. Open questions on prices and specs are in CLIENT-CHECKLIST.md.
- **Online payment is off** until a Stripe key is added, and delivery charges are not set.
- **No form delivery service:** enquiries go through WhatsApp or the customer's email app.
- **No map embed:** deliberately left out until the exact yard location is confirmed.
- Test on real iPhone and Android devices before launch, especially the WhatsApp hand-off.

---

## Photo credits

Photos in `public/images/products/` were supplied by the business. All other photographs are from [Unsplash](https://unsplash.com) under the [Unsplash Licence](https://unsplash.com/license) and are stored locally as stand-ins. Credits are also recorded against each image in `src/config/images.ts`.

| Used for | Photographer |
| --- | --- |
| Homepage hero (dark roof) | Ryunosuke Kikuno |
| Why Midlands Agri & Roofing (hay shed with telehandler) | Viktor Friesen |
| Agricultural buildings (hay shed and tractor) | Andy Carne |
| Roof cladding (red roof) | Valentin Gerardi |
| About hero (white barn) | Roger Starnes Sr |
| Box profile | Beatriz Miller |
| Corrugated close-up | Trina Power |
| Green corrugated wall | Ries Bosch |
| Black clad house | Clay Banks |
| Screws | Simon Kadula |
| Garage | Tama Moni |
| Industrial unit | Esphera ArqEng |
| Clear polycarbonate | Abhishek Kumar |
| Polycarbonate with foliage | Squids Z |
| White corrugated outbuilding | Chantal D |
| Steel sections | Brett Jordan |
| Timber stack | Patrick Robert Doyle |
| Trims on clad building | Parsoa Khorsand |
