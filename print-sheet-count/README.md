# Print Sheet Count

Estimate sample paper sheet count for an edition from page quantity and pages per sheet.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

For the historical illustrated local v0.1.0 archive (if already available): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-print-sheet-count-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The verified v0.1.1 original-code GitHub Packages installation command (after [authentication](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)):

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-print-sheet-count@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately verified v0.1.1 code-only artifact, individually audited and exactly verified, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The verified component package subpaths are script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./print-sheet-count`, `./print-sheet-count/style.css`, `./print-sheet-count/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. GitHub Packages v0.1.1 is verified; no public npm submission has taken place.

## Component model and actual behavior

Whole pages and copies 1–300, pages per sheet 1–8. Formula ceil(pages/impose) times copies rounds each copy separately.

### Worked walkthrough

Initial 24 pages, ten copies, four per sheet yields 60. Set 25: 70. Set copies two: 14, not ceil(50/4). Zero or fraction: INVALID and dash.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `70 sheets` at `#result`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native labeled inputs, output plus rounding explanation. Verify each copy rounding and error state; avoid assuming physical printing layout.

Abstract arithmetic only; no production printer or hazardous equipment instructions. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
