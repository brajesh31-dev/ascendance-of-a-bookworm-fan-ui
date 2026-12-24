# Signature Fold Count: usage

Model how many four-page folded signatures are needed for a sample book and show unused pages.

## Quick walkthrough

Set eight pages to fill two four-page signatures.

1. Set `#count` to `8`.

The sample should display **0 blank pages** at `#extra`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial fourteen pages yield four signatures and two blank pages. Enter eight: two signatures, no blanks. Enter nine: three signatures, three blanks. Enter zero: INVALID, with previous derived view retained until a valid edit.

Model: Integer page quantity 1–80. Signature count is ceil(pages/4). Blank pages equal four times signature count minus page number. Each generated card represents one abstract folded signature.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `0 blank pages`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No printing instructions, financial estimate, file export or actual press integration.
