# Typesetter Proof: data and state

Adjust line height and typography on an original sample paragraph.

Initial summary: **18 PX · 1.5 LEADING**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#size` (input, Font size)
- `#height` (select, Line height); options: 1.2, 1.5, 2
- `#face` (select, Font); options: Georgia, Arial

## Application outputs

- `#summary` (span)
- `#proof` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `24 PX · 2 LEADING`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

Controls listen to native input (including the font and line-height selects), not a separate exported change API. The line-height style is unitless and interpreted relative to font size, rather than pixel spacing. The summary reports selected CSS values only; it does not measure computed typography, actual legibility or contrast. The fixed original sample paragraph itself is not changed.

## State transitions and invariants

Native range font size, selected line-height and font-family controls modify original sample paragraph inline. Summary names size and leading. No downloaded fonts required.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 18 PX · 1.5 LEADING |
| Example target | `#summary` |
| Example expected text | 24 PX · 2 LEADING |

No official book text, font license bundle, file export or production proofing. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
