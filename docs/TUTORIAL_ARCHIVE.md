# Tutorial: Print arithmetic and archive craft

Serve the root over loopback HTTP. These independent fictional exercises use local data only. No real lending, commerce, physical production or external actions.

## Shop Stock

Open [Shop Stock](../shop-stock/index.html). Calculate fictional book stock after restocking and sample sales.

Whole numbers stock/arrival 0–200 and sold 0–400. Result equals stock plus arrival minus sold, valid negative means insufficient imaginary stock. Invalid input clears result.

Default 30+12−10=32. Sold twenty: twenty-two. Sold fifty: minus eight (valid arithmetic). Fraction or outside allowed bounds: INVALID/dash. Restore initial values.

Labeled native numbers; summary and signed result distinguish shortage from invalid input. Read note rather than assuming inventory service.

Fictional arithmetic only, no transactions, real inventory adjustments or export.

Run its [executable example](../shop-stock/examples/index.html) to verify 22 books at #result. See the [detailed component guide](../shop-stock/docs/usage.md).

## Print Sheet Count

Open [Print Sheet Count](../print-sheet-count/index.html). Estimate sample paper sheet count for an edition from page quantity and pages per sheet.

Whole pages and copies 1–300, pages per sheet 1–8. Formula ceil(pages/impose) times copies rounds each copy separately.

Initial 24 pages, ten copies, four per sheet yields 60. Set 25: 70. Set copies two: 14, not ceil(50/4). Zero or fraction: INVALID and dash.

Native labeled inputs, output plus rounding explanation. Verify each copy rounding and error state; avoid assuming physical printing layout.

Abstract arithmetic only; no production printer or hazardous equipment instructions.

Run its [executable example](../print-sheet-count/examples/index.html) to verify 70 sheets at #result. See the [detailed component guide](../print-sheet-count/docs/usage.md).

## Fictional Token Price

Open [Fictional Token Price](../fictional-token-price/index.html). Calculate a sample order total in fictional copper tokens with a fixed discount.

Whole unit 1–100, count 1–40, fixed discount 0–100. Result max(0,unit×quantity−discount). Invalid values clear result; valid overdiscount floors to zero.

Default 8×5−4=36. Quantity six yields forty-four. Set discount greater than subtotal: zero, still LIVE RESULT. Set quantity zero: INVALID and dash.

Native number fields and explicit tokens suffix. Distinguish zero result from invalid; no currency symbol or checkout.

Fictional copper tokens, no real currency, financial advice, transaction or storage.

Run its [executable example](../fictional-token-price/examples/index.html) to verify 44 tokens at #result. See the [detailed component guide](../fictional-token-price/docs/usage.md).

## Book Box Packing

Open [Book Box Packing](../book-box-packing/index.html). Preview number of sample book boxes and books in the final box.

Whole book count 1–100 and capacity 1–25. Ceil(books/capacity) boxes; each card count min(capacity, remaining). Last count is books−(boxes−1)×capacity.

Default fourteen/five: three boxes with 5,5,4. Capacity seven: two boxes, last seven. Capacity twenty: one, last fourteen. Zero invalid; prior cards may remain until valid correction.

Native labels and explicit counts; card arrangement is decorative. Read INVALID summary before relying on last valid output.

No physical load limits, transportation, real inventory or export.

Run its [executable example](../book-box-packing/examples/index.html) to verify Last box: 7 books at #last. See the [detailed component guide](../book-box-packing/docs/usage.md).

## Spine Labels

Open [Spine Labels](../spine-labels/index.html). Generate a live book spine label using a short title and shelf identifier.

Title, shelf code and native hex color project into text nodes and inline spine background. No string is interpreted as HTML. Summary remains LIVE SPINE.

Set title Cloud and code B-4; inspect respective nodes. Change color and inspect actual background. Blank title leaves code intact, no validation error. Use fictional labels only.

Native labeled inputs; text labels remain independent of color. Check long title wrapping and contrast after setting a light color.

No barcode, book database, label file generation or printing.

Run its [executable example](../spine-labels/examples/index.html) to verify B-4 at #shelf-out. See the [detailed component guide](../spine-labels/docs/usage.md).

## Typesetter Proof

Open [Typesetter Proof](../typesetter-proof/index.html). Adjust line height and typography on an original sample paragraph.

Native range font size, selected line-height and font-family controls modify original sample paragraph inline. Summary names size and leading. No downloaded fonts required.

Set 24px and leading 2, inspect summary and actual computed line-height. Choose another system font then compare readability. Return to 18 and 1.5; check at 320 width.

Standard native selection keyboard plus text summary. System font availability may differ; avoid relying on exact text wrapping across platforms.

No official book text, font license bundle, file export or production proofing.

Run its [executable example](../typesetter-proof/examples/index.html) to verify 24 PX · 2 LEADING at #summary. See the [detailed component guide](../typesetter-proof/docs/usage.md).

## Stained Glass Tiles

Open [Stained Glass Tiles](../stained-glass-tiles/index.html). Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles.

