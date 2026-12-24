# Chapter Progress: usage

Mark completed chapter count and see verified percentage and remaining chapters.

## Quick walkthrough

Complete half the twenty chapters.

1. Set `#done` to `10`.

The sample should display **10 remaining** at `#remaining`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Default twenty/five gives 25%, fifteen remaining. Set ten: 50%, ten left. Set twenty: 100%, zero. Done 21 INVALID; restore zero for accepted 0%.

Model: Integer total 1–100, done 0–total. Progress element max/value and summary rounded percentage. Remaining equals total minus done. Invalid leaves last derived view and marks summary.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `10 remaining`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No real completion measurement, school records or export.
