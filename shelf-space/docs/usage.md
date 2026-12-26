# Shelf Space: usage

Visualize remaining shelf space from size and book widths with a live shelf bar.

## Quick walkthrough

Allocate sixty of eighty shelf units.

1. Set `#usedwidth` to `60`.

The sample should display **20 cm** at `#remaining`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial eighty shelf and forty-eight used gives sixty percent and thirty-two centimeters. Enter sixty gives twenty centimeters. Enter ninety: OVER CAPACITY and minus ten remaining; full bar. Correct to eighty: zero remaining, one hundred percent.

Model: Width constrained 10–200, used width 0–200. Remaining equals width minus used. Filled bar caps at full width; overcapacity status appears whenever used exceeds width.

**Boundary case to verify:** Actual source uses numeric coercion and range comparisons only: fractional values within limits are accepted even if browser step hints differ. Blank usedwidth becomes zero, blank width becomes zero and is invalid. Out-of-range input sets INVALID and returns before changing the previous bar/remaining text. Negative remaining under valid overcapacity is deliberate, not a physical safety assessment.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `20 cm`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No physical installation, real inventory or storage/persistence.
