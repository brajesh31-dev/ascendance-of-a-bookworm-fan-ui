# Fictional Token Price: embedding

After cloning the collection, serve its root over local HTTP and open `fictional-token-price/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="fictional-token-price/index.html" title="Fictional Token Price interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./fictional-token-price --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-fictional-token-price-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-fictional-token-price@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Whole unit 1–100, count 1–40, fixed discount 0–100. Result max(0,unit×quantity−discount). Invalid values clear result; valid overdiscount floors to zero.

Serve the repository via loopback HTTP; open `fictional-token-price/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#result` for `44 tokens`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-fictional-token-price`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. Fictional copper tokens, no real currency, financial advice, transaction or storage.
