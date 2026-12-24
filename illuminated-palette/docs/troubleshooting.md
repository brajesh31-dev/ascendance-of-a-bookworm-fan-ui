# Illuminated Palette: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Match rose to sapphire; count the two remaining distinct inks.

Expected result: `#summary` contains `2 DISTINCT INKS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/illuminated-palette.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=illuminated-palette node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native color picker, visible code labels and distinct count. The summary detects equality, not contrast; swatch text may require contrast review for custom colors.

A reliable reproduction uses this sequence: Initial three inks. Set rose equal to blue #263d61: two distinct. Set gold to same: one. Choose distinct gold again and export; inspect three-element JSON with repeated blue retained.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Explicit illuminated-palette.json download only; no automatic upload, import or color certification.
