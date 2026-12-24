# Bookmark Notes: usage

Attach a local reflection to a page number, edit it by saving again and export JSON.

## Quick walkthrough

Replace the existing note at the same page rather than duplicating it.

1. Activate `#save`.
2. Set `#note` to `Revised note`.
3. Activate `#save`.

The sample should display **1 NOTES** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Save prefilled note on page twelve. Edit Revised note and save same page; count one. Add page two; displayed first, export ordering follows insertion. Remove page twelve via named button.

Model: Map keyed by integer page 1–200; note trimmed and required. Save overwrites existing page entry. DOM cards sort page ascending; export emits Map pairs in insertion order.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 NOTES`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Explicit bookmark-notes.json download of [page,note] pairs only. Avoid sensitive notes; no import, remote upload or sync.
