# Folio Tabs: data and state

Select and pin a folio section; clear pinned tabs independently while retaining selected page.

Initial summary: **0 PINNED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#pin` (button, Pin selected tab)
- `#clear` (button, Clear pins)

## Application outputs

- `#summary` (span)
- `#tabs` (div)
- `#page` (div)
- `#pins` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 PINNED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four fixed sections Preface, Library, Gardens, Glossary. Selected index determines displayed folio; pin Set stores unique indices in insertion order. Clear empties pins but retains selection.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 PINNED |
| Example target | `#summary` |
| Example expected text | 1 PINNED |

No bookmark persistence or synchronization, no reading record export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
