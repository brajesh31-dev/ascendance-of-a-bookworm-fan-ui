# Signature Fold Count: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Set eight pages to fill two four-page signatures.

Expected result: `#extra` contains `0 blank pages`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/signature-fold-count.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=signature-fold-count node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native labeled number input, summary plus explicit blank-count text. Do not infer validity from cards alone when summary says INVALID.

A reliable reproduction uses this sequence: Initial fourteen pages yield four signatures and two blank pages. Enter eight: two signatures, no blanks. Enter nine: three signatures, three blanks. Enter zero: INVALID, with previous derived view retained until a valid edit.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No printing instructions, financial estimate, file export or actual press integration.

**Model-specific diagnosis:** Invalid native page count sets INVALID and returns before changing prior signature cards/blank-page display. A retained count is not valid while summary says INVALID; integer input is required. No actual physical printing or folding specification.
