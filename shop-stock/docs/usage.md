# Shop Stock: usage

Calculate fictional book stock after restocking and sample sales.

## Quick walkthrough

Increase sample sales to twenty.

1. Set `#sold` to `20`.

The sample should display **22 books** at `#result`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Default 30+12−10=32. Sold twenty: twenty-two. Sold fifty: minus eight (valid arithmetic). Fraction or outside allowed bounds: INVALID/dash. Restore initial values.

Model: Whole numbers stock/arrival 0–200 and sold 0–400. Result equals stock plus arrival minus sold, valid negative means insufficient imaginary stock. Invalid input clears result.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `22 books`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Fictional arithmetic only, no transactions, real inventory adjustments or export.
