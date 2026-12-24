# Illuminated Palette: data and state

Build an original ornamental color strip with three adjustable inks and export palette values.

Initial summary: **3 DISTINCT INKS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#blue` (input, Sapphire)
- `#rose` (input, Rose)
- `#gold` (input, Gold)
- `#export` (button, Export palette)

## Application outputs

- `#summary` (span)
- `#swatches` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 DISTINCT INKS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three native color hex values blue, rose, gold, rendered as swatches with visible hex strings. Distinct count uses Set; export downloads array in original control order.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 3 DISTINCT INKS |
| Example target | `#summary` |
| Example expected text | 2 DISTINCT INKS |

Explicit illuminated-palette.json download only; no automatic upload, import or color certification. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
