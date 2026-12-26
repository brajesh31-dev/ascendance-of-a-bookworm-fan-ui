# Stained Glass Tiles: data and state

Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles.

Initial summary: **0 COLORED**. The source uses ephemeral local page state. Do not rely on state surviving refresh or use these fictional controls as records of real people.

## Input targets

- `#mirror` (input, unlabeled visual button)
- `#reset` (button, Reset tiles)

## Application outputs

- `#summary` (span)
- `#glass` (div)
- `#status` (p, role=status)

The executable example expects `#summary` to become `2 COLORED`. The [typed selectors](../types/component.d.ts), [control contract](../contracts/controls.json) and [expected result fixture](../tests/fixtures/expected-state.json) are generated against the implemented DOM and checked by tests. They document stable integration points, not a network API.

## Source-specific edge behavior

The mirror checkbox is read on a tile click. Changing Mirror alone does not retroactively symmetrize the existing grid; the paired column is only updated for the next clicked cell. Reset restores all first-color indices but keeps the current mirror checkbox setting. Tile buttons are rebuilt and focus restored to the clicked tile. Colored count means nonzero index, not absence/presence of visible colored glass.

## State transitions and invariants

12 numeric positions in a 3×4 grid, initial zero, colors sapphire/rose/gold. Click cycles modulo three. Mirror option also sets paired column in same row. Color count counts entries not equal zero.

| Observable baseline | Expected |
| --- | --- |
| Initial summary | 0 COLORED |
| Example target | `#summary` |
| Example expected text | 2 COLORED |

Decorative visual pattern, no glass fabrication, image export or official illustration rights. Private in-page state is not an exported JavaScript API. DOM IDs, accessible labels and visible summary identify the integration boundary. To extend the model, update actual source plus the control contract, typed selectors, fixtures and browser test coherently. Never relax an expected assertion just to conceal a regression.
