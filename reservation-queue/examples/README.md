# Reservation Queue: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `reservation-queue/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Join as Reader C and serve first-in Reader A.

Expected: `1. Reader B` at `#queue .card:first-child`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Join Reader C, repeat: three and duplicate status. Serve: Reader B is first. Serve remaining until empty; Serve disabled. Previously served alias may join again.

Native text field, Join/Serve buttons and numbered visible queue; summary reports waiting count, status names served or conflict.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. Fictional aliases only, no waitlist contacts, reservation service or notifications.
