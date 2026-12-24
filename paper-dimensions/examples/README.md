# Paper Dimensions: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `paper-dimensions/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Change the abstract page width to twenty.

Expected: `20 × 18` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial twelve by eighteen gives 216 square units. Width twenty gives twenty by eighteen and 360. Adjust height ten to compare aspect and area 200. Change back and inspect layout at narrow widths.

Labeled native range inputs support standard arrows; dimensions and product are textual, not reliant on shape. Check focus and text wrap.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. Abstract geometry only; not physical printing dimensions, file export or fabrication instructions.
