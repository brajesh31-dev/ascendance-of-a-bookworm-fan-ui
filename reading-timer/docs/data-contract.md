# Reading Timer: data and state

Start, pause and reset a local reading countdown. No sound or notification is sent.

Initial summary: **PAUSED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#seconds` (input, Seconds)
- `#start` (button, Start)
- `#pause` (button, Pause)
- `#reset` (button, Reset)

## Application outputs

- `#summary` (span)
- `#clock` (div)
- `#progress` (progress)
- `#status` (p, role=status)

The executable example expects `#clock` to become `0:02`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Remaining and total seconds start at 30. Valid integer input 1–3600 sets both and stops timer, Start sets local one-second interval, Pause stops, Reset restores total. Zero remaining stops and marks COMPLETE.

**Input-validation and retained-view edge:** Any duration input first stops the active setInterval; only valid integer1–3600 replaces total/left and redraws. On invalid input old remaining/total and displayed summary/clock persist, possibly stale RUNNING though interval stopped. Pause, Reset or valid duration redraws. Timer decrements once per actual scheduled tick rather than computing elapsed deadline, so background throttling may cause drift; no precise timer or completion alert.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | PAUSED |
| Example target | `#clock` |
| Example expected text | 0:02 |

No precise timer guarantee, medical or official timing, reminders, persistence or sound. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
