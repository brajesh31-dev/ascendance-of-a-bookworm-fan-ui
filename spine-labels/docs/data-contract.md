# Spine Labels: data and state

Generate a live book spine label using a short title and shelf identifier.

Initial summary: **LIVE SPINE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#title` (input, Title)
- `#code` (input, Shelf code)
- `#color` (select, Color); options: Sapphire, Rose

## Application outputs

- `#summary` (span)
- `#spine` (div)
- `#title-out` (strong)
- `#shelf-out` (span)
- `#status` (p, role=status)

The executable example expects `#shelf-out` to become `B-4`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Title, shelf code and native hex color project into text nodes and inline spine background. No string is interpreted as HTML. Summary remains LIVE SPINE.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | LIVE SPINE |
| Example target | `#shelf-out` |
| Example expected text | B-4 |

No barcode, book database, label file generation or printing. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
