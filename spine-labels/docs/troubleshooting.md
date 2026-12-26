# Spine Labels: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Update the book spine title and shelf code.

Expected result: `#shelf-out` contains `B-4`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/spine-labels.webp` exists in the illustrated source checkout; the proposed exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=spine-labels node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native labeled inputs; text labels remain independent of color. Check long title wrapping and contrast after setting a light color.

A reliable reproduction uses this sequence: Set title Cloud and code B-4; inspect respective nodes. Change color and inspect actual background. Blank title leaves code intact, no validation error. Use fictional labels only.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No barcode, book database, label file generation or printing.
