# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

One Expo / expo-router app shipping to iPhone, Android, and web. The visual world is shared; each platform keeps its own native conventions (navigation, gestures, controls, safe areas, accessibility).

## Users

- **Interior designers** specifying finishes for client projects.
- **House flippers** sourcing materials fast enough to protect a renovation timeline and margin.
- **Investors and landlords** outfitting one or many properties with durable, repeatable finishes.

They buy for a project, not for themselves: they compare options, collect specs, and pay a quote to turn it into an order. All of them are approved trade buyers with a 512 account.

- **The 512 operator** builds quotes for customers who need guidance, and after payment enters fulfillment data, edits orders, manages expiration, and records returns and refunds. Customers cannot edit a paid order in the app.

## Product Purpose

512 Procure Desk gives trade buyers access to tile, stone, flooring, and finish products from SOHO Studio, Daltile, and Mohawk. Approved buyers log in and browse by collection, material, brand, or room. A quote holds every item for one project. The customer can build it, or the operator can build it for them. Paying turns the quote into an order, which the customer then tracks through delivery. Success is the right materials on a paid order with a promise date.

## Positioning

512 is the source. SOHO Studio, Daltile, and Mohawk do not sell to the public, so 512 is how these buyers get those products at all.

## Operating Context

- Access is trade-only: approved buyers log in before they can see the catalog. There is no public browsing.
- Zoho holds the quote and order records. The quote number is generated there and is the identifier throughout. The app does not create its own numbering, and it does not keep a second set of these records.
- Two ways to build a quote. Self-serve: the customer builds it when they know what they need, and chooses which quote a product is added to. Assisted: the 512 operator builds it from scratch for customers who need guidance.
- A quote holds every item for one project, across any product category. It is a flexible grouped list. Groups inside it are not separate quotes.
- Items can be organized into named groups (by room, phase, or product type) for readability. Groups are presentation only, not separate quotes. When a product is added from a space, the app creates that room's group header.
- A quote stays Draft until payment is made. Draft covers both still being worked on and shared with the customer. There is no separate Sent status. A quote becomes an order only when payment is made.
- A quote expires after 30 days. The operator can extend it when a project runs long. An expired quote is read-only, and the operator can reopen it with one click.
- Status lifecycle: Quote (Draft) → Order (Paid) → Processed → Ready (Deliver or Pickup) → Delivered → Job Costed. Job Costed means the vendor has been paid. The order is then closed and archived.
- After payment, the operator adds Promise Date (when the product will be ready), dye lot, reference number, and other fulfillment details. Stock or warehouse availability is never shown. Nothing stands in for a Promise Date before the operator enters one.
- Only the operator can edit a paid order, and only until it ships. Customers cannot edit it in the app. They contact the operator, who calls the vendor and amends the order. The app allows that edit any time before shipping. A 48-hour window after acknowledgement is a working guideline the operator enforces with customers, not a lock in the app. Vendors move quickly, so the operator walks the customer through the order before they pay.
- For a price change or a return, the operator creates a return order (an RMA) that references the original order number and attaches the vendor invoice showing the change. The original order stays intact. The return order carries the price difference, has no lifecycle of its own, and follows the status of the original order.
- Once a refund or credit is completed, it is viewable in the app, attached to the return order and shown on the original order. The record stores amount, date, method, and the linked return order. The app displays the record. It does not process the money movement.
- Zoho is the system of record for the quote number, contents, groups, status, expiration, Promise Date, dye lot, reference number, other fulfillment details, return orders, and refund and credit records. The app connects to Zoho and displays that information. The connection is a later phase. Until it exists, the operator enters those records by hand so the screens can be used. That entry is a stand-in for the Zoho connection, not a separate workflow, and the sync should be able to replace it without restructuring quotes, orders, or returns.
- The customer sees the quote or order contents, its status, and the Promise Date. Internal only: dye lot, reference number, vendor invoices, and other fulfillment data. Whether customers can see refunds and credits is undecided; until that is decided, those records are internal only.
- Orders are placed in whole boxes (or the product's sold unit: pieces, linear feet). A quote states the exact quantity in that unit. 512 does not convert square footage into quantities for the buyer.
- 512 provides samples on request; a product page offers a sample request alongside the quote request.
- Service area: Texas statewide, plus other states depending on the buyer's location and the availability of the materials.
- Buyers work per project or job; existing screens reference job-based delivery (e.g. "Job #2041 · Austin, TX"), which is example data, not a confirmed workflow.
- Spaces is its own page, separate from the quote. Now it is a catalog of room types (kitchens, baths, floors, and others). Each room-type page shows that room, the materials in use there, and the collections that belong in it. The reference for that page is https://www.neolith.com/en/kitchens/. A buyer's own rooms on a specific job come later. Adding a material from a space still means the buyer picks the quote, and the app creates that room's group on it.
- Later, an AI render shows the products chosen for a space together. It is not built, and what the render takes as input is unspecified.

## Capabilities and Constraints

- Routes today:
  - Home (`src/app/0_home/`), with separate iOS, Android, and web files; the web home is a placeholder.
  - Products index (`src/app/1_products/index.tsx`): designed. Collections listed as specimens (name, room photo, drawn tile layout), a material row, a shared layout-scale control, faceted filters (house, color, finish, use, shape, size), and a houses index.
  - Product detail (`src/app/1_products/[id].tsx`): designed. Represents one SKU (one size, finish and color) as a specimen sheet: the SKU name, a trade spec table, and the SKU's sibling variants within its collection as a tappable list. Its paths end in a quote request (whole-unit quantity plus the project or job, in the platform's modal sheet) and a sample request, each closing with a confirmation on the page. No price, stock, lead time, rating or cart appears. Until the catalog API exists, every value on the page is a labelled placeholder and the send paths are example-only (nothing is transmitted). The screen does not yet implement this quote and order flow. The intended add is: the customer picks an existing quote, and a product added from a space is placed in the room group the app creates.
  - Quote (`src/app/quote/index.tsx`): designed. The page is one project draft. Room types are groups on it. A line is filed only after a whole-unit quantity. The Zoho number is entered by hand until the connection exists, and is never invented. Example lines stay on the screen.
  - Spaces (`src/app/2_spaces/index.tsx`): designed. The list of room types is the front door. Opening one fills the first view with that room, and the collections follow. Adding a collection asks for a quote and a whole-unit quantity, then files the line into that room's group. Job-specific rooms and the AI render of a room's products together are later.
  - Category (`/category/[slug]`), search, and orders (`/orders/[id]`): placeholders.