12 numeric positions in a 3×4 grid, initial zero, colors sapphire/rose/gold. Click cycles modulo three. Mirror option also sets paired column in same row. Color count counts entries not equal zero.

Activate Tile 1 color 1: Tile 1 and Tile 4 both color 2; two colored. Toggle mirror off, activate Tile 1 again: only first changes to color 3. Reset sets all to first color.

Named tile buttons encode index/color and restore focus after redraw. Text count excludes base sapphire; do not assume base color means absence of a button.

Decorative visual pattern, no glass fabrication, image export or official illustration rights.

Run its [executable example](../stained-glass-tiles/examples/index.html) to verify 2 COLORED at #summary. See the [detailed component guide](../stained-glass-tiles/docs/usage.md).

## Genre Sorting

Open [Genre Sorting](../genre-sorting/index.html). Place each sample book into a genre shelf and check classifications.

Fixed titles Garden Folio/Paper Tales/Cloud Diary and expected genres Nature/Tales/Nature. Object keyed by title stores current shelf, Place replaces existing value. Check separately computes correctness.

Place initial Garden under Nature; Check one correct. Select Tales then place same title; still one filed but zero correct. Refile Nature; add Paper Tales under Tales; Check two correct.

Native book and shelf selectors, visible titles and separate status. Filed count differs from correct count; Verify by Check after changes.

Fictional educational sorting, no real catalog changes or persistence.

Run its [executable example](../genre-sorting/examples/index.html) to verify 1/3 correctly filed at #status. See the [detailed component guide](../genre-sorting/docs/usage.md).

## Bookmark Notes

Open [Bookmark Notes](../bookmark-notes/index.html). Attach a local reflection to a page number, edit it by saving again and export JSON.

Map keyed by integer page 1–200; note trimmed and required. Save overwrites existing page entry. DOM cards sort page ascending; export emits Map pairs in insertion order.

Save prefilled note on page twelve. Edit Revised note and save same page; count one. Add page two; displayed first, export ordering follows insertion. Remove page twelve via named button.

Native page and note fields with Save/Export. Named Remove page buttons and count; status rejects invalid. Redraw can replace Remove button focus.

Explicit bookmark-notes.json download of [page,note] pairs only. Avoid sensitive notes; no import, remote upload or sync.

Run its [executable example](../bookmark-notes/examples/index.html) to verify 1 NOTES at #summary. See the [detailed component guide](../bookmark-notes/docs/usage.md).

## Chapter Progress

Open [Chapter Progress](../chapter-progress/index.html). Mark completed chapter count and see verified percentage and remaining chapters.

Integer total 1–100, done 0–total. Progress element max/value and summary rounded percentage. Remaining equals total minus done. Invalid leaves last derived view and marks summary.

Default twenty/five gives 25%, fifteen remaining. Set ten: 50%, ten left. Set twenty: 100%, zero. Done 21 INVALID; restore zero for accepted 0%.

Native labeled number controls and actual progress element, numeric output distinguishes invalid from complete. Do not infer from stale progress under invalid state.

No real completion measurement, school records or export.

Run its [executable example](../chapter-progress/examples/index.html) to verify 10 remaining at #remaining. See the [detailed component guide](../chapter-progress/docs/usage.md).

## Reading Overlap

Open [Reading Overlap](../reading-overlap/index.html). Compare two sample readers’ selected genres and show their common preferences only.

Two Sets of genre indices; initial Nature,Tales and Tales,Poetry. Toggling updates set and aria-pressed; common array is intersection in genre order.

Initial Tales only. Toggle Reader 2 Nature: two common. Toggle Reader 1 Tales off: Nature only. Toggle Reader 1 Nature off: zero. Inspect selected states.

Named reader/genre buttons communicate selected state via aria-pressed, separate interests and common result. No color-only feedback dependence.

Fictional comparison, not profiling real readers or recommending books; no storage or export.

Run its [executable example](../reading-overlap/examples/index.html) to verify 2 SHARED GENRES at #summary. See the [detailed component guide](../reading-overlap/docs/usage.md).

## Reading Room Seats

Open [Reading Room Seats](../reading-room-seats/index.html). Reserve sample library event seats on a simple room map with reserved positions disabled.

12 fixed numbered buttons; indices two and six (seats 3 and 7) reserved and disabled. Selected Set tracks available indices, Clear empties selected only.

Select Seat 2: one chosen. Select Seat 4: two. Seat 3 remains disabled. Toggle Seat 2 off: one. Clear: zero and reserved buttons stay disabled.

Named seat buttons, aria-pressed and actual disabled property. Summary counts chosen only, not reserved positions. No actual accessible seating claims.

No real booking, venue allocation, ticket purchase, notification or persistence.

Run its [executable example](../reading-room-seats/examples/index.html) to verify 1 CHOSEN at #summary. See the [detailed component guide](../reading-room-seats/docs/usage.md).

## Review

Distinguish mutation from derived preview and invalid from valid empty state. Check labels, focus, disabled controls and narrow viewport output. Read [testing](TESTING.md), [accessibility](ACCESSIBILITY.md) and [architecture](ARCHITECTURE.md).
