# Spine Labels: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#title` (input, Title)
- `#code` (input, Shelf code)
- `#color` (select, Color); options: Sapphire, Rose

## Feedback to verify

- `#summary` (span)
- `#spine` (div)
- `#title-out` (strong)
- `#shelf-out` (span)
- `#status` (p, role=status)

In the sample, `#shelf-out` must expose B-4. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labeled inputs; text labels remain independent of color. Check long title wrapping and contrast after setting a light color.

Try the actual sequence: Set title Cloud and code B-4; inspect respective nodes. Change color and inspect actual background. Blank title leaves code intact, no validation error. Use fictional labels only. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
