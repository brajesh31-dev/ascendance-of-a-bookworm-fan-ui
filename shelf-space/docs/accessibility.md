# Shelf Space: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#width` (input, Shelf width (sample cm))
- `#usedwidth` (input, Occupied width)

## Feedback to verify

- `#summary` (span)
- `#shelf` (div)
- `#used` (div)
- `#remaining` (div)
- `#status` (p, role=status)

In the sample, `#remaining` must expose 20 cm. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native range/number controls and text complement the visual bar. Negative remaining is intentional for a valid overcapacity scenario, not an input-error message.

Try the actual sequence: Initial eighty shelf and forty-eight used gives sixty percent and thirty-two centimeters. Enter sixty gives twenty centimeters. Enter ninety: OVER CAPACITY and minus ten remaining; full bar. Correct to eighty: zero remaining, one hundred percent. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
