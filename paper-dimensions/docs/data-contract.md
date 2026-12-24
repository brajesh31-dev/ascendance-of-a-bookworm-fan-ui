# Paper Dimensions: data and state

Preview an abstract page shape with adjustable width and height and calculated area.

Initial summary: **12 × 18**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#width` (input, Width units)
- `#height` (input, Height units)

## Application outputs

- `#summary` (span)
- `#paper` (div)
- `#area` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `20 × 18`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Two bounded native inputs set width percentage relative to maximum thirty, aspect ratio width/height and area product. Geometry changes while illustration is decorative.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 12 × 18 |
| Example target | `#summary` |
| Example expected text | 20 × 18 |

Abstract geometry only; not physical printing dimensions, file export or fabrication instructions. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
