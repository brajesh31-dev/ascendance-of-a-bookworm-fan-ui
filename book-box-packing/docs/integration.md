# Book Box Packing: embedding

After cloning the collection, serve its root over local HTTP and open `book-box-packing/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="book-box-packing/index.html" title="Book Box Packing interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./book-box-packing --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-book-box-packing-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-book-box-packing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Whole book count 1–100 and capacity 1–25. Ceil(books/capacity) boxes; each card count min(capacity, remaining). Last count is books−(boxes−1)×capacity.

Serve the repository via loopback HTTP; open `book-box-packing/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#last` for `Last box: 7 books`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-book-box-packing`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No physical load limits, transportation, real inventory or export.
