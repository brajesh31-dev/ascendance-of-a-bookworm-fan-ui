# Book Box Packing: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#books` (input, Books)
- `#capacity` (input, Books per box)

## Feedback to verify

- `#summary` (span)
- `#boxes` (div)
- `#last` (div)
- `#status` (p, role=status)

In the sample, `#last` must expose Last box: 7 books. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labels and explicit counts; card arrangement is decorative. Read INVALID summary before relying on last valid output.

Try the actual sequence: Default fourteen/five: three boxes with 5,5,4. Capacity seven: two boxes, last seven. Capacity twenty: one, last fourteen. Zero invalid; prior cards may remain until valid correction. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
