# Genre Sorting: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: File the initial Garden Folio under Nature and check.

Expected result: `#status` contains `1/3 correctly filed`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/genre-sorting.webp` exists in the illustrated source checkout; the verified exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=genre-sorting node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native book and shelf selectors, visible titles and separate status. Filed count differs from correct count; Verify by Check after changes.

A reliable reproduction uses this sequence: Place initial Garden under Nature; Check one correct. Select Tales then place same title; still one filed but zero correct. Refile Nature; add Paper Tales under Tales; Check two correct.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Fictional educational sorting, no real catalog changes or persistence.
