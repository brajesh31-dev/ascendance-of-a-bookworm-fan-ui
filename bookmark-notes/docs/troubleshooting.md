# Bookmark Notes: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Replace the existing note at the same page rather than duplicating it.

Expected result: `#summary` contains `1 NOTES`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/bookmark-notes.webp` exists in the illustrated source checkout; the proposed exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=bookmark-notes node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native page and note fields with Save/Export. Named Remove page buttons and count; status rejects invalid. Redraw can replace Remove button focus.

A reliable reproduction uses this sequence: Save prefilled note on page twelve. Edit Revised note and save same page; count one. Add page two; displayed first, export ordering follows insertion. Remove page twelve via named button.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Explicit bookmark-notes.json download of [page,note] pairs only. Avoid sensitive notes; no import, remote upload or sync.
