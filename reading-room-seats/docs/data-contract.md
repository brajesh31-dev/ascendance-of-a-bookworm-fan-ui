# Reading Room Seats: data and state

Reserve sample library event seats on a simple room map with reserved positions disabled.

Initial summary: **0 CHOSEN**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#clear` (button, Clear choices)

## Application outputs

- `#summary` (span)
- `#seats` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1 CHOSEN`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Reserved seats 3 and 7 are native disabled controls; the click callback itself has no separate reservation guard, so do not manually invoke or enable their handlers. Selected aria-pressed state is independent of reserved disabled state and Clear resets only the selected Set. These positions are fictional, not an availability check or booking.

## State transitions and invariants

12 fixed numbered buttons; indices two and six (seats 3 and 7) reserved and disabled. Selected Set tracks available indices, Clear empties selected only.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 CHOSEN |
| Example target | `#summary` |
| Example expected text | 1 CHOSEN |

No real booking, venue allocation, ticket purchase, notification or persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
