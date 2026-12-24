# Circulation Desk: data and state

Check sample library books out and return them locally with a clear inventory count.

Initial summary: **0 BORROWED · 3 AVAILABLE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#return` (button, Return all books)

## Application outputs

- `#summary` (span)
- `#books` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 BORROWED · 2 AVAILABLE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Three fixed titles. Borrowed Set stores title indices. Per-row button toggles borrowing and return; Return all clears Set. Invariant borrowed plus available is three.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 BORROWED · 3 AVAILABLE |
| Example target | `#summary` |
| Example expected text | 1 BORROWED · 2 AVAILABLE |

No actual circulation database, identities, notifications or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
