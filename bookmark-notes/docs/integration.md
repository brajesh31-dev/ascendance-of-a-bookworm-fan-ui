# Bookmark Notes: embedding

After cloning the collection, serve its root over local HTTP and open `bookmark-notes/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="bookmark-notes/index.html" title="Bookmark Notes interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./bookmark-notes --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-bookmark-notes-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-bookmark-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Map keyed by integer page 1–200; note trimmed and required. Save overwrites existing page entry. DOM cards sort page ascending; export emits Map pairs in insertion order.

Serve the repository via loopback HTTP; open `bookmark-notes/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `1 NOTES`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-bookmark-notes`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. Explicit bookmark-notes.json download of [page,note] pairs only. Avoid sensitive notes; no import, remote upload or sync.
