# Stained Glass Tiles: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#mirror` (input, unlabeled visual button)
- `#reset` (button, Reset tiles)

## Feedback to verify

- `#summary` (span)
- `#glass` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 2 COLORED. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named tile buttons encode index/color and restore focus after redraw. Text count excludes base sapphire; do not assume base color means absence of a button.

Try the actual sequence: Activate Tile 1 color 1: Tile 1 and Tile 4 both color 2; two colored. Toggle mirror off, activate Tile 1 again: only first changes to color 3. Reset sets all to first color. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
