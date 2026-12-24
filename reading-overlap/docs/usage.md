# Reading Overlap: usage

Compare two sample readers’ selected genres and show their common preferences only.

## Quick walkthrough

Toggle Nature for Reader 2; two genres overlap.

1. Activate `[aria-label="Reader 2 Nature"]`.

The sample should display **2 SHARED GENRES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial Tales only. Toggle Reader 2 Nature: two common. Toggle Reader 1 Tales off: Nature only. Toggle Reader 1 Nature off: zero. Inspect selected states.

Model: Two Sets of genre indices; initial Nature,Tales and Tales,Poetry. Toggling updates set and aria-pressed; common array is intersection in genre order.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 SHARED GENRES`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Fictional comparison, not profiling real readers or recommending books; no storage or export.
