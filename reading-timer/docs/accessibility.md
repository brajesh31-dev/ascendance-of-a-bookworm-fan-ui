# Reading Timer: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#seconds` (input, Seconds)
- `#start` (button, Start)
- `#pause` (button, Pause)
- `#reset` (button, Reset)

## Feedback to verify

- `#summary` (span)
- `#clock` (div)
- `#progress` (progress)
- `#status` (p, role=status)

In the sample, `#clock` must expose 0:02. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Named Start/Pause/Reset and numeric field; visible time and progress. No live announcement certification; no audio or notification when complete.

Try the actual sequence: Set two seconds, Start, wait for COMPLETE and 0:00, then Reset returns 0:02. Pause midway retains count. Change valid duration stops previous run. Browser throttling may change tick scheduling. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
