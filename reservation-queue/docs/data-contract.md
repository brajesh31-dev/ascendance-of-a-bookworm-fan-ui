# Reservation Queue: data and state

Manage sample anonymous reservations for a fictional volume, serving first-in order.

Initial summary: **2 WAITING**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#alias` (input, Sample alias)
- `#join` (button, Add reservation)
- `#serve` (button, Serve first)

## Application outputs

- `#summary` (span)
- `#queue` (div)
- `#status` (p, role=status)

The executable example expects `#queue .card:first-child` to become `1. Reader B`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Array of exact trimmed case-sensitive aliases, initially Reader A then Reader B. Join rejects empty or duplicate alias. Serve shifts oldest item; button disabled when empty.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 2 WAITING |
| Example target | `#queue .card:first-child` |
| Example expected text | 1. Reader B |

Fictional aliases only, no waitlist contacts, reservation service or notifications. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
