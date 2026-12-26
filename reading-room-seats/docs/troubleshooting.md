# Reading Room Seats: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Toggle the available second seat.

Expected result: `#summary` contains `1 CHOSEN`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/reading-room-seats.webp` exists in the illustrated source checkout; the verified exact JS/CSS and vetted type-only v0.1.1 artifact intentionally includes no raster or neutral artwork or host HTML. Supply compatible markup and independently authorized decoration. The source gallery remains separate from code-only distribution.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=reading-room-seats node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named seat buttons, aria-pressed and actual disabled property. Summary counts chosen only, not reserved positions. No actual accessible seating claims.

A reliable reproduction uses this sequence: Select Seat 2: one chosen. Select Seat 4: two. Seat 3 remains disabled. Toggle Seat 2 off: one. Clear: zero and reserved buttons stay disabled.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real booking, venue allocation, ticket purchase, notification or persistence.
