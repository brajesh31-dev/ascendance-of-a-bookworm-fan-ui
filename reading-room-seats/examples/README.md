# Reading Room Seats: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `reading-room-seats/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Toggle the available second seat.

Expected: `1 CHOSEN` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Seat 2: one chosen. Select Seat 4: two. Seat 3 remains disabled. Toggle Seat 2 off: one. Clear: zero and reserved buttons stay disabled.

Named seat buttons, aria-pressed and actual disabled property. Summary counts chosen only, not reserved positions. No actual accessible seating claims.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No real booking, venue allocation, ticket purchase, notification or persistence.