- No login or trade-account flow exists yet, though access is trade-only.
- Data is example-only; no catalog API exists yet. The product and quote data model (SKU and variant fields, sold units, box contents) is still being worked out, so detail-page fields are placeholders until it lands.
- Undecided: how trade accounts are applied for and approved; volume pricing; whether payment is collected in the app or recorded after it happens outside the app; how the later Zoho connection delivers those records into the app for display; whether customers can see refunds and credits (internal only until decided); what the later AI room render takes as input.

## Brand Commitments

- Name: 512 Procure Desk.
- Existing copy: "Material Procurement", "A different way of sourcing so you can focus on the flip.", "One-Stop-Shop for quality materials with finishes that last".
- Carried brands: SOHO Studio, Daltile, Mohawk. Brand names are stated as text; no logo assets are on hand.

## Evidence on Hand

- No real product photography, brand logos, prices, testimonials, or customer names exist in the repo. Do not fabricate them; placeholders must read as placeholders.
- Imagery is hotlinked Unsplash example photography (home hero and the products index), marked as examples. Tile layouts on the products index are drawn in code from format data, not photographed. Photo IDs and the one recorded photographer credit live in `.impeccable/design.json`.

## Product Principles

1. Access is the value: make it clear these brands come through 512, and only to approved trade buyers.
2. A quote is the project list. It stays a draft until it is paid, and only then is it an order. Zoho holds the record. The app displays it, never mints a quote number, never shows stock, and never moves refund money itself.
3. Project-minded: one quote holds every item for a project. Named groups (room, phase, or product type) are for reading, not separate quotes. A product added from a space goes into the room group the app creates.
4. Truth over polish: no invented prices, stock levels, promise dates, or social proof. The customer sees contents, status, and the Promise Date the operator entered. Fulfillment details stay internal.
