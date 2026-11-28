---
name: 512 Procure Desk
description: Trade lines from SOHO Studio, Daltile and Mohawk, set as a foundry specimen sheet and bought by quote.
colors:
  paper: "#FAFAF8"
  ink: "#0F0F0F"
  bronze: "#8A6A3B"
  quiet-ink: "#5E5E59"
  hairline: "#DCDCD6"
  stop-tick: "#B4B4AE"
  photo-wait: "#EFEFEB"
typography:
  display:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "96px"
    fontWeight: 200
    lineHeight: "92px"
    letterSpacing: "-3.8px"
  display-mobile:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "60px"
    fontWeight: 200
    lineHeight: "60px"
    letterSpacing: "-2.4px"
  house-name:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "88px"
    fontWeight: 200
    lineHeight: "88px"
    letterSpacing: "-3.5px"
  house-name-mobile:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "44px"
    fontWeight: 200
    lineHeight: "46px"
    letterSpacing: "-1.8px"
  specimen-name:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "58px"
    fontWeight: 200
    lineHeight: "58px"
    letterSpacing: "-2.3px"
  specimen-name-mobile:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "46px"
    fontWeight: 200
    lineHeight: "46px"
    letterSpacing: "-1.8px"
  statement:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "56px"
    fontWeight: 200
    lineHeight: "60px"
    letterSpacing: "-2.2px"
  statement-mobile:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "36px"
    fontWeight: 200
    lineHeight: "40px"
    letterSpacing: "-1.4px"
  sentence:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "40px"
    fontWeight: 200
    lineHeight: "44px"
    letterSpacing: "-1.6px"
  body:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "24px"
  body-sm:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  input:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: "24px"
  ui:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "20px"
  ui-sm:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: "20px"
  label-caps:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "1.4px"
  wordmark:
    fontFamily: "Inter Tight, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: "20px"
    letterSpacing: "6px"
  mono-readout:
    fontFamily: "DM Mono, monospace"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: "32px"
  mono-format:
    fontFamily: "DM Mono, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: "20px"
  mono-value:
    fontFamily: "DM Mono, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: "20px"
  mono:
    fontFamily: "DM Mono, monospace"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: "16px"
  mono-sm:
    fontFamily: "DM Mono, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: "16px"
rounded:
  square: "0px"
  thumb: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  gutter: "20px"
  lg: "28px"
  gutter-wide: "40px"
  column-gap: "48px"
  row-gap-mobile: "56px"
  aside-gap: "64px"
  row-gap: "72px"
  block-gap: "80px"
  section: "128px"
components:
  top-bar:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.wordmark}"
    height: "56px"
  material-tab:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.ui}"
    height: "48px"
    padding: "0 12px"
  material-tab-selected:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    height: "48px"
    padding: "0 12px"
  facet-value:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.ui}"
    height: "44px"
  facet-value-selected:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    height: "44px"
  chip-removable:
    textColor: "{colors.ink}"
    typography: "{typography.ui-sm}"
    rounded: "{rounded.square}"
    height: "44px"
    padding: "0 16px"
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.ui-sm}"
    rounded: "{rounded.square}"
    height: "44px"
    padding: "0 20px"
  button-outline-sheet:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.square}"
    height: "48px"
  link-text:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    height: "44px"
  scale-readout:
    textColor: "{colors.bronze}"
    typography: "{typography.mono-readout}"
  scale-track:
    backgroundColor: "{colors.hairline}"
    height: "1px"
  scale-track-fill:
    backgroundColor: "{colors.bronze}"
    height: "2px"
  scale-thumb:
    backgroundColor: "{colors.bronze}"
    rounded: "{rounded.thumb}"
    size: "18px"
  specimen-name:
    textColor: "{colors.ink}"
    typography: "{typography.specimen-name}"
  specimen-photo:
    backgroundColor: "{colors.photo-wait}"
    rounded: "{rounded.square}"
  dimension-rule:
    backgroundColor: "{colors.ink}"
    height: "1px"
  house-name-selected:
    textColor: "{colors.bronze}"
    typography: "{typography.house-name}"
  text-field:
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.square}"
    height: "44px"
  text-field-multiline:
    textColor: "{colors.ink}"
    typography: "{typography.input}"
    rounded: "{rounded.square}"
    height: "88px"
    padding: "8px 0"
  quantity-stepper:
    textColor: "{colors.ink}"
    rounded: "{rounded.square}"
    size: "44px"
  quantity-readout:
    textColor: "{colors.bronze}"
    typography: "{typography.mono-readout}"
    width: "104px"
    height: "44px"
  spec-row:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.ui}"
    height: "44px"
    padding: "12px 0"
  spec-value:
    textColor: "{colors.ink}"
    typography: "{typography.mono-value}"
  sibling-row:
    textColor: "{colors.quiet-ink}"
    typography: "{typography.ui}"
    height: "60px"
    padding: "12px 0"
  sibling-row-current:
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    height: "60px"
    padding: "12px 0"
  sibling-format:
    textColor: "{colors.ink}"
    typography: "{typography.mono-format}"
    width: "96px"
  sheet-frame-wide:
    backgroundColor: "{colors.paper}"
    rounded: "{rounded.square}"
    width: "640px"
  footer-actions:
    backgroundColor: "{colors.paper}"
    padding: "12px 20px"
