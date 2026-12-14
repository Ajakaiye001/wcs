# Midlands Agri & Roofing Store: what we need from you before launch

The new site is built and working under the name **Midlands Agri & Roofing Store**. Some business details were copied from the current Westmeath Cladding Supplies website as a starting point, and some were never published anywhere. Nothing below has been guessed: where we didn't have a fact, the site either leaves it out or shows a dashed **"To confirm"** label.

Go through this list with the business. Tick each item, write the answer next to it, and send it back. Every answer goes into one of two files:

- **`src/config/site.ts`** holds contact details, location, hours and business claims.
- **`src/data/products.ts`** holds products, specs, sizes and photos.

---

## 1. Name and contact details

| | Item | Currently on the site | Answer |
| --- | --- | --- | --- |
| [x] | Public business name | Midlands Agri & Roofing Store | Confirmed |
| [ ] | Short form, used on buttons and in WhatsApp greetings ("Hello Midlands Agri & Roofing, …"). Is "Midlands Agri & Roofing" right? | Midlands Agri & Roofing | |
| [ ] | Phone number for calls. Still the same under the new name? | 085 761 7871 | |
| [x] | WhatsApp number. Separate from the phone number for calls. Is it a WhatsApp Business account? | 085 117 6774 | Supplied 14 Dec 2026 |
| [ ] | Email address for enquiries. Is there a new address for the new name? | info@westmeathcladdingsupplies.ie (old name) | |
| [ ] | Website address (domain) the site will run on. Has a domain been registered for the new name? | westmeathcladdingsupplies.ie (old name) | |
| [ ] | Does anything about the old name need to stay, such as "formerly Westmeath Cladding Supplies" so existing customers recognise you? | Old name not shown | |
| [ ] | Facebook page link, if you want it shown | Not shown | |
| [ ] | Instagram link, if you want it shown | Not shown | |

When these are confirmed, set `contact.confirmed: true` in `site.ts`.

## 2. Location and opening hours

| | Item | Currently on the site | Answer |
| --- | --- | --- | --- |
| [ ] | Full yard address | "To confirm" (only "Athlone, Co. Westmeath" is shown) | |
| [ ] | Eircode | Not shown | |
| [ ] | Exact yard location (a Google Maps pin is fine) | Athlone town centre, used for search data only | |
| [ ] | Opening hours, day by day, including Saturday | "To confirm" | |
| [ ] | Can customers collect from the yard? | Not mentioned | |
| [ ] | Is the yard open to walk-in customers, or by appointment? | Not mentioned | |

The "Get directions" link and the map location only appear once the address is filled in. We left the map out on purpose, so it can't point people to the wrong place.

## 3. Claims shown on the site

These four claims come from the current website. Each one is shown on the new site **until you tell us otherwise**. Any of them can be turned off in `site.ts` (`claims` → `show: false`) without touching anything else.

| | Claim | Where it appears | True as written? |
| --- | --- | --- | --- |
| [ ] | "Over 40 years in the trade" | Homepage, About page | |
| [ ] | Nationwide delivery | Homepage, About page, product pages | |
| [ ] | Steel is British and Swedish | About page, roof cladding product | |
| [ ] | Roof cladding and sheeting cut to length to order | Homepage, About page, category page titles, sheet product descriptions | |

If a claim turns out to be wrong, switching it off in `site.ts` removes it from the homepage, About page and page titles. The product descriptions in `products.ts` are plain text, so the roof cladding record (steel origin) and the sheet records (cut to length) need editing there as well.

We also need to know:

- [ ] Is polycarbonate sheeting cut to length too, or sold in set lengths only?
- [ ] Are there delivery charges or a minimum order? (The site says nothing about cost. We won't add anything you don't give us.) For online orders: is there one flat delivery charge we can add at checkout, or should delivery be arranged after each order (what the site does now)?
- [ ] Roughly how long does a typical order take, for collection and for delivery?

