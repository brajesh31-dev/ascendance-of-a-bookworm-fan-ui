# Circulation Desk: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Borrow Garden Folio from the fictional library.

Expected result: `#summary` contains `1 BORROWED · 2 AVAILABLE`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/circulation-desk.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=circulation-desk node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named Borrow/Return title buttons and visible summary. Rows redraw after selection so verify focus and next Tab explicitly.

A reliable reproduction uses this sequence: Borrow Garden Folio: one borrowed two available. Borrow Cloud Diary: two borrowed. Return Garden: one. Return all: zero. Check button text changes with state.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No actual circulation database, identities, notifications or persistence.

**Model-specific diagnosis:** Each row has a Borrow or Return action reflecting current Set membership. Row redraw may replace focused button; no real checkout, persistent reader account, real borrower identity or history. Return all clears current three fixed sample checkouts.
