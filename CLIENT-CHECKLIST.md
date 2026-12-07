# Leinster Cladding & Agri Store: what we need from you before launch

The new site is built and working under the name **Leinster Cladding & Agri Store**. Some business details were copied from the current Westmeath Cladding Supplies website as a starting point, and some were never published anywhere. Nothing below has been guessed: where we didn't have a fact, the site either leaves it out or shows a dashed **"To confirm"** label.

Go through this list with the business. Tick each item, write the answer next to it, and send it back. Every answer goes into one of two files:

- **`src/config/site.ts`** holds contact details, location, hours and business claims.
- **`src/data/products.ts`** holds products, specs, sizes and photos.

---

## 1. Name and contact details

| | Item | Currently on the site | Answer |
| --- | --- | --- | --- |
| [x] | Public business name | Leinster Cladding & Agri Store | Confirmed |
| [ ] | Short form, used on buttons and in WhatsApp greetings ("Hello Leinster Cladding, …"). Is "Leinster Cladding" right? | Leinster Cladding | |
| [ ] | Phone number for calls. Still the same under the new name? | 085 761 7871 | |
| [ ] | WhatsApp number. Is it the same as the phone? Is it a WhatsApp Business account? | 085 761 7871 | |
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
- [ ] Are there delivery charges or a minimum order? (The site says nothing about cost. We won't add anything you don't give us.)
- [ ] Roughly how long does a typical order take, for collection and for delivery?

## 4. Products

The site has **9 live products** taken from the current website, and **8 hidden sample records** (marked SAMPLE) that are placeholders for products you may or may not stock. Nothing hidden appears on the site, in search results, or in the sitemap.

### Live products: please check each one

| | Product | What we need |
| --- | --- | --- |
| [ ] | Coated Box Profile Sheeting | Confirm 0.6mm, 1m wide, 8ft to 20ft. Other gauges? Colour chart. |
| [ ] | Coated Corrugated Sheeting | Same as above. |
| [ ] | Custom-Cut Steel Roof Cladding | Which profiles are offered? Confirm steel origin. |
| [ ] | Clear Polycarbonate Corrugated Sheets | Sizes, thicknesses, tints. |
| [ ] | Made-to-Match Trims & Flashings | Which trim types (ridge, barge, corner and so on)? |
| [ ] | Roofing Screws, Bolts & Washers | Main types and sizes stocked. |
| [ ] | Roofing Sealants | Which sealants? A photo would help. |
| [ ] | Steel Z Purlins | Section sizes and gauges. |
| [ ] | Treated Construction Timber | Sizes and treatment type. |

### Sample records: stocked or not?

For each one, answer **yes, with details** (and it goes live) or **no** (and we delete it).

- [ ] Ridge Flashing
- [ ] Barge / Verge Flashing
- [ ] Corner Flashing
- [ ] Eaves Fillers
- [ ] Stitching Screws
- [ ] Polycarbonate Rooflight Sheets
- [ ] Anti-Condensation Roof Sheets
- [ ] Timber Battens

### Across the range

- [ ] **Full product list.** Anything you sell that isn't above? The site is set up for up to 30 products.
- [ ] **Agri products.** The new name says "Agri Store", but the site only lists cladding, sheeting, fixings, purlins and timber. Which agri products should be added (and should they get their own category)? We won't add any until you list them.
- [ ] **Colour chart.** Names of the colours you stock, or a photo of the chart.
- [ ] **Prices.** The site currently says "price on request" everywhere and asks people to call or WhatsApp. That is the recommended approach for cut-to-order goods. If you do want prices shown, we need them product by product, with the date they're valid from.
- [ ] **Featured products.** Which four should be on the homepage? Currently: box profile, corrugated, clear polycarbonate and Z purlins.

## 5. Photos, logo and branding

| | Item | Notes |
| --- | --- | --- |
| [ ] | **Real photos** | Every photo on the site is a free-licence stand-in from Unsplash. Not one of them shows the business, its yard or its work, and one (roof cladding) has mountains in the background. Most wanted: the yard, sheets being cut, a delivery, finished farm buildings, and close-ups of each profile and colour. Phone photos are fine if they're sharp and well lit. |
| [ ] | **Permission for photos** | For any photo of a customer's building, confirm that the customer is happy for it to be used. |
| [ ] | **Logo** | The "LEINSTER" wordmark and the blue box-profile icon are temporary. We did not design a final logo. Send the real logo as SVG (best) or a large PNG if one exists. |
| [ ] | **Brand colour** | The site uses a deep cobalt blue taken from the old WCS logo. Does the new name come with its own colours (signage, vans, invoices)? If so, tell us. |

## 6. Decisions only you can make

- [ ] **Enquiry form delivery.** At the moment the form opens WhatsApp (or the customer's email app) with their message already written. The customer presses send themselves, so nothing is stored on the website and no service costs money. If you'd prefer form submissions to arrive by email automatically, that needs a paid form or email service. We won't set that up without your approval.
- [ ] **Analytics.** The site has no tracking, no cookies and no cookie banner. If you want visitor numbers, we recommend a cookie-free analytics tool, which usually avoids the need for a banner. Google Analytics sets cookies, so it would need a consent banner. Your call.
- [ ] **Google Business Profile.** Make sure the name, phone, address and hours on Google match what you confirm above, so customers see the same details wherever they look.
- [ ] **Hosting and domain.** Who owns the domain today, and who will look after the hosting? Nothing has been deployed or bought.
- [ ] **Privacy notice.** The site collects nothing itself, but a short privacy page is good practice once a form service or analytics is added.

---

### Once the answers are in

1. Contact, location, hours and claims go into `src/config/site.ts`. The README section "Changing contact details" explains this.
2. Products go into `src/data/products.ts`. The README section "Updating products" explains this. Set `confirmed: true` on each spec you have checked.
3. Photos go into `public/images/photos/` and are registered in `src/config/images.ts`.
4. Search the code for `<ToConfirm` to check that no "To confirm" labels are left.
5. Run `npm run build` and check that it finishes with no errors before deploying.
