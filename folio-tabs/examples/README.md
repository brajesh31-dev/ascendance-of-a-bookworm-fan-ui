# Folio Tabs: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `folio-tabs/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Select Gardens and pin its folio.

Expected: `1 PINNED` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Gardens, Pin twice: only one card. Select Library and Pin: two. Clear pins: zero, current page remains Library. Navigate Glossary independently.

Named tab-like buttons use aria-pressed, not an ARIA tab widget; keyboard Enter selects and restores focus. Pin/Clear have separate action labels.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No bookmark persistence or synchronization, no reading record export.
