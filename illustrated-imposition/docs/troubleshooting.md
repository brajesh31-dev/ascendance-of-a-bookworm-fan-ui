# Illustrated Imposition: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Swap Tuuli into the first page and inspect the new reading order with only the back sheet displayed.

Expected result: `#reading` contains `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/illustrated-imposition.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. No v0.1.1 code-only archive is planned for this held chapter; preserve source artwork.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=illustrated-imposition node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Portrait selection exposes aria-pressed with accessible character and role names. Keyboard focus restores on portrait redraw. Native select and Undo are operable independently; empty-history Undo is disabled.

A reliable reproduction uses this sequence: Select Tuuli cover using Enter; focus returns to her button. Place at the default first position; Reading order begins Tuuli and ends Rozemyne. Inspect FRONT Page 4 Rozemyne. Switch mode to Back; inspect Page 2 Ferdinand and Page 3 Lutz. Undo restores order without changing viewing mode.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No production print imposition, file export, persistent state or external action.

**Model-specific diagnosis:** Only accepted swaps and Reset snapshot order. A same-position Place reports already at that position without a snapshot; viewing mode and selected page identity remain independent of undo history. Existing source holds named franchise data and CSS portrait art coupling; do not strip or create replacement art to bypass that boundary.