## 4. Products

The site is now a shop with four departments: **Cladding & Roofing**, **Timber & Purlins**, **LED Lighting** and **Agri Store**. It has **21 live products** (14 of them from the lists and photos you sent on 8 December), and **6 hidden sample records** (marked SAMPLE) that are placeholders for products you may or may not stock. Nothing hidden appears on the site, in search results, or in the sitemap.

### Products you sent on 8 December: please confirm

These are live with the prices you gave. Every price is shown as **including VAT**: tell us at once if any of them is ex-VAT.

| | Product | Question |
| --- | --- | --- |
| [ ] | Corrugated and box profile sheeting | The listing says **€2.99 per ft**, but the sheet prices (8ft €24 … 20ft €60) work out at **€3.00 per ft**. The site uses the sheet prices. Which is right? What gauge are the standard-colour sheets (the site says 0.6mm, marked "to confirm")? |
| [ ] | Dark grey & green sheeting, cut to length | Set up as a **quote item** showing "From €3.95 per foot", because each order is cut to its own lengths. OK? |
| [ ] | Tile effect cladding sheets | "0.7 gage": is that 0.7mm? |
| [ ] | Clear polycarbonate sheeting | We say "shatterproof, impact resistant, UV protected". We left out **"unbreakable"**, which is risky to promise in writing. OK? |
| [ ] | Ridge capping 8×8 and barge flashing 6×6 (3m) | What colour or finish? Galvanised only, or colours to match the sheets? |
| [ ] | Galvanised heavy duty purlins, 7 inch | Fine as listed (16ft €40, 20ft €50, 22ft €55)? |
| [ ] | RSJ beam 6×3, 20ft, €145 | Fine as listed? |
| [ ] | LED UFO high bay and solar street lights | Lumens, IP rating and warranty, if you want them shown (we won't add them without you). |
| [ ] | Oxide paint and Super-Coat floor paint, 20 litre, €95 | Paint is flammable: can you deliver it, or is it collection only? |
| [ ] | V mesh fencing, €49 | Is 1.5m × 2m height × width? What colour? |
| [ ] | Ratchet strap 8m 5 ton, **€22.50** | Is that **per strap or per set**? The photo shows ten straps. The site says "each". |
| [ ] | Custom-Cut Steel Roof Cladding (from the old website) | Now overlaps the cut-to-length sheeting. Keep it or remove it? |
| [ ] | Photos | Some photos look like supplier or manufacturer images (the high bay light, solar lights, ratchet straps, floor-paint rooms). Please confirm you have permission to use them. We did **not** use the Corrapol-branded picture. |

### Live products from the old website: please check each one

| | Product | What we need |
| --- | --- | --- |
| [ ] | Custom-Cut Steel Roof Cladding | Which profiles are offered? Confirm steel origin. |
| [ ] | Made-to-Match Trims & Flashings | Which trim types (ridge, barge, corner and so on)? |
| [ ] | Roofing Screws, Bolts & Washers | Main types and sizes stocked. |
| [ ] | Roofing Sealants | Which sealants? A photo would help. |
| [ ] | Treated Construction Timber | Sizes and treatment type. |
| [ ] | **6x3 Timber Purlins, 16ft (€30)** | Sold online now. Confirm that **€30 includes VAT** and is the price of **one 16ft length**. Treated or untreated? |

### Sample records: stocked or not?

For each one, answer **yes, with details** (and it goes live) or **no** (and we delete it).

- [ ] Corner Flashing
- [ ] Eaves Fillers
- [ ] Stitching Screws
- [ ] Polycarbonate Rooflight Sheets
- [ ] Anti-Condensation Roof Sheets
- [ ] Timber Battens

### Across the range

- [ ] **Full product list.** Anything you sell that isn't above? The site is set up for up to 30 products.
- [ ] **More LED and agri products.** Send them the same way: name, sizes, price incl. VAT (or "quote"), and a photo.
- [ ] **Buy online or quote?** For every product, tell us whether customers can pay for it online at a fixed price, or whether it should be a quote request. Sheeting cut to length is set to quote.
- [ ] **Colour chart.** Names of the colours you stock, or a photo of the chart.
- [ ] **Prices.** Every fixed price must include VAT and come from you, product by product. Quote items can optionally show a guide price ("From €X") if you give us one.
- [ ] **Stock.** Is anything regularly out of stock? A product can be marked out of stock, which stops it being bought online.
- [ ] **Featured products.** Which four should be on the homepage? Currently: corrugated sheeting, box profile sheeting, galvanised purlins and LED high bay lights.

## 5. Photos, logo and branding

| | Item | Notes |
| --- | --- | --- |
| [ ] | **Real photos** | Every photo on the site is a free-licence stand-in from Unsplash. Not one of them shows the business, its yard or its work, and one (roof cladding) has mountains in the background. Most wanted: the yard, sheets being cut, a delivery, finished farm buildings, and close-ups of each profile and colour. Phone photos are fine if they're sharp and well lit. |
| [ ] | **Permission for photos** | For any photo of a customer's building, confirm that the customer is happy for it to be used. |
| [ ] | **Logo** | On the site: the client's `LOGO.png`. It's a PNG only. For signs, vans, workwear and print, send a vector version (SVG, PDF, AI or EPS) if one exists, or have it redrawn as vector. Before registering it, get a trademark search. |
| [x] | **Brand colour** | Done: forest green (#1D4A3C) taken from the logo, with warm stone and green-black. See `brand/guidelines/brand-guidelines.pdf`. Before printing signs or vans, get a printer's proof and a Pantone match. |

## 6. Decisions only you can make

- [ ] **Online payments (Stripe).** Card payments go through Stripe. You need to open a Stripe account yourself (it asks for business and bank details), then send us the **test** secret key first so we can run a test order. The live key goes straight into the hosting settings, not into email or chat. Until then, the checkout offers WhatsApp or a call instead.
- [ ] **Who gets the order emails?** Stripe can email you every paid order and send customers a receipt. Tell us which address should receive them.
- [ ] **Terms of sale, returns and refunds.** Needed before taking real payments. Please send your own wording (or your solicitor's); we will not write legal terms for you.
- [ ] **Collection or delivery for online orders.** What should happen after someone pays: do you phone them to arrange delivery or collection? (That's what the checkout tells them now.)

- [ ] **Enquiry form delivery.** At the moment the form opens WhatsApp (or the customer's email app) with their message already written. The customer presses send themselves, so nothing is stored on the website and no service costs money. If you'd prefer form submissions to arrive by email automatically, that needs a paid form or email service. We won't set that up without your approval.
- [ ] **Analytics.** The site has no tracking, no cookies and no cookie banner. If you want visitor numbers, we recommend a cookie-free analytics tool, which usually avoids the need for a banner. Google Analytics sets cookies, so it would need a consent banner. Your call.
- [ ] **Google Business Profile.** Make sure the name, phone, address and hours on Google match what you confirm above, so customers see the same details wherever they look.
- [ ] **Hosting and domain.** Who owns the domain today, and who will look after the hosting? Nothing has been deployed or bought.
- [ ] **Privacy notice.** Required once online payments are on, because Stripe collects customers' names, addresses and phone numbers for you. Please supply one.

---

### Once the answers are in

1. Contact, location, hours and claims go into `src/config/site.ts`. The README section "Changing contact details" explains this.
2. Products go into `src/data/products.ts`. The README section "Updating products" explains this. Set `confirmed: true` on each spec you have checked.
3. Photos go into `public/images/photos/` and are registered in `src/config/images.ts`.
4. Search the code for `<ToConfirm` to check that no "To confirm" labels are left.
5. Run `npm run build` and check that it finishes with no errors before deploying.
