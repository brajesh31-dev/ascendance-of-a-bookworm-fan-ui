# Return Date: data and state

Calculate a fictional library due date from the selected checkout date and loan length.

Initial summary: **7 DAY LOAN**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#start` (input, Checkout date)
- `#days` (input, Loan days)

## Application outputs

- `#summary` (span)
- `#due` (div)
- `#status` (p, role=status)

The executable example expects `#due` to become `2027-01-01`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Native date plus whole loan length 1–60; UTC noon avoids DST edge in date arithmetic. Due date is selected date plus interval, not inclusive counting.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 7 DAY LOAN |
| Example target | `#due` |
| Example expected text | 2027-01-01 |

Fictional arithmetic; no real due date notices, legal lending terms or calendar integration. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
