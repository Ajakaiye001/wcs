# Leinster Cladding & Agri Store: website

The website for Leinster Cladding & Agri Store, a roof cladding and sheeting supplier in Athlone, Co. Westmeath.

The site was first built under the name Westmeath Cladding Supplies (WCS). Its domain and email address still use that name until the new ones are confirmed, and the repository and some internal identifiers (`container-wcs`, product ids `wcs-001`) keep it too. Those are never shown to visitors.

There is no cart, checkout, account or payment. Customers find a product, then **call** or **WhatsApp** the business to order. Every product page builds a ready-to-send WhatsApp message that names the product, with the customer's lengths, quantity, colour and delivery town if they add them.

> **Before launch:** much of the business information is provisional, copied from the current public website. Work through [CLIENT-CHECKLIST.md](CLIENT-CHECKLIST.md) with the business first.

---

## Contents

1. [What's included](#whats-included)
2. [Running the site](#running-the-site)
3. [Changing the phone number, WhatsApp number or email](#changing-the-phone-number-whatsapp-number-or-email)
4. [Updating products](#updating-products)
5. [Replacing photos, the logo and icons](#replacing-photos-the-logo-and-icons)
6. [The enquiry form](#the-enquiry-form)
7. [SEO](#seo)
8. [Deploying](#deploying)
9. [What was tested](#what-was-tested)
10. [Known issues and next steps](#known-issues-and-next-steps)
11. [Photo credits](#photo-credits)

---

## What's included

**Pages**

| Route | What it does |
| --- | --- |
| `/` | Hero, the seven product categories, why Leinster Cladding, featured products, applications by building type, call/WhatsApp CTA |
| `/products` | Full catalogue with instant search and category filters |
| `/products/[category]` | One page per category (seven), each with its own URL and metadata |
| `/products/[category]/[product]` | Product detail: photo, description, specification, lengths, colours, order builder, related products |
| `/about` | Who the business is, the trade, who they supply, where they are |
| `/contact` | Phone, WhatsApp, email, location, opening hours, enquiry form |
| `/sitemap.xml`, `/robots.txt` | Generated from the product data |
| 404 | Custom "page not found" with routes back into the catalogue |

**Ordering**

- Call and WhatsApp buttons in the header, on every product card, on every product page and in the footer.
- On phones, a fixed **Call / WhatsApp bar** at the bottom of the screen. The page reserves space for it, so it never covers content.
- On desktop, a floating WhatsApp button (on the homepage it appears once you scroll past the hero).
- WhatsApp links use `https://wa.me/<number>?text=<message>`, which opens the WhatsApp app on phones and WhatsApp Web or Desktop on computers.
- The standard message is: *"Hello Leinster Cladding, I'm interested in [Product Name]. Could you provide more information and pricing?"* The product page's order builder adds size/lengths, quantity, colour and delivery town, and shows the message before it is sent. The header, floating button and mobile bar all send the same product message while you are on that product's page.

**Catalogue**

- Search matches product names, descriptions, uses, categories and specs. It updates as you type, with no page reload, and the search text stays as you switch category.
- If a search finds nothing in the current category but finds matches elsewhere, it says so and links to them.
- If nothing matches at all, an "Ask on WhatsApp" button sends *"Hello Leinster Cladding, do you supply [search]? I couldn't find it on the website."*
- Category filters are real links (`/products/box-profile-sheeting`), so each category can be shared and indexed.

**Design**

- A light, technical-catalogue look built on a deep cobalt blue (taken from the old WCS logo), with Archivo as the single typeface.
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
| `NEXT_PUBLIC_SHOW_DRAFT_PRODUCTS` | Set to `true` to show the unpublished sample products while reviewing the catalogue with the business. **Never set this in production.** |

### Project structure

```
src/
  config/site.ts        ← ALL business details: phone, WhatsApp, email, address, hours, claims
  config/images.ts      ← every photo: file, alt text, crop, credit
  data/products.ts      ← the product catalogue
  data/categories.ts    ← the seven categories
  lib/contact.ts        ← builds tel:, mailto: and WhatsApp links and messages
  app/                  ← pages (home, products, about, contact, 404, sitemap, robots)
  components/           ← UI, grouped by area (home, products, contact, layout, ui)
public/images/photos/   ← photos (currently stand-ins)
public/images/og/       ← the default social sharing image
```

---

## Changing the business name

Set `name` (full name: titles, footer, search data) and `shortName` (button labels, WhatsApp greetings, the page-title suffix) at the top of [`src/config/site.ts`](src/config/site.ts). Every page, message and piece of search data reads from there.

Three things show the name as artwork rather than text, so they need changing by hand:

- the wordmark in [`src/components/brand/Wordmark.tsx`](src/components/brand/Wordmark.tsx);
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
  whatsappNumber: "353857617871",      // digits only, country code first, no + and no leading 0
  email: "info@westmeathcladdingsupplies.ie",
  confirmed: false,                     // set to true once the business confirms
},
```

**WhatsApp number format:** take the mobile number, drop the leading `0` and put `353` in front. `085 761 7871` becomes `353857617871`. If the business uses a separate WhatsApp Business number, put that here; it can differ from the phone number.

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
  slug: "coated-box-profile-sheeting",   // the URL: /products/<category>/<slug>
  name: "Coated Box Profile Sheeting",
  category: "box-profile-sheeting",      // one of the seven category slugs
  summary: "One sentence for cards and search results.",
  description: "Paragraph one.\n\nParagraph two.",   // blank line = new paragraph
  uses: ["Farm sheds and cattle houses", "Garages and workshops"],
  image: "boxProfileSky",                // a key from src/config/images.ts, or null for the drawing
  gallery: ["industrialSteel"],          // extra photos (keys), can be empty
  profile: "box",                        // cross-section drawing: roof, corrugated, box, polycarbonate,
                                         // flashing, fixings, sealant, zpurlin, timber
  specifications: [{ label: "Thickness", value: "0.6mm", confirmed: false }],
  availableSizes: ["8ft", "10ft", "12ft"],
  sizeNote: "Cut to order. Other lengths on request.",
  availableColours: [],                  // e.g. ["Juniper green", "Anthracite"], once confirmed
  colourNote: "Wide range of colours. Ask us for the current colour chart.",
  price: null,                           // or { amount: 12.5, currency: "EUR", unit: "per metre", note: "" }
  orderHint: { sizeLabel: "Lengths needed", sizePlaceholder: "e.g. 6 × 12ft", showColour: true },
  featured: true,                        // the first four featured products show on the homepage
  published: true,                       // false hides it everywhere (and from the sitemap)
  sourceNote: "Where this information came from.",
}
```

**To add a product:** copy a record, give it a new `id` and `slug`, set its `category`, and fill in only what the business has confirmed. It appears in the catalogue, its category, search, the sitemap and related products automatically. The catalogue handles 30+ products without changes.

**To hide a product:** set `published: false`.

**Prices:** leave `price: null` (the page shows "On request" and asks people to call or WhatsApp). Never enter an estimated price.

**Specs:** only enter values the business has supplied. Every product page notes that customers should confirm sizes, gauge and finish when ordering.

**Sample records:** the records with ids `wcs-101` to `wcs-108` are unpublished placeholders (ridge flashing, barge flashing, stitching screws and so on), clearly marked "SAMPLE RECORD". Fill them in and set `published: true`, or delete them.

**Categories** are in [`src/data/categories.ts`](src/data/categories.ts) (name, short name, summary, intro, photo, cross-section, order).

---

## Replacing photos, the logo and icons

### Photos

All photos are **stand-ins** from Unsplash (free licence), stored locally in `public/images/photos/`. Nothing is hotlinked. Replace them with the business's own photography as it arrives:

1. Put the new photo in `public/images/photos/`. Landscape, at least 2000px wide, JPEG.
2. In [`src/config/images.ts`](src/config/images.ts), update that entry's `src`, `alt`, `width` and `height`, and adjust `focus` (the crop point, e.g. `"50% 60%"`) if needed.
3. Set `standIn: false` and remove the `credit`.

Next.js resizes and serves modern formats automatically, so there's no need to make several sizes.

### Logo

There is no final logo file yet, so the site uses a **temporary text wordmark** ("LEINSTER" plus "Cladding & / Agri Store") in [`src/components/brand/Wordmark.tsx`](src/components/brand/Wordmark.tsx). When a logo is supplied, replace the contents of that component with the logo SVG; the header and footer both use it.

### Icons and the sharing image

- `src/app/icon.svg`, `src/app/favicon.ico`, `src/app/apple-icon.png`: a **temporary** icon (a white box-profile line on cobalt). Replace these three files with versions of the real logo mark.
- `public/images/og/og-default.jpg` (1200 × 630): the image shown when the site is shared on WhatsApp, Facebook, LinkedIn and so on. Product and category pages use their own photo instead. Replace it with a branded version once the logo and real photography exist.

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
- Breadcrumb structured data on catalogue, product, about and contact pages.
- `sitemap.xml` lists published products and categories only. `robots.txt` points to it.
- Unpublished products are `noindex`.
- Descriptive URLs: `/products/box-profile-sheeting/coated-box-profile-sheeting`.

After launch: add the site to Google Search Console and submit `https://<domain>/sitemap.xml`, and make sure the Google Business Profile uses the same name, address and phone number as `site.ts`.

---

## Deploying

The site is fully static apart from on-demand image resizing, so it runs on any Node host. The simplest option is **Vercel**:

1. Push the repository to GitHub (or GitLab or Bitbucket).
2. Import it at vercel.com. The framework is detected automatically.
3. Set `NEXT_PUBLIC_SITE_URL` to the live domain.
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

**Not tested:** real phones (the WhatsApp and `tel:` hand-offs were checked as links, not on a handset), screen readers other than through the accessibility tree, and Safari/Firefox (testing was in Chromium).

---

## Known issues and next steps

- **Business details are provisional.** See [CLIENT-CHECKLIST.md](CLIENT-CHECKLIST.md). Gaps are marked on the site with dashed "To confirm" labels; search the code for `<ToConfirm` to find them all.
- **Photos are stand-ins** and some aren't Irish scenes (the roof-cladding category photo has mountains in the background). Replace them with the business's own photos of their sheets, yard and finished jobs.
- **Logo and icons are temporary.**
- **Product range is partial:** 9 published products drawn from the current website, plus 8 unpublished samples. The business should supply the full list with specs, colours and sizes.
- **No form delivery service:** enquiries go through WhatsApp or the customer's email app.
- **No map embed:** deliberately left out until the exact yard location is confirmed.
- Test on real iPhone and Android devices before launch, especially the WhatsApp hand-off.

---

## Photo credits

All current photographs are from [Unsplash](https://unsplash.com) under the [Unsplash Licence](https://unsplash.com/license) and are stored locally as stand-ins. Credits are also recorded against each image in `src/config/images.ts`.

| Used for | Photographer |
| --- | --- |
| Homepage hero (dark roof) | Ryunosuke Kikuno |
| Why Leinster Cladding (hay shed with telehandler) | Viktor Friesen |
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
