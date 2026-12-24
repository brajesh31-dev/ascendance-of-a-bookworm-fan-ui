# Reading Checklist: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#clear` (button, Clear tasks)

## Feedback to verify

- `#summary` (span)
- `#progress` (progress)
- `#tasks` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1/4 DONE. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native wrapping labels make activation possible through text, click and Space. Textual count complements progress bar. Do not assume completion saves on reload.

Try the actual sequence: Select Read chapter: one of four. Select Choose volume: two. Uncheck first task: one. Clear: zero. Check meter value and text together. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
