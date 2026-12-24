# Stained Glass Tiles

Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-stained-glass-tiles-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-stained-glass-tiles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

12 numeric positions in a 3×4 grid, initial zero, colors sapphire/rose/gold. Click cycles modulo three. Mirror option also sets paired column in same row. Color count counts entries not equal zero.

### Worked walkthrough

Activate Tile 1 color 1: Tile 1 and Tile 4 both color 2; two colored. Toggle mirror off, activate Tile 1 again: only first changes to color 3. Reset sets all to first color.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `2 COLORED` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named tile buttons encode index/color and restore focus after redraw. Text count excludes base sapphire; do not assume base color means absence of a button.

Decorative visual pattern, no glass fabrication, image export or official illustration rights. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
