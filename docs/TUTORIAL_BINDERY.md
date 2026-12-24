# Tutorial: Illuminated folio workshop

Serve the root over loopback HTTP. These independent fictional exercises use local data only. No real lending, commerce, physical production or external actions.

## Illustrated Imposition

Open [Illustrated Imposition](../illustrated-imposition/index.html). Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits.

Four immutable page identities and a permutation represent the booklet. A selected portrait is separate from target position. Place swaps the two entries and snapshots order, while view mode only chooses front, back or both. Front contains positions four and one; back contains two and three.

Select Tuuli cover using Enter; focus returns to her button. Place at the default first position; Reading order begins Tuuli and ends Rozemyne. Inspect FRONT Page 4 Rozemyne. Switch mode to Back; inspect Page 2 Ferdinand and Page 3 Lutz. Undo restores order without changing viewing mode.

Portrait selection exposes aria-pressed with accessible character and role names. Keyboard focus restores on portrait redraw. Native select and Undo are operable independently; empty-history Undo is disabled.

No production print imposition, file export, persistent state or external action.

Run its [executable example](../illustrated-imposition/examples/index.html) to verify Reading order: Tuuli → Ferdinand → Lutz → Rozemyne at #reading. See the [detailed component guide](../illustrated-imposition/docs/usage.md).

## Signature Fold Count

Open [Signature Fold Count](../signature-fold-count/index.html). Model how many four-page folded signatures are needed for a sample book and show unused pages.

Integer page quantity 1–80. Signature count is ceil(pages/4). Blank pages equal four times signature count minus page number. Each generated card represents one abstract folded signature.

Initial fourteen pages yield four signatures and two blank pages. Enter eight: two signatures, no blanks. Enter nine: three signatures, three blanks. Enter zero: INVALID, with previous derived view retained until a valid edit.

Native labeled number input, summary plus explicit blank-count text. Do not infer validity from cards alone when summary says INVALID.

No printing instructions, financial estimate, file export or actual press integration.

Run its [executable example](../signature-fold-count/examples/index.html) to verify 0 blank pages at #extra. See the [detailed component guide](../signature-fold-count/docs/usage.md).

## Shelf Space

Open [Shelf Space](../shelf-space/index.html). Visualize remaining shelf space from size and book widths with a live shelf bar.

Width constrained 10–200, used width 0–200. Remaining equals width minus used. Filled bar caps at full width; overcapacity status appears whenever used exceeds width.

Initial eighty shelf and forty-eight used gives sixty percent and thirty-two centimeters. Enter sixty gives twenty centimeters. Enter ninety: OVER CAPACITY and minus ten remaining; full bar. Correct to eighty: zero remaining, one hundred percent.

Native range/number controls and text complement the visual bar. Negative remaining is intentional for a valid overcapacity scenario, not an input-error message.

No physical installation, real inventory or storage/persistence.

Run its [executable example](../shelf-space/examples/index.html) to verify 20 cm at #remaining. See the [detailed component guide](../shelf-space/docs/usage.md).

## Folio Tabs

Open [Folio Tabs](../folio-tabs/index.html). Select and pin a folio section; clear pinned tabs independently while retaining selected page.

Four fixed sections Preface, Library, Gardens, Glossary. Selected index determines displayed folio; pin Set stores unique indices in insertion order. Clear empties pins but retains selection.

Select Gardens, Pin twice: only one card. Select Library and Pin: two. Clear pins: zero, current page remains Library. Navigate Glossary independently.

Named tab-like buttons use aria-pressed, not an ARIA tab widget; keyboard Enter selects and restores focus. Pin/Clear have separate action labels.

No bookmark persistence or synchronization, no reading record export.

Run its [executable example](../folio-tabs/examples/index.html) to verify 1 PINNED at #summary. See the [detailed component guide](../folio-tabs/docs/usage.md).

## Paper Dimensions

Open [Paper Dimensions](../paper-dimensions/index.html). Preview an abstract page shape with adjustable width and height and calculated area.

Two bounded native inputs set width percentage relative to maximum thirty, aspect ratio width/height and area product. Geometry changes while illustration is decorative.

Initial twelve by eighteen gives 216 square units. Width twenty gives twenty by eighteen and 360. Adjust height ten to compare aspect and area 200. Change back and inspect layout at narrow widths.

Labeled native range inputs support standard arrows; dimensions and product are textual, not reliant on shape. Check focus and text wrap.

Abstract geometry only; not physical printing dimensions, file export or fabrication instructions.

Run its [executable example](../paper-dimensions/examples/index.html) to verify 20 × 18 at #summary. See the [detailed component guide](../paper-dimensions/docs/usage.md).

## Bookplate Design

Open [Bookplate Design](../bookplate-design/index.html). Create an original bookplate with a label, decorative motif and border style.

Label string, ornament option and border style are projected directly into an original plate with textContent, inline borderStyle and uppercase style summary.

Set label Study shelf; select dashed border, inspect name and actual CSS border. Choose a new ornament and compare motif. Empty label removes text without removing ornament. Re-enter label.

Native text and selects expose explicit labels. Decorative motif is supplementary; status names border not color. Check long text wrapping without truncating controls.

No trademark artwork, image export, physical manufacture or external service.

Run its [executable example](../bookplate-design/examples/index.html) to verify Study shelf at #name. See the [detailed component guide](../bookplate-design/docs/usage.md).

## Illuminated Palette

Open [Illuminated Palette](../illuminated-palette/index.html). Build an original ornamental color strip with three adjustable inks and export palette values.

Three native color hex values blue, rose, gold, rendered as swatches with visible hex strings. Distinct count uses Set; export downloads array in original control order.

Initial three inks. Set rose equal to blue #263d61: two distinct. Set gold to same: one. Choose distinct gold again and export; inspect three-element JSON with repeated blue retained.

Native color picker, visible code labels and distinct count. The summary detects equality, not contrast; swatch text may require contrast review for custom colors.

Explicit illuminated-palette.json download only; no automatic upload, import or color certification.

Run its [executable example](../illuminated-palette/examples/index.html) to verify 2 DISTINCT INKS at #summary. See the [detailed component guide](../illuminated-palette/docs/usage.md).

## Review

Distinguish mutation from derived preview and invalid from valid empty state. Check labels, focus, disabled controls and narrow viewport output. Read [testing](TESTING.md), [accessibility](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).
