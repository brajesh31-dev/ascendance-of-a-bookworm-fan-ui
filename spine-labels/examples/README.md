# Spine Labels: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `spine-labels/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Update the book spine title and shelf code.

Expected: `B-4` at `#shelf-out`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set title Cloud and code B-4; inspect respective nodes. Change color and inspect actual background. Blank title leaves code intact, no validation error. Use fictional labels only.

Native labeled inputs; text labels remain independent of color. Check long title wrapping and contrast after setting a light color.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No barcode, book database, label file generation or printing.
