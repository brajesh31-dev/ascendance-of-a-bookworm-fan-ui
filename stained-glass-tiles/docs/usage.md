# Stained Glass Tiles: usage

Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles.

## Quick walkthrough

Cycle first tile; mirror its fourth-column partner.

1. Activate `[aria-label="Tile 1 color 1"]`.

The sample should display **2 COLORED** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Activate Tile 1 color 1: Tile 1 and Tile 4 both color 2; two colored. Toggle mirror off, activate Tile 1 again: only first changes to color 3. Reset sets all to first color.

Model: 12 numeric positions in a 3×4 grid, initial zero, colors sapphire/rose/gold. Click cycles modulo three. Mirror option also sets paired column in same row. Color count counts entries not equal zero.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 COLORED`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Decorative visual pattern, no glass fabrication, image export or official illustration rights.
