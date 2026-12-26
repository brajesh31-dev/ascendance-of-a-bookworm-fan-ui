# Reading Checklist: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Check the first reading task.

Expected result: `#summary` contains `1/4 DONE`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/reading-checklist.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The verified v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=reading-checklist node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native wrapping labels make activation possible through text, click and Space. Textual count complements progress bar. Do not assume completion saves on reload.

A reliable reproduction uses this sequence: Select Read chapter: one of four. Select Choose volume: two. Uncheck first task: one. Clear: zero. Check meter value and text together.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real reading history, assignment submission or external persistence.

**Model-specific diagnosis:** Four generated native checkboxes use change events, unlike programmatic checked assignment alone. Progress is count on max4, not a completion fraction or measured reading activity. Clear unchecks all and redraws; no persistent task history or export.
