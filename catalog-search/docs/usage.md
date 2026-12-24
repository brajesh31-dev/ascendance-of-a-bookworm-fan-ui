# Catalog Search: usage

Filter original fictional book titles by genre and search text.

## Quick walkthrough

Intersect the Nature genre and Cloud query.

1. Set `#genre` to `Nature`.
2. Set `#search` to `Cloud`.

The sample should display **1 BOOKS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Choose Nature: Garden Folio and Cloud Diary. Query Cloud: one. Query Paper: zero until choose All. Clear search to restore four. Leading whitespace affects substring match.

Model: Four fixed title/genre records. Filters are conjunctive; query lowercase substring, not trimmed; genre All allows every genre. Rows derived without modifying catalog.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 BOOKS`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No external search or real library catalogue, persistence or export.
