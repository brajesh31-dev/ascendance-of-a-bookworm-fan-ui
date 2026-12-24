# Reservation Queue: usage

Manage sample anonymous reservations for a fictional volume, serving first-in order.

## Quick walkthrough

Join as Reader C and serve first-in Reader A.

1. Activate `#join`.
2. Activate `#serve`.

The sample should display **1. Reader B** at `#queue .card:first-child`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Join Reader C, repeat: three and duplicate status. Serve: Reader B is first. Serve remaining until empty; Serve disabled. Previously served alias may join again.

Model: Array of exact trimmed case-sensitive aliases, initially Reader A then Reader B. Join rejects empty or duplicate alias. Serve shifts oldest item; button disabled when empty.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1. Reader B`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Fictional aliases only, no waitlist contacts, reservation service or notifications.
