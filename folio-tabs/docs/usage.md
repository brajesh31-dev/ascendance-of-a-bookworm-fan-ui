# Folio Tabs: usage

Select and pin a folio section; clear pinned tabs independently while retaining selected page.

## Quick walkthrough

Select Gardens and pin its folio.

1. Activate `#tabs button:nth-child(3)`.
2. Activate `#pin`.

The sample should display **1 PINNED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Gardens, Pin twice: only one card. Select Library and Pin: two. Clear pins: zero, current page remains Library. Navigate Glossary independently.

Model: Four fixed sections Preface, Library, Gardens, Glossary. Selected index determines displayed folio; pin Set stores unique indices in insertion order. Clear empties pins but retains selection.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1 PINNED`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No bookmark persistence or synchronization, no reading record export.
