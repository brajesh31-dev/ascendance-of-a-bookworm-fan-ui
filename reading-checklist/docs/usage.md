# Reading Checklist: usage

Track completion of sample reading tasks with a progress indicator.

## Quick walkthrough

Check the first reading task.

1. Activate `#tasks input:nth-of-type(1)`.

The sample should display **1/4 DONE** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Read chapter: one of four. Select Choose volume: two. Uncheck first task: one. Clear: zero. Check meter value and text together.

Model: Four fixed task checkboxes; checked DOM flags are local state. Progress and summary count checked flags. Clear explicitly unchecks each task.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/4 DONE`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No real reading history, assignment submission or external persistence.
