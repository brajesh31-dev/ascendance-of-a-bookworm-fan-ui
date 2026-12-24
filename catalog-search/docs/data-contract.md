# Catalog Search: data and state

Filter original fictional book titles by genre and search text.

Initial summary: **4 BOOKS**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#search` (input, Search)
- `#genre` (select, Genre); options: All, Nature, Tales

## Application outputs

- `#summary` (span)
- `#catalog` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 BOOKS`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four fixed title/genre records. Filters are conjunctive; query lowercase substring, not trimmed; genre All allows every genre. Rows derived without modifying catalog.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 4 BOOKS |
| Example target | `#summary` |
| Example expected text | 1 BOOKS |

No external search or real library catalogue, persistence or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
