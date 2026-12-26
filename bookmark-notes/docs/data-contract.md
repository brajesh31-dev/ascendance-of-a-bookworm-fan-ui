# Bookmark Notes: data and state

Attach a local reflection to a page number, edit it by saving again and export JSON.

Initial summary: **0 NOTES**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#page` (input, Page)
- `#note` (textarea, Reflection)
- `#save` (button, Save note)
- `#export` (button, Export notes)

## Application outputs

- `#summary` (span)
- `#notes` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 NOTES`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Blank/invalid Save writes Enter page and note, and subsequent valid saves or removals do not explicitly clear that status. Cards display page ascending, whereas the existing download serializes Map pairs in insertion order; replacing a note for an existing page does not move its Map key. Export is available even when empty (empty array). Keep personal/private notes and protected excerpts out of examples and only export deliberately authorized fictional content.

## State transitions and invariants

Map keyed by integer page 1–200; note trimmed and required. Save overwrites existing page entry. DOM cards sort page ascending; export emits Map pairs in insertion order.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 NOTES |
| Example target | `#summary` |
| Example expected text | 1 NOTES |

Explicit bookmark-notes.json download of [page,note] pairs only. Avoid sensitive notes; no import, remote upload or sync. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
