# Print Sheet Count: data and state

Estimate sample paper sheet count for an edition from page quantity and pages per sheet.

Initial summary: **LIVE RESULT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#pages` (input, Pages per volume)
- `#count` (input, Edition copies)
- `#impose` (input, Pages per sheet)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

The executable example expects `#result` to become `70 sheets`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Blank number fields coerce to zero and fall below the positive allowed bounds, therefore INVALID. Formula rounds each copy independently, not total book pages combined. The calculation is a toy count; it does not define actual duplex imposition, layout capacity, paper size or print production procedure.

## State transitions and invariants

Whole pages and copies 1–300, pages per sheet 1–8. Formula ceil(pages/impose) times copies rounds each copy separately.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | LIVE RESULT |
| Example target | `#result` |
| Example expected text | 70 sheets |

Abstract arithmetic only; no production printer or hazardous equipment instructions. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
