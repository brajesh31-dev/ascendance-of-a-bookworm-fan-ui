# Print Sheet Count: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#pages` (input, Pages per volume)
- `#count` (input, Edition copies)
- `#impose` (input, Pages per sheet)

## Feedback to verify

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

In the sample, `#result` must expose 70 sheets. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labeled inputs, output plus rounding explanation. Verify each copy rounding and error state; avoid assuming physical printing layout.

Try the actual sequence: Initial 24 pages, ten copies, four per sheet yields 60. Set 25: 70. Set copies two: 14, not ceil(50/4). Zero or fraction: INVALID and dash. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
