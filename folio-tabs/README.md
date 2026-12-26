# Folio Tabs

Select and pin a folio section; clear pinned tabs independently while retaining selected page.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing historical illustrated local source archive (not the new code-only preview): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-folio-tabs-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and package/release records are unchanged. The separate planned v0.1.1 preview is exact eligible original JS/CSS plus vetted existing type-only DOM declarations, package metadata and software notices. No HTML, artwork, neutral SVG replacement, examples, named fixtures or applications. Consumer supplies compatible authorized markup; declarations do not establish runtime module exports.

After actual verified v0.1.1 GitHub Packages publication and authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-folio-tabs@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a current registry availability claim. Public npm preparation is separate; actual npmjs.org submission is deferred.

## Component model and actual behavior

Four fixed sections Preface, Library, Gardens, Glossary. Selected index determines displayed folio; pin Set stores unique indices in insertion order. Clear empties pins but retains selection.

### Source-specific state boundary

The pin set has insertion order and unique existing section indices. Clicking Pin repeatedly is accepted without duplicating cards, and Clear pins does not change selected section. Rebuilt selection buttons restore focus on tab activation only; the controls are native pressed buttons, not ARIA tablist/panel roles.

### Worked walkthrough

Select Gardens, Pin twice: only one card. Select Library and Pin: two. Clear pins: zero, current page remains Library. Navigate Glossary independently.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 PINNED` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named tab-like buttons use aria-pressed, not an ARIA tab widget; keyboard Enter selects and restores focus. Pin/Clear have separate action labels.

No bookmark persistence or synchronization, no reading record export. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
