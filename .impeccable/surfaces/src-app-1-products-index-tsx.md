---
version: 1
slug: "src-app-1-products-index-tsx"
primary_target: "src/app/1_products/index.tsx"
related_targets: []
---

# Products index (`src/app/1_products/index.tsx`)

Mode: Operate (catalog browse ending in a quote request).

Audience: interior designers, house flippers, investors and landlords sourcing SOHO Studio, Daltile and Mohawk through 512.
Job: find a collection fast, in the order curated collection, then material, then brand, and open it to quote.
Must avoid: big-box hardware cues, gallery slowness, dark/moody grounds, consumer retail cues (sale badges, ratings, cart).
Constraints: quote-only buying, no prices; trade-only (approved buyers); example catalog data with Unsplash interiors until a real catalog exists; one adaptive design across phone and web.
Steer: luxury. It should feel expensive, like a high-end showroom or a luxury brand. Complete redesign; nothing kept from the previous world.

## Direction contract

THESIS: The catalog as a foundry specimen: collection names set at display scale in a hairline-ruled sheet of vast white space, each paired with its room photograph and a drawn layout specimen of its tile format, and one scale control that redraws every layout at the same real-world width so formats can be compared honestly.

OWN-WORLD: Near-white paper #FAFAF8, ink #0F0F0F, bronze #8A6A3B for the scale control and every selected state, secondary text #5E5E59, hairlines #DCDCD6. Inter Tight ExtraLight at display scale with -0.04em tracking for collection, house and page names; Inter Tight Regular and Medium for reading and controls; DM Mono only for measurements (formats, counts, the scale readout). Untinted photography, square corners, no shadows, no fills behind type.

STORY: An approved trade buyer lands on Collections, reads that these are example trade lines from SOHO Studio, Daltile and Mohawk, picks a material, sets the layout scale to the wall or floor width they are planning, compares how each collection's format reads at that width beside its room photo, narrows by house, color, finish, use, shape and size, and opens one to request a quote; the houses index and the quote promise close the sheet.

FIRST VIEWPORT: A quiet top bar (back, tracked 512 wordmark, search). "Collections" in ExtraLight at the largest scale on the page, with a mono line counting the example collections and houses. A hairline material row with per-material counts and a bronze underline on the active one. The layout scale control (label, bronze track and thumb, mono readout in feet, tappable stops). Then the first specimen: the collection name huge, its room photo beside its drawn layout specimen, the house and material in tracked caps and the formats in mono. On wide screens the scale control and facets sit in a sticky right column and the specimens run two across.

FORM: Type specimen sheet. seed:3cb785827272351c. Signature: the layout scale control redraws every collection's tile layout live, at one shared real-world width, inside its specimen panel.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
