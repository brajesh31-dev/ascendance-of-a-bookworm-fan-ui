# Book Box Packing: usage

Preview number of sample book boxes and books in the final box.

## Quick walkthrough

Fit fourteen sample books into two boxes of seven.

1. Set `#capacity` to `7`.

The sample should display **Last box: 7 books** at `#last`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Default fourteen/five: three boxes with 5,5,4. Capacity seven: two boxes, last seven. Capacity twenty: one, last fourteen. Zero invalid; prior cards may remain until valid correction.

Model: Whole book count 1–100 and capacity 1–25. Ceil(books/capacity) boxes; each card count min(capacity, remaining). Last count is books−(boxes−1)×capacity.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Last box: 7 books`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No physical load limits, transportation, real inventory or export.
