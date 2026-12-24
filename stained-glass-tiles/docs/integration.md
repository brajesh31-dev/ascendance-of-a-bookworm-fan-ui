# Stained Glass Tiles: embedding

After cloning the collection, serve its root over local HTTP and open `stained-glass-tiles/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="stained-glass-tiles/index.html" title="Stained Glass Tiles interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./stained-glass-tiles --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-stained-glass-tiles-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-stained-glass-tiles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

12 numeric positions in a 3×4 grid, initial zero, colors sapphire/rose/gold. Click cycles modulo three. Mirror option also sets paired column in same row. Color count counts entries not equal zero.

Serve the repository via loopback HTTP; open `stained-glass-tiles/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 COLORED`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-stained-glass-tiles`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. Decorative visual pattern, no glass fabrication, image export or official illustration rights.
