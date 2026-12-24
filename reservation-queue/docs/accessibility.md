# Reservation Queue: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#alias` (input, Sample alias)
- `#join` (button, Add reservation)
- `#serve` (button, Serve first)

## Feedback to verify

- `#summary` (span)
- `#queue` (div)
- `#status` (p, role=status)

In the sample, `#queue .card:first-child` must expose 1. Reader B. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native text field, Join/Serve buttons and numbered visible queue; summary reports waiting count, status names served or conflict.

Try the actual sequence: Join Reader C, repeat: three and duplicate status. Serve: Reader B is first. Serve remaining until empty; Serve disabled. Previously served alias may join again. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
