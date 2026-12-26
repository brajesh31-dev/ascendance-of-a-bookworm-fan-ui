# Signature Fold Count

Model how many four-page folded signatures are needed for a sample book and show unused pages.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing historical illustrated local source archive (not the new code-only preview): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-signature-fold-count-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and package/release records are unchanged. The separate planned v0.1.1 preview is exact eligible original JS/CSS plus vetted existing type-only DOM declarations, package metadata and software notices. No HTML, artwork, neutral SVG replacement, examples, named fixtures or applications. Consumer supplies compatible authorized markup; declarations do not establish runtime module exports.

After actual verified v0.1.1 GitHub Packages publication and authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-signature-fold-count@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a current registry availability claim. Public npm preparation is separate; actual npmjs.org submission is deferred.

## Component model and actual behavior

Integer page quantity 1–80. Signature count is ceil(pages/4). Blank pages equal four times signature count minus page number. Each generated card represents one abstract folded signature.

### Source-specific state boundary

Invalid native page count sets INVALID and returns before changing prior signature cards/blank-page display. A retained count is not valid while summary says INVALID; integer input is required. No actual physical printing or folding specification.

### Worked walkthrough

Initial fourteen pages yield four signatures and two blank pages. Enter eight: two signatures, no blanks. Enter nine: three signatures, three blanks. Enter zero: INVALID, with previous derived view retained until a valid edit.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `0 blank pages` at `#extra`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native labeled number input, summary plus explicit blank-count text. Do not infer validity from cards alone when summary says INVALID.

No printing instructions, financial estimate, file export or actual press integration. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
