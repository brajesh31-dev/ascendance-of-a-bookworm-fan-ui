# Illustrated Imposition: data and state

Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits.

Initial summary: **4 UNIQUE PAGES · VALID**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#position` (select, Page position); options: Page 1, Page 2, Page 3, Page 4
- `#place` (button, Swap selected page into position)
- `#undo` (button, Undo)
- `#mode` (select, Preview); options: Both sides, Front, Back
- `#reset` (button, Reset order)

## Application outputs

- `#summary` (span)
- `#pages` (div)
- `#sheets` (div)
- `#reading` (div)
- `#status` (p, role=status)

The executable example expects `#reading` to become `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four immutable page identities and a permutation represent the booklet. A selected portrait is separate from target position. Place swaps the two entries and snapshots order, while view mode only chooses front, back or both. Front contains positions four and one; back contains two and three.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 UNIQUE PAGES · VALID |
| Example target | `#reading` |
| Example expected text | Reading order: Tuuli → Ferdinand → Lutz → Rozemyne |

No production print imposition, file export, persistent state or external action. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
