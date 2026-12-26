# Book Box Packing: data and state

Preview number of sample book boxes and books in the final box.

Initial summary: **3 BOXES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#books` (input, Books)
- `#capacity` (input, Books per box)

## Application outputs

- `#summary` (span)
- `#boxes` (div)
- `#last` (div)
- `#status` (p, role=status)

The executable example expects `#last` to become `Last box: 7 books`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

On invalid input, runtime changes only #summary to INVALID and returns before rebuilding #boxes or #last. Both previous box list and last-box text can remain stale together, not just the cards. Check summary before interpreting derived output; return to valid positive whole inputs to redraw. The input is not a real box capacity or safe-load instruction.

## State transitions and invariants

Whole book count 1–100 and capacity 1–25. Ceil(books/capacity) boxes; each card count min(capacity, remaining). Last count is books−(boxes−1)×capacity.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 3 BOXES |
| Example target | `#last` |
| Example expected text | Last box: 7 books |

No physical load limits, transportation, real inventory or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
