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

For the separately proposed v0.1.1 original JS/CSS + vetted existing type declarations edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Only after individual eligibility and the exact approved artifact is verified published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-stained-glass-tiles@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical illustrated source uses sibling HTML, CSS, JS and assets; preserve its relative paths. The historical v0.1.0 source/registry records and illustrated local archive remain unchanged, with original fan-inspired art and rights notice. The separately proposed v0.1.1 code-only artifact, subject to individual audit and exact verification, preserves original JS/CSS and vetted existing type-only declarations plus required metadata/license/notices. It excludes HTML, raster/neutral art, examples and other source presentation assets. Supply a compatible standalone DOM skeleton matching the documented selectors and your own authorized decoration. The component package subpaths are planned as script `.` or `./script.js`, style `./style.css`, type-only selector declarations `./types`; umbrella equivalents `./stained-glass-tiles`, `./stained-glass-tiles/style.css`, `./stained-glass-tiles/types`. Resolve browser script/style without executing in a Node environment; no runtime class, framework export or auto-mount is asserted. No public npm submission or new publication is claimed. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

12 numeric positions in a 3×4 grid, initial zero, colors sapphire/rose/gold. Click cycles modulo three. Mirror option also sets paired column in same row. Color count counts entries not equal zero.

Serve the repository via loopback HTTP; open `stained-glass-tiles/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `2 COLORED`. A programmatic assignment alone is not an event. Repeat after Reload panel. The historical illustrated source preserves the full standalone layout. For the proposed v0.1.1 artifact, resolve the original browser script and stylesheet via package subpaths and serve alongside your same-origin host markup. Existing examples/fixtures remain source documentation. Vetted existing type-only declarations describe selectors through `./types` (umbrella `./stained-glass-tiles/types`), not a runtime class or mount helper. Decorative visual pattern, no glass fabrication, image export or official illustration rights.
