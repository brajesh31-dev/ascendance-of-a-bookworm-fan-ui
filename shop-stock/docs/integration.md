# Shop Stock: embedding

After cloning the collection, serve its root over local HTTP and open `shop-stock/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="shop-stock/index.html" title="Shop Stock interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./shop-stock --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-shop-stock-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-shop-stock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Whole numbers stock/arrival 0–200 and sold 0–400. Result equals stock plus arrival minus sold, valid negative means insufficient imaginary stock. Invalid input clears result.

Serve the repository via loopback HTTP; open `shop-stock/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#result` for `22 books`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-shop-stock`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. Fictional arithmetic only, no transactions, real inventory adjustments or export.
