# Paper Dimensions: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Change the abstract page width to twenty.

Expected result: `#summary` contains `20 × 18`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/paper-dimensions.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=paper-dimensions node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Labeled native range inputs support standard arrows; dimensions and product are textual, not reliant on shape. Check focus and text wrap.

A reliable reproduction uses this sequence: Initial twelve by eighteen gives 216 square units. Width twenty gives twenty by eighteen and 360. Adjust height ten to compare aspect and area 200. Change back and inspect layout at narrow widths.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Abstract geometry only; not physical printing dimensions, file export or fabrication instructions.

**Model-specific diagnosis:** The native range bounds are 5–30 on each dimension; width percent is relative to the model maximum30, aspect ratio is CSS width/height, and area is the product of model dimensions, not a measured DOM rectangle or printable real paper specification.
