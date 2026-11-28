---
version: 1
slug: "src-app-2-spaces-index-tsx"
primary_target: "src/app/2_spaces/index.tsx"
related_targets: []
---

# Spaces (`src/app/2_spaces/index.tsx`)

Mode: Operate (look at a room type, then file a collection onto a quote).

Audience: the customer and the 512 operator, on the same screen.
Job: open a room type, see that room and the collections that belong in it, and add one to a quote the buyer picks.
Proof/content: example room types Kitchen, Bath, Floor, and Living; an empty photo-wait install labelled as a placeholder; collections with format and finish; whole-unit quantities on a named draft.
Constraints: the list of rooms is the front door; the opened room's first view is the install; Add sits with the collections, below that view; the quote page stays the draft; no prices and no invented Zoho number; samples stay on the product page; a job's own rooms and the render of products together are later.
Untouched: the quote screen's layout, the products index, the product page, the visual world.
Unresolved: real photography; which collections a later catalog assigns beyond the examples.

## Direction contract

THESIS: The opened room is the picture. The first view refuses a collection list and refuses the quote document.

OWN-WORLD: Foundry Specimen. Paper #FAFAF8, ink #0F0F0F, bronze #8A6A3B only where a quantity or a quote is set, quiet ink #5E5E59, hairline #DCDCD6, photo-wait #EFEFEB. Inter Tight ExtraLight for the room name, Medium for controls, DM Mono for formats, counts, and quantities. Square corners, 1px outlines, no fill behind type.

STORY: A buyer or an operator opens a room type, sees the room before any collection, then adds a collection to a quote they pick. The app files a whole sold unit into that room's group.

FIRST VIEWPORT: Top bar: back, 512, All rooms. The example install fills the rest of the first view, full width on the phone and inside the 1360 frame when wide, empty photo-wait. The ExtraLight room name sits on the paper under it, then the placeholder line, then Collections follow. Add is below this view. The list of room names is the screen before it.

FORM: The room fills the screen, first on the ordered list, seed:29d57d59281edbd9. Signature: the install occupies the first view, and a line is filed only after the buyer picks a quote and a whole-unit quantity.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
