# Chapter Progress: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#total` (input, Total chapters)
- `#done` (input, Completed)

## Feedback to verify

- `#summary` (span)
- `#progress` (progress)
- `#remaining` (div)
- `#status` (p, role=status)

In the sample, `#remaining` must expose 10 remaining. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native labeled number controls and actual progress element, numeric output distinguishes invalid from complete. Do not infer from stale progress under invalid state.

Try the actual sequence: Default twenty/five gives 25%, fifteen remaining. Set ten: 50%, ten left. Set twenty: 100%, zero. Done 21 INVALID; restore zero for accepted 0%. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
