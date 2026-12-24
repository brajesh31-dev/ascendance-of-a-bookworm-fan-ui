# Signature Fold Count: data and state

Model how many four-page folded signatures are needed for a sample book and show unused pages.

Initial summary: **4 SIGNATURES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#count` (input, Page count)

## Application outputs

- `#summary` (span)
- `#signature` (div)
- `#extra` (div)
- `#status` (p, role=status)

The executable example expects `#extra` to become `0 blank pages`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Integer page quantity 1–80. Signature count is ceil(pages/4). Blank pages equal four times signature count minus page number. Each generated card represents one abstract folded signature.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 SIGNATURES |
| Example target | `#extra` |
| Example expected text | 0 blank pages |

No printing instructions, financial estimate, file export or actual press integration. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
