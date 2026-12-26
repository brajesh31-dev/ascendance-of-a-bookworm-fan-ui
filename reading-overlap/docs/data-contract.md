# Reading Overlap: data and state

Compare two sample readers’ selected genres and show their common preferences only.

Initial summary: **1 SHARED GENRES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets



## Application outputs

- `#summary` (span)
- `#common` (div)
- `#choices` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 SHARED GENRES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

The two sets are independent and stable in local memory; only the common-list DOM is rebuilt each toggle. Choice button identity remains, and aria-pressed changes for the clicked button. No custom model event is dispatched, no actual reader identity or matching service; intersection uses the fixed genre order.

## State transitions and invariants

Two Sets of genre indices; initial Nature,Tales and Tales,Poetry. Toggling updates set and aria-pressed; common array is intersection in genre order.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 1 SHARED GENRES |
| Example target | `#summary` |
| Example expected text | 2 SHARED GENRES |

Fictional comparison, not profiling real readers or recommending books; no storage or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
