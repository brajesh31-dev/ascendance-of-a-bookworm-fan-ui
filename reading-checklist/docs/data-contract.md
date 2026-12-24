# Reading Checklist: data and state

Track completion of sample reading tasks with a progress indicator.

Initial summary: **0/4 DONE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#clear` (button, Clear tasks)

## Application outputs

- `#summary` (span)
- `#progress` (progress)
- `#tasks` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `1/4 DONE`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Four fixed task checkboxes; checked DOM flags are local state. Progress and summary count checked flags. Clear explicitly unchecks each task.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0/4 DONE |
| Example target | `#summary` |
| Example expected text | 1/4 DONE |

No real reading history, assignment submission or external persistence. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
