# Reading Overlap: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `reading-overlap/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Toggle Nature for Reader 2; two genres overlap.

Expected: `2 SHARED GENRES` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial Tales only. Toggle Reader 2 Nature: two common. Toggle Reader 1 Tales off: Nature only. Toggle Reader 1 Nature off: zero. Inspect selected states.

Named reader/genre buttons communicate selected state via aria-pressed, separate interests and common result. No color-only feedback dependence.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. Fictional comparison, not profiling real readers or recommending books; no storage or export.
