# Signature Fold Count: embedding

After cloning the collection, serve its root over local HTTP and open `signature-fold-count/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="signature-fold-count/index.html" title="Signature Fold Count interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./signature-fold-count --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-signature-fold-count-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-signature-fold-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Integer page quantity 1–80. Signature count is ceil(pages/4). Blank pages equal four times signature count minus page number. Each generated card represents one abstract folded signature.

Serve the repository via loopback HTTP; open `signature-fold-count/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#extra` for `0 blank pages`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-signature-fold-count`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No printing instructions, financial estimate, file export or actual press integration.
