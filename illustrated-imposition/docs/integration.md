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

## Separate software-only v0.1.1 preview

This component is held source-only for the new v0.1.1 original-code-only preview: exact JS uses named franchise page identities and CSS hardcodes original fan-inspired sprite artwork. Existing original source and historical v0.1.0 artifacts remain unchanged; no new package installation command is supplied for this held chapter. Do not strip/reconstruct artwork or alter source data to bypass the hold.

For the illustrated source, HTML, CSS and JS are siblings; preserve relative paths and assets. The separate code-only preview is not a complete illustrated document. The immediately invoked script binds the companion DOM, not an importable runtime class, custom element or custom event bus. Vetted type declarations describe the native contract only. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Four immutable page identities and a permutation represent the booklet. A selected portrait is separate from target position. Place swaps the two entries and snapshots order, while view mode only chooses front, back or both. Front contains positions four and one; back contains two and three.

Serve the repository via loopback HTTP; open `illustrated-imposition/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#reading` for `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne`. A programmatic assignment alone is not an event. Repeat after Reload panel. Historical illustrated local source archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-illustrated-imposition`. Keep original illustrations at source paths. This chapter is held source-only for v0.1.1. No production print imposition, file export, persistent state or external action.
