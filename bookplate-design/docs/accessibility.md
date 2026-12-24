# Bookplate Design: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#label` (input, Owner label)
- `#mark` (select, Motif); options: ✦, ❧, ◇
- `#border` (select, Border); options: double, solid, dashed

## Feedback to verify

- `#summary` (span)
- `#plate` (div)
- `#motif` (div)
- `#name` (strong)
- `#status` (p, role=status)

In the sample, `#name` must expose Study shelf. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native text and selects expose explicit labels. Decorative motif is supplementary; status names border not color. Check long text wrapping without truncating controls.

Try the actual sequence: Set label Study shelf; select dashed border, inspect name and actual CSS border. Choose a new ornament and compare motif. Empty label removes text without removing ornament. Re-enter label. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
