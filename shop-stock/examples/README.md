# Shop Stock: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `shop-stock/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Increase sample sales to twenty.

Expected: `22 books` at `#result`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Default 30+12−10=32. Sold twenty: twenty-two. Sold fifty: minus eight (valid arithmetic). Fraction or outside allowed bounds: INVALID/dash. Restore initial values.

Labeled native numbers; summary and signed result distinguish shortage from invalid input. Read note rather than assuming inventory service.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. Fictional arithmetic only, no transactions, real inventory adjustments or export.
