# Illustrated Imposition: usage

Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits.

## Quick walkthrough

Swap Tuuli into the first page and inspect the new reading order with only the back sheet displayed.

1. Activate `[aria-label="Tuuli · cover"]`.
2. Activate `#place`.
3. Set `#mode` to `back`.

The sample should display **Reading order: Tuuli → Ferdinand → Lutz → Rozemyne** at `#reading`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Select Tuuli cover using Enter; focus returns to her button. Place at the default first position; Reading order begins Tuuli and ends Rozemyne. Inspect FRONT Page 4 Rozemyne. Switch mode to Back; inspect Page 2 Ferdinand and Page 3 Lutz. Undo restores order without changing viewing mode.

Model: Four immutable page identities and a permutation represent the booklet. A selected portrait is separate from target position. Place swaps the two entries and snapshots order, while view mode only chooses front, back or both. Front contains positions four and one; back contains two and three.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No production print imposition, file export, persistent state or external action.
