# Bookplate Design

Create an original bookplate with a label, decorative motif and border style.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing historical illustrated local source archive (not the new code-only preview): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-bookplate-design-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and package/release records are unchanged. The separate planned v0.1.1 preview is exact eligible original JS/CSS plus vetted existing type-only DOM declarations, package metadata and software notices. No HTML, artwork, neutral SVG replacement, examples, named fixtures or applications. Consumer supplies compatible authorized markup; declarations do not establish runtime module exports.

After actual verified v0.1.1 GitHub Packages publication and authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-bookplate-design@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a current registry availability claim. Public npm preparation is separate; actual npmjs.org submission is deferred.

## Component model and actual behavior

Label string, ornament option and border style are projected directly into an original plate with textContent, inline borderStyle and uppercase style summary.

### Source-specific state boundary

The native select inputs use input event, not a change-only programmatic assignment. Literal label and ornament values render via textContent; blank input remains blank. Border is CSS style only; no SVG download, image file or real ownership credential.

### Worked walkthrough

Set label Study shelf; select dashed border, inspect name and actual CSS border. Choose a new ornament and compare motif. Empty label removes text without removing ornament. Re-enter label.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `Study shelf` at `#name`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native text and selects expose explicit labels. Decorative motif is supplementary; status names border not color. Check long text wrapping without truncating controls.

No trademark artwork, image export, physical manufacture or external service. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
