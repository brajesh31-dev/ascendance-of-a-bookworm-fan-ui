# Fictional Token Price: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Compute fictional copper token total for six books.

Expected result: `#result` contains `44 tokens`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/fictional-token-price.webp` exists in the illustrated source checkout; the verified exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=fictional-token-price node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native number fields and explicit tokens suffix. Distinguish zero result from invalid; no currency symbol or checkout.

A reliable reproduction uses this sequence: Default 8×5−4=36. Quantity six yields forty-four. Set discount greater than subtotal: zero, still LIVE RESULT. Set quantity zero: INVALID and dash.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Fictional copper tokens, no real currency, financial advice, transaction or storage.
