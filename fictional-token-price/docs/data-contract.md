# Fictional Token Price: data and state

Calculate a sample order total in fictional copper tokens with a fixed discount.

Initial summary: **LIVE RESULT**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#unit` (input, Tokens per book)
- `#quantity` (input, Books)
- `#discount` (input, Discount tokens)

## Application outputs

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

The executable example expects `#result` to become `44 tokens`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

A blank discount field coalesces to numeric zero under unary plus and is valid; a blank unit or quantity becomes zero outside their positive bounds and is invalid. The discount is a fixed token amount, not a percentage. No cash price, payment or transaction occurs.

## State transitions and invariants

Whole unit 1–100, count 1–40, fixed discount 0–100. Result max(0,unit×quantity−discount). Invalid values clear result; valid overdiscount floors to zero.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | LIVE RESULT |
| Example target | `#result` |
| Example expected text | 44 tokens |

Fictional copper tokens, no real currency, financial advice, transaction or storage. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
