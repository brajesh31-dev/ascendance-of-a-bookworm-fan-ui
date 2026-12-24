# Bookplate Design: data and state

Create an original bookplate with a label, decorative motif and border style.

Initial summary: **DOUBLE BOOKPLATE**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#label` (input, Owner label)
- `#mark` (select, Motif); options: ✦, ❧, ◇
- `#border` (select, Border); options: double, solid, dashed

## Application outputs

- `#summary` (span)
- `#plate` (div)
- `#motif` (div)
- `#name` (strong)
- `#status` (p, role=status)

The executable example expects `#name` to become `Study shelf`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## State transitions and invariants

Label string, ornament option and border style are projected directly into an original plate with textContent, inline borderStyle and uppercase style summary.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | DOUBLE BOOKPLATE |
| Example target | `#name` |
| Example expected text | Study shelf |

No trademark artwork, image export, physical manufacture or external service. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
