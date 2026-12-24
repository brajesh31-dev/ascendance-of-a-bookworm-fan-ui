# Return Date: usage

Calculate a fictional library due date from the selected checkout date and loan length.

## Quick walkthrough

Add eight days to a fixed December sample date.

1. Set `#start` to `2026-12-24`.
2. Set `#days` to `8`.

The sample should display **2027-01-01** at `#due`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set 2026-12-24 and eight days: 2027-01-01. Set one day: December 25. Clear date or set zero: INVALID; previous due display may remain, so heed summary. Restore valid value.

Model: Native date plus whole loan length 1–60; UTC noon avoids DST edge in date arithmetic. Due date is selected date plus interval, not inclusive counting.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2027-01-01`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Fictional arithmetic; no real due date notices, legal lending terms or calendar integration.
