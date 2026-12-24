# Print Sheet Count: embedding

After cloning the collection, serve its root over local HTTP and open `print-sheet-count/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="print-sheet-count/index.html" title="Print Sheet Count interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./print-sheet-count --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-print-sheet-count-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-print-sheet-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Whole pages and copies 1–300, pages per sheet 1–8. Formula ceil(pages/impose) times copies rounds each copy separately.

Serve the repository via loopback HTTP; open `print-sheet-count/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#result` for `70 sheets`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-print-sheet-count`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. Abstract arithmetic only; no production printer or hazardous equipment instructions.