---

# Design System: 512 Procure Desk

## Overview

**Creative North Star: "The Foundry Specimen"**

512 reads like a type foundry's specimen sheet turned onto finishes. Collection, house and page names are set at display scale in Inter Tight ExtraLight on near-white paper, ruled off by hairlines and surrounded by a great deal of empty sheet. Each collection is shown three ways side by side: its name, an untinted room photograph, and a drawn layout specimen of its tile format. A single layout scale control sets one real-world width, and every drawing on the sheet redraws to it, so a 2-inch hex and a 24×48 slab are compared honestly rather than each being cropped to look good.

The sheet is quiet and exact. Ink carries the type, a warm secondary grey carries the reading text, and bronze is the one colour signal: it is the scale control and every state the buyer has set. Measurements are the only thing set in mono (formats, sizes, counts, the feet readout), which lets numbers read as specification rather than prose. There are no fills behind type, no shadows and no rounded corners; selection is a 2px bronze underline and actions are 1px ink outlines. Depth is not used; structure comes from rules, column alignment and the sticky aside on wide screens.

One design serves iPhone, Android and web, adapting by width at 1024px rather than by platform. Platform differences are limited to web hover (names and labels turn bronze, outlines turn bronze), web focus-visible, web text selection, sheets (filter, quote request, sample request) presenting as the platform pageSheet on every width (opaque paper, slide; fade when reduce-motion is on; iOS supplies the native sheet chrome), and the sticky aside, which is web-only.

**Key Characteristics:**
- Near-white paper ground, ink type, hairline rules, and a single bronze signal for what the buyer has set.
- Inter Tight ExtraLight (200) at -0.04em for every name and editorial sentence; size, never weight, makes hierarchy.
- DM Mono reserved for measurements and counts.
- The layout scale control redraws every collection's tile drawing at one shared real-world width.
- Selection by 2px bronze underline; actions by 1px ink outline; no filled controls behind type.
- Square corners everywhere except the round scale thumb; no shadows.
- Untinted interior photography beside vector layout drawings generated in code.

## Colors

A warm achromatic sheet with one metallic accent that only ever means "set by you".

### Primary
- **Foundry Bronze** (bronze): the scale control's filled track, thumb and feet readout; the 2px underline under the active material, selected facet values and the current SKU in a sibling list; the drawn width under each specimen; the quantity readout in a request sheet (a value the buyer set); the applied-filter count beside Refine; the selected house name; web hover on names, labels and outline borders; the text caret and text selection on every platform (bronze ground, paper text on web). On paper it reads at about 4.8:1, so it may carry small mono text.

