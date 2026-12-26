# Chapter Progress: embedding

After cloning the collection, serve its root over local HTTP and open `chapter-progress/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="chapter-progress/index.html" title="Chapter Progress interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./chapter-progress --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-chapter-progress-0.1.0.tgz
```

For the separately verified v0.1.1 original JS/CSS + vetted existing type declarations edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). The exact approved artifact is public on GitHub Packages; authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-chapter-progress@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and assets; preserve its relative paths. The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately verified v0.1.1 code-only artifact, individually audited and exactly verified, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The verified component package subpaths are script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./chapter-progress`, `./chapter-progress/style.css`, `./chapter-progress/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. GitHub Packages v0.1.1 is verified; no public npm submission has taken place. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Integer total 1–100, done 0–total. Progress element max/value and summary rounded percentage. Remaining equals total minus done. Invalid leaves last derived view and marks summary.

Serve the repository via loopback HTTP; open `chapter-progress/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#remaining` for `10 remaining`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated source preserves the full standalone layout. For the verified v0.1.1 artifact, resolve the original browser script and stylesheet via package subpaths and serve alongside your same-origin host markup. Existing examples/fixtures remain source documentation. Vetted existing type-only declarations describe selectors through `./types` (umbrella `./chapter-progress/types`), not a runtime class or mount helper. No real completion measurement, school records or export.
