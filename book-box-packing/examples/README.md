# Book Box Packing: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `book-box-packing/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Fit fourteen sample books into two boxes of seven.

Expected: `Last box: 7 books` at `#last`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Default fourteen/five: three boxes with 5,5,4. Capacity seven: two boxes, last seven. Capacity twenty: one, last fourteen. Zero invalid; prior cards may remain until valid correction.

Native labels and explicit counts; card arrangement is decorative. Read INVALID summary before relying on last valid output.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No physical load limits, transportation, real inventory or export.
