# Shop Stock: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#stock` (input, Initial books)
- `#arrival` (input, Arriving books)
- `#sold` (input, Sample sales)

## Feedback to verify

- `#summary` (span)
- `#result` (div)
- `#status` (p, role=status)

In the sample, `#result` must expose 22 books. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Labeled native numbers; summary and signed result distinguish shortage from invalid input. Read note rather than assuming inventory service.

Try the actual sequence: Default 30+12−10=32. Sold twenty: twenty-two. Sold fifty: minus eight (valid arithmetic). Fraction or outside allowed bounds: INVALID/dash. Restore initial values. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
