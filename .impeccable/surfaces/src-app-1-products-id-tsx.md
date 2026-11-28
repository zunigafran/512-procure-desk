---
version: 1
slug: "src-app-1-products-id-tsx"
primary_target: "src/app/1_products/[id].tsx"
related_targets: []
---

# Product detail (`src/app/1_products/[id].tsx`)

Mode: Operate (confirm one SKU, send a quote request).

Audience: an approved trade buyer arriving from a collection on the index or a deep link, mid-spec for a job.
Job: confirm this is the right size, finish and color, read the trade facts, and send a quote request in whole units without leaving the page; or request a sample.
Proof/content: the SKU name, house and collection, a trade spec table, the list of sibling SKUs in the same collection. No imagery, no layout drawing, no documents, no related collections.
Constraints: no price, stock, lead time, rating or cart anywhere; every value is a labelled placeholder until the catalog API exists; quantity is a whole number in the sold unit; the quote carries the project or job; a sample request sits beside the quote request.
Untouched: the index, routing, `_layout.tsx`, the design system (DESIGN.md unchanged; the page reuses the index's primitives).
Unresolved: the real quote field list beyond quantity, project and notes; whether project is picked from a projects list; the sold unit per material; multi-product requests (out of this screen); what a sample costs or ships as.

## Direction contract

THESIS: One SKU set as a single specimen sheet: name at display scale, trade facts as a hairline-ruled table, siblings as a ruled list, two outlined actions. It refuses the product-page default of gallery, price block, calculator and cart.

OWN-WORLD: The Foundry Specimen world unchanged: paper #FAFAF8, ink #0F0F0F, bronze #8A6A3B only for the set state (current sibling, quantity readout), quiet ink #5E5E59, hairlines #DCDCD6. Inter Tight ExtraLight for the name and sheet titles, Inter Tight Medium for labels and controls, DM Mono for table values and the quantity. Square corners, 1px outlines, no fills behind type.

STORY: The buyer reads the name and confirms house, finish and color in the caps line; scans the spec table; checks the siblings for the size or finish they meant; taps Request quote, enters a whole-unit quantity and the job, sends, and reads the confirmation on the page: 512 will confirm price and lead time.

FIRST VIEWPORT: The index's top bar (back, 512 wordmark, search). The SKU name in ExtraLight at page-display scale, the house · collection · finish line in tracked caps beneath it, then a label-caps example-data line in quiet ink. "Specification" opens on a 1px ink rule and the first hairline rows follow (label left in UI text, value right in mono). On phones the footer holds two square outline actions, Request quote and Request sample, above the scroll; on wide the same pair ends a 760px reading column.

FORM: Single-SKU specimen sheet, shaped directly from the confirmed brief. World inherited from DESIGN.md and the index's direction (its roll: seed:3cb785827272351c); no roll was run for this surface, so it carries no seed of its own. Signature: the quote request is the platform's own modal sheet with a bronze mono quantity readout stepped in whole units, and a sent request collapses the footer into a confirmation line on the page.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
