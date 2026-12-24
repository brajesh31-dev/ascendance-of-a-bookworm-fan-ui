# Bookmark Notes: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#page` (input, Page)
- `#note` (textarea, Reflection)
- `#save` (button, Save note)
- `#export` (button, Export notes)

## Feedback to verify

- `#summary` (span)
- `#notes` (div)
- `#status` (p, role=status)

In the sample, `#summary` must expose 1 NOTES. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native page and note fields with Save/Export. Named Remove page buttons and count; status rejects invalid. Redraw can replace Remove button focus.

Try the actual sequence: Save prefilled note on page twelve. Edit Revised note and save same page; count one. Add page two; displayed first, export ordering follows insertion. Remove page twelve via named button. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
