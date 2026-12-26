# Print Sheet Count: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Set twenty-five sample pages in a ten-copy edition.

Expected result: `#result` contains `70 sheets`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/print-sheet-count.webp` exists in the illustrated source checkout; the proposed exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=print-sheet-count node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native labeled inputs, output plus rounding explanation. Verify each copy rounding and error state; avoid assuming physical printing layout.

A reliable reproduction uses this sequence: Initial 24 pages, ten copies, four per sheet yields 60. Set 25: 70. Set copies two: 14, not ceil(50/4). Zero or fraction: INVALID and dash.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Abstract arithmetic only; no production printer or hazardous equipment instructions.
