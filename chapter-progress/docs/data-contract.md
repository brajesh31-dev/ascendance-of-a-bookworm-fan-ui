# Chapter Progress: data and state

Mark completed chapter count and see verified percentage and remaining chapters.

Initial summary: **25% COMPLETE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#total` (input, Total chapters)
- `#done` (input, Completed)

## Application outputs

- `#summary` (span)
- `#progress` (progress)
- `#remaining` (div)
- `#status` (p, role=status)

The executable example expects `#remaining` to become `10 remaining`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Blank done coerces to zero and is valid for a valid total; a blank total coerces zero and is invalid. Invalid total/done updates only #summary to INVALID; native progress and remaining text remain the preceding successful render until valid inputs are restored. No reading tracking or persistence is implemented.

## State transitions and invariants

Integer total 1–100, done 0–total. Progress element max/value and summary rounded percentage. Remaining equals total minus done. Invalid leaves last derived view and marks summary.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 25% COMPLETE |
| Example target | `#remaining` |
| Example expected text | 10 remaining |

No real completion measurement, school records or export. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
