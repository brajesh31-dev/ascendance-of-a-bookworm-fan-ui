# Shelf Space: data and state

Visualize remaining shelf space from size and book widths with a live shelf bar.

Initial summary: **60% OCCUPIED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#width` (input, Shelf width (sample cm))
- `#usedwidth` (input, Occupied width)

## Application outputs

- `#summary` (span)
- `#shelf` (div)
- `#used` (div)
- `#remaining` (div)
- `#status` (p, role=status)

The executable example expects `#remaining` to become `20 cm`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Width constrained 10–200, used width 0–200. Remaining equals width minus used. Filled bar caps at full width; overcapacity status appears whenever used exceeds width.

**Input-validation and retained-view edge:** Actual source uses numeric coercion and range comparisons only: fractional values within limits are accepted even if browser step hints differ. Blank usedwidth becomes zero, blank width becomes zero and is invalid. Out-of-range input sets INVALID and returns before changing the previous bar/remaining text. Negative remaining under valid overcapacity is deliberate, not a physical safety assessment.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 60% OCCUPIED |
| Example target | `#remaining` |
| Example expected text | 20 cm |

No physical installation, real inventory or storage/persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
