# Typesetter Proof: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `typesetter-proof/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Set type size twenty-four and double leading.

Expected: `24 PX · 2 LEADING` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Set 24px and leading 2, inspect summary and actual computed line-height. Choose another system font then compare readability. Return to 18 and 1.5; check at 320 width.

Standard native selection keyboard plus text summary. System font availability may differ; avoid relying on exact text wrapping across platforms.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No official book text, font license bundle, file export or production proofing.
