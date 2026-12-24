# Shelf Space: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `shelf-space/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Allocate sixty of eighty shelf units.

Expected: `20 cm` at `#remaining`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Initial eighty shelf and forty-eight used gives sixty percent and thirty-two centimeters. Enter sixty gives twenty centimeters. Enter ninety: OVER CAPACITY and minus ten remaining; full bar. Correct to eighty: zero remaining, one hundred percent.

Native range/number controls and text complement the visual bar. Negative remaining is intentional for a valid overcapacity scenario, not an input-error message.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No physical installation, real inventory or storage/persistence.
