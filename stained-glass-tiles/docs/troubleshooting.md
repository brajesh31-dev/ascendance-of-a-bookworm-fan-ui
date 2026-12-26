# Stained Glass Tiles: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Cycle first tile; mirror its fourth-column partner.

Expected result: `#summary` contains `2 COLORED`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/stained-glass-tiles.webp` exists in the illustrated source checkout; the proposed exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=stained-glass-tiles node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named tile buttons encode index/color and restore focus after redraw. Text count excludes base sapphire; do not assume base color means absence of a button.

A reliable reproduction uses this sequence: Activate Tile 1 color 1: Tile 1 and Tile 4 both color 2; two colored. Toggle mirror off, activate Tile 1 again: only first changes to color 3. Reset sets all to first color.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Decorative visual pattern, no glass fabrication, image export or official illustration rights.