### Neutral
- **Specimen Paper** (paper): the ground of every screen, the top bar and every sheet. Also the text colour on bronze text selection.
- **Press Ink** (ink): all names, headings and primary text; the 1px rule under the list heading and the Houses heading; outline borders; the text-field underline (1px, 2px when focused or in error) and the field error text; spec-table values; the dimension rule and its format label; icons (lucide line icons at 1.25 stroke); the focus ring.
- **Quiet Ink** (quiet-ink): reading text, descriptions, unselected tabs and facet values, counts, the search placeholder and the catalog count line, spec-table labels, sibling finish · color lines that are not the current SKU, input placeholders, and caps lines that qualify rather than name (example-data, nothing-sent).
- **Hairline** (hairline): 1px rules that divide inside a section (material row top and bottom, aside above the facets, sheet header and footer, each house row, each spec-table and sibling row, the phone footer's top edge), the scale track, and the border around every layout drawing.
- **Stop Tick** (stop-tick): the 9px tick marks at the scale stops. Graphic only, never text.
- **Photo Wait** (photo-wait): the ground under a room photo while it loads, and the loading skeleton blocks.

Layout drawing tones (each collection's tile fill and joint colour) are catalog data carried per collection, not system colours. They are approximations for the drawing, not colour-matched samples, and must stay labelled as such until real swatch data exists.

### Named Rules
**The Bronze Means Set Rule.** Bronze marks the scale and what the buyer has chosen or is pointing at. It is never a button fill, a background wash, a link colour at rest or decoration. With nothing filtered, bronze on screen is the scale control, the specimens' drawn widths and the underline under "All".

**The Ink Opens, Hairline Divides Rule.** A list or section heading sits on a 1px ink rule; anything that subdivides (material row, facet block, sheet header and footer, house rows, drawing borders) takes a 1px hairline. Never heavier than 1px, never swapped.

## Typography

**Display Font:** Inter Tight ExtraLight 200 (with sans-serif)
**Body Font:** Inter Tight Regular 400 and Medium 500 (with sans-serif)
**Label/Mono Font:** DM Mono Regular 400 (with monospace)

**Character:** One grotesque family stretched from hairline-thin display to a firm medium for controls, so the sheet looks set by one hand; DM Mono enters only where a number is a measurement.

### Hierarchy
- **Display** (200, 96px / 92px wide, 60px / 60px phone, -0.04em): the page name, "Collections", or a product's SKU name (Calacatta Line 2×2). One per screen.
- **House name** (200, 88px / 88px wide, 44px / 46px phone, -0.04em): each house in the houses index.
- **Specimen name** (200, 58px / 58px wide, 46px / 46px phone, -0.04em): each collection name above its photo and drawing.
- **Statement** (200, 56px / 60px wide, 36px / 40px phone, -0.04em): the closing quote promise.
- **Sentence** (200, 40px / 44px, -0.04em): sheet titles (Refine, Request quote, Request sample), empty, not-found and error sentences.
- **Body** (400, 15px / 24px): intros and descriptions, capped at 520px on phones and 300 to 420px columns on wide.
- **Body small** (400, 13px / 20px): the shape · use · finish line under a specimen, the scale explanation, field error text (in ink), the unit example line under the quantity stepper, a sheet's closing note, a confirmation summary and the sold-by line that ends the product sheet.
- **Input** (400, 16px / 24px): text typed into a field, and its placeholder. One step above body on purpose: at 16px iOS Safari does not zoom the page when a field takes focus. Used nowhere but inside inputs.
- **UI** (500, 15px / 20px): material tabs, facet values, list and section headings, Refine and Clear all, the sheet's Show button, spec-table labels, sibling finish · color lines, the unit word beside the quantity, a confirmation title and the Send another request link.
- **UI small** (500, 14px / 20px): removable filter chips and outline actions.
- **Label caps** (500, 11px / 16px, 1.4px tracking, uppercase): the "Layout scale" control label, facet group labels, field labels above inputs, the house · finish spec line beneath a specimen or a product name, and the quiet-ink caveat lines (example data, nothing sent).
- **Wordmark** (500, 15px / 20px, 6px tracking): the 512 text mark in the top bar, a stand-in until a real logo exists.
- **Mono readout** (DM Mono 400, 28px / 32px): the live feet value of the scale control and the quantity readout in a request sheet, both in bronze.
- **Mono format** (DM Mono 400, 15px / 20px): the format column of a sibling list (2×2, 7″ plank).
- **Mono value** (DM Mono 400, 13px / 20px): every value cell of a specification table, including the item code.
- **Mono** (DM Mono 400, 12px / 16px): sizes lists, visible counts, house collection counts.
- **Mono small** (DM Mono 400, 11px / 16px): format labels and drawn widths on the dimension rule, scale stop labels, per-material counts; with uppercase and 0.8px tracking, the catalog count line under the page name.

### Named Rules
**The Hairline Names Rule.** Every collection, house and page name and every editorial sentence is Inter Tight 200 at -0.04em tracking. Never bolded, never italicized; hierarchy comes from size alone.

**The Mono Measures Rule.** DM Mono is for measurements, counts and specification values: formats, sizes, feet, numbers of collections, and every value cell of a spec table even when the value is a word (Polished, Wall, interior), so the table reads as one column of specification against UI-text labels. Never for names, sentences, labels or reading text.

**The Caps Describe Rule.** Tracked caps label a control, a group or a field, or describe the specimen above them. They never sit above a heading as a lead-in. A caps line is ink when it names the specimen (house · collection · finish) and quiet ink when it qualifies it (example data, nothing was sent, the sheet's restatement of the SKU).

## Layout

The sheet is a single frame centred in the window: max 760px with 20px gutters below 1024px, max 1360px with 40px gutters at 1024px and up. The top bar (56px plus top safe-area inset) sits on paper above the scroll with its own inner width matching the frame.

The page head on wide screens is one row aligned to the bottom: "Collections" with its mono count line on the left, a 300px intro on the right, 64px apart, 48px above and 40px below. On phones they stack, the intro 16px under the count line. The material row is a full-bleed band ruled top and bottom in hairline; tabs are 48px tall, static inside the frame on wide, horizontally scrolling from an 8px inset on phones.

Below it, wide screens reverse into two columns 64px apart: a 300px aside on the right (scale control, then the facets under a hairline 32px below), sticky 24px from the top on web, and the specimen column on the left, two specimens across with a 48px column gap and 72px row gap. Phones run the scale control, then a list heading row with the Refine link, then one specimen per row with a 56px row gap; facets move into the filter sheet.

A specimen is the name, then 12px below a row of two equal halves 8px apart: the room photo on the left, the layout drawing on the right, both at a height of half the specimen width clamped between 170px and 260px. The dimension rule sits 12px under the drawing at the drawing's width, followed by the caps spec line, the mono sizes and the body-small detail.

The houses index opens 128px below the list on wide (96px on phones) under an ink-ruled heading; each house is a hairline-ruled row, the name filling the left and a 420px column of description, mono count and arrow aligned to its base on wide (32px vertical padding), stacked with 24px padding on phones. The closing statement follows 128px below on wide (80px on phones) with its 420px body column beside it. The scroll ends 72px plus the bottom inset below the last line.

A product sheet (one SKU) is the same frame with a single 760px reading column: the name at display scale 48px below the top bar on wide (32px on phones), its ink caps line 20px under the name and the quiet-ink example line 8px under that. Each block that follows (Specification, In [collection], the actions) starts 80px below the previous on wide and 56px on phones, under an ink-ruled UI heading. Spec rows are hairline-ruled, at least 44px tall with 12px vertical padding, the label in a fixed 240px column on wide (132px on phones) and the mono value filling the rest. Sibling rows are hairline-ruled at 60px minimum, the mono format in a 96px column, then finish · color, then an 18px arrow at the right. On phones the two actions live in a hairline-topped paper footer held above the scroll (12px top padding, 12px plus the bottom inset below, 12px between the actions); on wide they end the column as two outlines at least 220px wide, 12px apart. A body-small sold-by line closes the column 64px below, capped at 520px; the scroll ends 72px plus the inset below it on wide and 32px plus the inset on phones.

A request sheet is the same platform pageSheet as Refine on every width: opaque paper, no overlay. Its inner column is max 640px and centred. The header is a hairline-ruled row (12px vertical, 20px left, 12px right) holding the sentence-size title and a 44px close target; the form scrolls below with 28px above, 40px below, 20px gutters and 32px between fields; the one outline action sits in a hairline-topped footer above the scroll (12px top padding, 12px plus the bottom inset below).

## Elevation & Depth

The system is flat. There are no shadows, glows or blurred backdrops anywhere, and no tonal surface steps: everything sits on the one paper. Order comes from rules, alignment and space. The only layering is positional: the top bar holds above the scroll, the aside holds sticky on wide web, the phone footer holds its actions above the scroll behind a hairline, and sheets (filter, quote, sample) are the platform pageSheet on every width — opaque paper covering the page, no dimmed overlay, no framed plate.

### Named Rules
**The Flat Sheet Rule.** If something needs to stand apart, rule it off or give it space; never lift it with a shadow or a tinted panel. A modal sheet is the one thing that sits over the page, and it does so as the platform pageSheet on every width: opaque paper, no overlay.

## Shapes

Every corner is square (0px): drawings, photos, outline buttons, stepper buttons, removable chips, skeleton blocks and the focus ring's box. The one round form is the 18px scale thumb, which reads as a slider handle. Borders are 1px and come in two weights of colour only, ink and hairline; the single exception in weight is the text-field underline, which is 1px ink at rest and 2px ink when focused or in error, the same move as the 2px bronze selection underline. The dimension rule is a 1px ink line with 7px end ticks, the drafting device that ties a drawing to its width.

**The Square Corner Rule.** Nothing is rounded except the scale thumb. No pills, no soft cards.

## Components

### Buttons
Outlined and exact; nothing is filled.
- **Shape:** square (0px), 1px ink border.
- **Outline action:** ink UI-small label, 44px tall, 20px side padding. Used for Try again and Show all collections.
- **Sheet primary:** the filter sheet's Show N collections and a request sheet's Send quote request / Send sample request, an outline at 48px tall, UI label. It is still an outline, not a fill. In both sheets it fills the hairline-topped footer on every width.
- **Footer actions:** on a product sheet the two 48px outlines (Request quote, Request sample) share one row 12px apart: equal widths with 12px side padding inside the phone footer, at least 220px each at the end of the wide column.
- **Text link:** Refine, Clear all and Send another request, ink UI text with an underline, 44px minimum target. Refine carries a bronze mono count when filters are applied.
- **Hover / Focus:** on web the border turns bronze on hover; focus-visible draws a 2px ink outline offset 4px. Pressed dims to opacity 0.6 to 0.7.
- **Disabled / Sending:** the outline drops to opacity 0.5, loses its hover, and the label reads "Sending…" while a request is in flight.

### Chips
- **Facet values:** plain UI text in quiet ink, 44px tall, 20px apart in a wrapping row under their caps group label. Selected turns the text ink and adds a 2px bronze underline; unselected turns bronze on web hover. No box, no fill.
- **Removable filters:** applied values appear above the list as 1px ink-outlined square chips (44px, 16px padding, UI-small label, 14px ink close icon), 8px apart in a horizontal row; the border turns bronze on web hover.

### Cards / Containers
There are no cards. The specimen is a pressable group with no background, border or padding of its own; only its drawing panel carries a 1px hairline border, and the photo sits on photo-wait while it loads (200ms fade-in). The whole specimen is one link; web hover turns the name bronze, press dims to 0.8.

### Inputs / Fields
Underlined, never boxed; the field is a line the buyer writes on.
- **Search (wide):** a 300px, 44px-tall field in the top bar drawn as a single 1px ink underline, quiet-ink placeholder that turns bronze on hover, ink search icon at the right. On phones it is a 44px icon button. Both open the search route.
- **Text field:** a label-caps ink label, then 4px below a 44px-tall input on a 1px ink underline (88px minimum with 8px vertical padding when multiline), input text in ink at 16px / 24px, placeholder in quiet ink. No background, no side borders, square.
- **Focus:** the underline thickens to 2px ink. No glow, no colour change; on web the browser outline is suppressed in favour of the underline.
- **Error:** the underline holds at 2px ink and a body-small ink line 8px under the field names the problem in a sentence ("Name the project or job this is for."). It clears as soon as the buyer types. Error is never red; this world has no second chroma.
- **Caret and selection:** bronze on every platform (the caret, the selection handles and the selection ground), paper text on web selection. System blue never appears.
- **Quantity stepper:** a label-caps "Quantity" label; 8px below, a row of a 44px square ink-outline minus button, a 104px underlined readout, a 44px square ink-outline plus button, and the unit word (box / boxes) in UI ink 16px to the right. The readout is the mono-readout style (DM Mono 28px) in bronze, because it is a value the buyer set, on the same 1px ink underline (2px in error), numeric keyboard, whole numbers only, selected on focus. A body-small quiet-ink line 8px beneath restates the unit (1 box = 10 sheets · 9.7 sq ft. Example figures.). Stepper borders turn bronze on web hover.

### Navigation
- **Top bar:** paper, no rule; back chevron (only when there is history), the tracked 512 wordmark, and search. Icons are 1.25-stroke ink line icons in 44px targets, pressed to 0.5 opacity.
- **Material row:** All plus each material as UI text with a mono count raised beside it; selected is ink with a 2px bronze underline inset 12px from each side, unselected is quiet ink and turns bronze on web hover. Exposed as a tab list.
- **Houses index:** each house row filters the list to that house and scrolls back up to it; the selected house name is bronze.
- **Sibling list:** under an ink-ruled "In [collection]" heading with a mono item count, one hairline-ruled row per SKU in the collection, 60px minimum: the format in mono-format ink in a 96px column, finish · color in UI quiet ink, an 18px ink arrow at the right. The current SKU is ink with a 2px bronze underline under its finish · color, has no arrow and is not pressable; the others turn bronze on web hover and press to 0.6.

### Specification Table
Trade facts as a ruled column, not a card. Each row is hairline-ruled, at least 44px tall, label in UI quiet ink at a fixed column width (240px wide, 132px phone) and the value in mono-value ink filling the rest, both top-aligned so a long value wraps under itself. Every value is mono, words included (see the Mono Measures Rule). Opened by an ink-ruled UI heading.

### Request Sheet
The quote and sample forms share one sheet: the same platform pageSheet as Refine, on every width. Opaque paper, no overlay and no hairline frame. It slides up (fades when reduce-motion is on). The inner column is max 640px and centred. The header is a hairline-ruled row holding the title in sentence type (Inter Tight 200, 40px) and a 44px X close; the form opens with the product name in UI ink and its house · finish · color in quiet-ink caps, then the fields 32px apart, a body-small quiet-ink note on what 512 does next, and the single outline action pinned in a hairline-topped footer above the scroll.

### Confirmation
A sent request collapses into text on the page, never a toast or a filled banner: a UI ink title ("Quote request sent."), a body-small quiet-ink summary of what was asked, a label-caps quiet-ink truth line ("Example only · nothing was sent to 512 yet"), and the underlined "Send another request" link, 4px apart and announced as a polite live region. On phones it replaces the two actions inside the same hairline-topped footer; on wide it sits where the actions ended the column and the page scrolls to bring it into view.

### Layout Scale Control (signature)
The one control that changes the whole sheet. A caps "Layout scale" label with the bronze 28px mono readout at its right; under it a 44px hit area holding a 1px hairline track, stop ticks, a 2px bronze fill and the 18px bronze thumb; under that, tappable 44px stop labels in mono small (ink when current, bronze on hover) and a body-small line restating the width. The range is 1 to 16 ft on a logarithmic track with stops at 1, 2, 4, 8 and 16 ft; dragging rounds to the half foot, arrow keys and accessibility increment and decrement jump between stops. It defaults to 4 ft.

### Collection Specimen (signature)
Each layout drawing is a vector SVG generated from the collection's format (width and height in inches, bond: stack, running, plank, roll or hex) at the shared width. Joint stroke scales with pixels per inch between 0.5 and 1.25px; joints fade as cells shrink (opacity floor 0.25) and drop out entirely below 2px cells, so a tiny mosaic at 16 ft reads as a field of tone rather than noise. Under the drawing, the dimension rule gives the format label in ink mono at the left and the drawn width in bronze mono at the right.

**The Shared Width Rule.** Every layout drawing on screen is drawn at the same real-world width, set by the one scale control. Never crop, zoom or scale a drawing per collection to flatter it.

**The No Fill Behind Type Rule.** No control, chip, tag or button puts a filled shape behind its text. Selection is an underline, an action is an outline. The only filled ground under text is the platform's own web text selection.

## Do's and Don'ts

### Do:
- **Do** set every name and editorial sentence in Inter Tight 200 at -0.04em and make hierarchy by size alone.
- **Do** keep everything on paper (#FAFAF8) with ink type, quiet-ink reading text and 1px hairline (#DCDCD6) rules; open a list or section with a 1px ink rule.
- **Do** mark selection with a 2px bronze (#8A6A3B) underline and set actions as 1px ink outlines with square corners.
- **Do** set formats, sizes, counts, feet and every spec-table value in DM Mono, and nothing else.
- **Do** draw a text field as a label-caps label over a 1px ink underline that thickens to 2px on focus or error, with 16px input text, a quiet-ink placeholder, a bronze caret and a body-small ink error sentence beneath.
- **Do** draw every layout at the one shared width from the scale control, with the dimension rule beneath it.
- **Do** keep photography untinted and on photo-wait (#EFEFEB) while it loads.
- **Do** use the 2px ink focus outline offset 4px, 44px minimum targets, and bronze hover on web.
- **Do** label example data as example data: the Example catalog count line and approximated drawing tones.

### Don't:
- **Don't** put a filled shape behind type: no solid buttons, boxed chips, badges or tag fills.
- **Don't** use bronze as a fill, wash or decoration, or for anything the buyer has not set or is not pointing at.
- **Don't** add shadows, glows, blurred backdrops, tinted panels or a dimmed overlay under a sheet; a sheet is opaque paper.
- **Don't** box an input, colour an error red, or let the caret or selection fall back to system blue.
- **Don't** round corners; the scale thumb is the only circle.
- **Don't** bold, italicize or change the family of a name.
- **Don't** use mono for prose or caps as a lead-in above a heading.
- **Don't** scale or crop a layout drawing per collection.
- **Don't** show prices, sale badges, ratings or cart affordances; every product path ends in a quote request.
