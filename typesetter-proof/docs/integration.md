# Typesetter Proof: embedding

After cloning the collection, serve its root over local HTTP and open `typesetter-proof/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="typesetter-proof/index.html" title="Typesetter Proof interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./typesetter-proof --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-typesetter-proof-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-typesetter-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Native range font size, selected line-height and font-family controls modify original sample paragraph inline. Summary names size and leading. No downloaded fonts required.

Serve the repository via loopback HTTP; open `typesetter-proof/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#summary` for `24 PX · 2 LEADING`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-typesetter-proof`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No official book text, font license bundle, file export or production proofing.
