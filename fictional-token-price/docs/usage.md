# Fictional Token Price: usage

Calculate a sample order total in fictional copper tokens with a fixed discount.

## Quick walkthrough

Compute fictional copper token total for six books.

1. Set `#quantity` to `6`.

The sample should display **44 tokens** at `#result`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Default 8×5−4=36. Quantity six yields forty-four. Set discount greater than subtotal: zero, still LIVE RESULT. Set quantity zero: INVALID and dash.

Model: Whole unit 1–100, count 1–40, fixed discount 0–100. Result max(0,unit×quantity−discount). Invalid values clear result; valid overdiscount floors to zero.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `44 tokens`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Fictional copper tokens, no real currency, financial advice, transaction or storage.
