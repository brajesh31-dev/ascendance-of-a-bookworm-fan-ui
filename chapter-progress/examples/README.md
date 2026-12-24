# Chapter Progress: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `chapter-progress/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Complete half the twenty chapters.

Expected: `10 remaining` at `#remaining`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Default twenty/five gives 25%, fifteen remaining. Set ten: 50%, ten left. Set twenty: 100%, zero. Done 21 INVALID; restore zero for accepted 0%.

Native labeled number controls and actual progress element, numeric output distinguishes invalid from complete. Do not infer from stale progress under invalid state.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real completion measurement, school records or export.
