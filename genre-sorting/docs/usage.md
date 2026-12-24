# Genre Sorting: usage

Place each sample book into a genre shelf and check classifications.

## Quick walkthrough

File the initial Garden Folio under Nature and check.

1. Activate `#place`.
2. Activate `#check`.

The sample should display **1/3 correctly filed** at `#status`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Place initial Garden under Nature; Check one correct. Select Tales then place same title; still one filed but zero correct. Refile Nature; add Paper Tales under Tales; Check two correct.

Model: Fixed titles Garden Folio/Paper Tales/Cloud Diary and expected genres Nature/Tales/Nature. Object keyed by title stores current shelf, Place replaces existing value. Check separately computes correctness.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `1/3 correctly filed`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Fictional educational sorting, no real catalog changes or persistence.
