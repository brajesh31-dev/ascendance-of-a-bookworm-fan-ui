# Genre Sorting: data and state

Place each sample book into a genre shelf and check classifications.

Initial summary: **0/3 FILED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#book` (select, Book); options: Garden Folio, Paper Tales, Cloud Diary
- `#shelf` (select, Shelf); options: Nature, Tales
- `#place` (button, Place book)
- `#check` (button, Check shelves)

## Application outputs

- `#summary` (span)
- `#shelves` (div)
- `#status` (p, role=status)

The executable example expects `#status` to become `1/3 correctly filed`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Check computes current count only on that explicit click and writes #status; placing a book again updates shelves and summary but does not clear or refresh previous check result. Therefore an old correctly-filed count may be stale until Check again. Placement replaces existing title key; no removal, live library or actual categorization service.

## State transitions and invariants

Fixed titles Garden Folio/Paper Tales/Cloud Diary and expected genres Nature/Tales/Nature. Object keyed by title stores current shelf, Place replaces existing value. Check separately computes correctness.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/3 FILED |
| Example target | `#status` |
| Example expected text | 1/3 correctly filed |

Fictional educational sorting, no real catalog changes or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
