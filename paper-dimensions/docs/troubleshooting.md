# Paper Dimensions: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Change the abstract page width to twenty.

Expected result: `#summary` contains `20 × 18`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/paper-dimensions.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=paper-dimensions node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Labeled native range inputs support standard arrows; dimensions and product are textual, not reliant on shape. Check focus and text wrap.

A reliable reproduction uses this sequence: Initial twelve by eighteen gives 216 square units. Width twenty gives twenty by eighteen and 360. Adjust height ten to compare aspect and area 200. Change back and inspect layout at narrow widths.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Abstract geometry only; not physical printing dimensions, file export or fabrication instructions.
