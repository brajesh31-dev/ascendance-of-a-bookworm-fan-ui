# Reading Timer: embedding

After cloning the collection, serve its root over local HTTP and open `reading-timer/examples/`. The example's iframe loads `../index.html` same-origin; it has no external dependencies.

```html
<iframe src="reading-timer/index.html" title="Reading Timer interactive panel"></iframe>
```

For a local archive, install the component in another npm project:

```sh
npm pack ./reading-timer --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-reading-timer-0.1.0.tgz
```

For the code-only GitHub Packages edition, see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md). Once published, authenticate and run:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-timer@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The HTML, CSS and JS are sibling files. Keep their relative paths and asset directory intact; do not import the script as a framework package. The DOM contract for the sample is in [controls.json](../contracts/controls.json) and [component.d.ts](../types/component.d.ts).

## Worked integration and source boundaries

Remaining and total seconds start at 30. Valid integer input 1–3600 sets both and stops timer, Start sets local one-second interval, Pause stops, Reset restores total. Zero remaining stops and marks COMPLETE.

Serve the repository via loopback HTTP; open `reading-timer/examples/` and press Run sample once Ready is shown. The iframe harness dispatches actual native input/change or click events and checks `#clock` for `0:02`. A programmatic assignment alone is not an event. Repeat after Reload panel. Installed archives preserve the sibling file layout under `node_modules/@brajesh31-dev/ascendance-of-a-bookworm-reading-timer`. Keep illustrations in the same asset paths; use neutral code-only edition for software distribution. No precise timer guarantee, medical or official timing, reminders, persistence or sound.
