# Illustrated Imposition: embedding

After cloning the collection, serve its root over local HTTP and open `illustrated-imposition/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="illustrated-imposition/index.html" title="Illustrated Imposition interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./illustrated-imposition --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-illustrated-imposition-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-illustrated-imposition@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four immutable page identities and a permutation represent the booklet. A selected portrait is separate from target position. Place swaps the two entries and snapshots order, while view mode only chooses front, back or both. Front contains positions four and one; back contains two and three.

Serve the repository via loopback HTTP; open `illustrated-imposition/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#reading` for `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-illustrated-imposition`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No production print imposition, file export, persistent state or external action.
