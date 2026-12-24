# Reading Checklist: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `reading-checklist/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Check the first reading task.

Expected: `1/4 DONE` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Read chapter: one of four. Select Choose volume: two. Uncheck first task: one. Clear: zero. Check meter value and text together.

Native wrapping labels make activation possible through text, click and Space. Textual count complements progress bar. Do not assume completion saves on reload.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real reading history, assignment submission or external persistence.
