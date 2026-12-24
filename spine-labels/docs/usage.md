# Spine Labels: usage

Generate a live book spine label using a short title and shelf identifier.

## Quick walkthrough

Update the book spine title and shelf code.

1. Set `#title` to `Cloud`.
2. Set `#code` to `B-4`.

The sample should display **B-4** at `#shelf-out`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set title Cloud and code B-4; inspect respective nodes. Change color and inspect actual background. Blank title leaves code intact, no validation error. Use fictional labels only.

Model: Title, shelf code and native hex color project into text nodes and inline spine background. No string is interpreted as HTML. Summary remains LIVE SPINE.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `B-4`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No barcode, book database, label file generation or printing.
