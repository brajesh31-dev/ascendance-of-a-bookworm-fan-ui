# Bookplate Design: embedding

After cloning the collection, serve its root over local HTTP and open `bookplate-design/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="bookplate-design/index.html" title="Bookplate Design interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./bookplate-design --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-bookplate-design-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-bookplate-design@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Label string, ornament option and border style are projected directly into an original plate with textContent, inline borderStyle and uppercase style summary.

Serve the repository via loopback HTTP; open `bookplate-design/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#name` for `Study shelf`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-bookplate-design`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No trademark artwork, image export, physical manufacture or external service.
