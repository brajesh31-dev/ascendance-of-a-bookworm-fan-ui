# Circulation Desk: usage

Check sample library books out and return them locally with a clear inventory count.

## Quick walkthrough

Borrow Garden Folio from the fictional library.

1. Activate `#books .row:first-child button`.

The sample should display **1 BORROWED · 2 AVAILABLE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Borrow Garden Folio: one borrowed two available. Borrow Cloud Diary: two borrowed. Return Garden: one. Return all: zero. Check button text changes with state.

Model: Three fixed titles. Borrowed Set stores title indices. Per-row button toggles borrowing and return; Return all clears Set. Invariant borrowed plus available is three.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 BORROWED · 2 AVAILABLE`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No actual circulation database, identities, notifications or persistence.
