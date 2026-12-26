# Illuminated Palette

Build an original ornamental color strip with three adjustable inks and export palette values.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing historical illustrated local source archive (not the new code-only preview): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-illuminated-palette-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and package/release records are unchanged. The separate planned v0.1.1 preview is exact eligible original JS/CSS plus vetted existing type-only DOM declarations, package metadata and software notices. No HTML, artwork, neutral SVG replacement, examples, named fixtures or applications. Consumer supplies compatible authorized markup; declarations do not establish runtime module exports.

After actual verified v0.1.1 GitHub Packages publication and authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-illuminated-palette@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a current registry availability claim. Public npm preparation is separate; actual npmjs.org submission is deferred.

## Component model and actual behavior

Three native color hex values blue, rose, gold, rendered as swatches with visible hex strings. Distinct count uses Set; export downloads array in original control order.

### Source-specific state boundary

Distinct count compares exact native hex values, not perceived colors or contrast ratios. Swatch foreground is fixed white in existing source, so independently inspect contrast for custom light backgrounds. JSON is three values in control order, including repeats, pretty-printed and with trailing newline. Use only local fictional palette values.

### Worked walkthrough

Initial three inks. Set rose equal to blue #263d61: two distinct. Set gold to same: one. Choose distinct gold again and export; inspect three-element JSON with repeated blue retained.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `2 DISTINCT INKS` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native color picker, visible code labels and distinct count. The summary detects equality, not contrast; swatch text may require contrast review for custom colors.

Explicit illuminated-palette.json download only; no automatic upload, import or color certification. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
