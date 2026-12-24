# Reading Room Seats: usage

Reserve sample library event seats on a simple room map with reserved positions disabled.

## Quick walkthrough

Toggle the available second seat.

1. Activate `[aria-label="Seat 2"]`.

The sample should display **1 CHOSEN** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Seat 2: one chosen. Select Seat 4: two. Seat 3 remains disabled. Toggle Seat 2 off: one. Clear: zero and reserved buttons stay disabled.

Model: 12 fixed numbered buttons; indices two and six (seats 3 and 7) reserved and disabled. Selected Set tracks available indices, Clear empties selected only.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 CHOSEN`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No real booking, venue allocation, ticket purchase, notification or persistence.
