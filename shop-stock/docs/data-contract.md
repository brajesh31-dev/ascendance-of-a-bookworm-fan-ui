# Shop Stock: data and state

Calculate fictional book stock after restocking and sample sales.

Initial summary: **LIVE RESULT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#stock` (input, Initial books)
- `#arrival` (input, Arriving books)
- `#sold` (input, Sample sales)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

The executable example expects `#result` to become `22 books`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Runtime reads stock, arrival and sold with unary plus. An empty numeric field therefore becomes zero, and all three zero values meet the numeric bounds; this is not rejected as missing. Non-integer/out-of-range values instead show INVALID and an em dash rather than retaining the previous result. Negative output remains valid fictional arithmetic, not actual deficit authorization. No inventory service or sale occurs.

## State transitions and invariants

Whole numbers stock/arrival 0–200 and sold 0–400. Result equals stock plus arrival minus sold, valid negative means insufficient imaginary stock. Invalid input clears result.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | LIVE RESULT |
| Example target | `#result` |
| Example expected text | 22 books |

Fictional arithmetic only, no transactions, real inventory adjustments or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
