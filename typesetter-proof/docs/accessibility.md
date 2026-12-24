# Typesetter Proof: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#size` (input, Font size)
- `#height` (select, Line height); options: 1.2, 1.5, 2
- `#face` (select, Font); options: Georgia, Arial

## Feedback to verify

- `#summary` (span)
- `#proof` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 24 PX · 2 LEADING. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Standard native selection keyboard plus text summary. System font availability may differ; avoid relying on exact text wrapping across platforms.

Try the actual sequence: Set 24px and leading 2, inspect summary and actual computed line-height. Choose another system font then compare readability. Return to 18 and 1.5; check at 320 width. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
