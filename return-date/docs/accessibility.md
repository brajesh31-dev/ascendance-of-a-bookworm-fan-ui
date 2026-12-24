# Return Date: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#start` (input, Checkout date)
- `#days` (input, Loan days)

## Feedback to verify

- `#summary` (span)
- `#due` (div)
- `#status` (p, role=status)

In the sample, `#due` must expose 2027-01-01. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native date and number labels; visible ISO date and summary. Date control locale may change display independently of actual ISO value.

Try the actual sequence: Set 2026-12-24 and eight days: 2027-01-01. Set one day: December 25. Clear date or set zero: INVALID; previous due display may remain, so heed summary. Restore valid value. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
