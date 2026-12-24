# Genre Sorting: accessibility review

Use Tab to reach native form controls, Enter or Space for buttons and standard arrow keys for selections, color and range controls. Keyboard operation is exercised in [the browser scenario](../tests/interaction.cjs) where relevant. Test again at 930, 390 and 320 CSS pixels, including reduced motion.

## Actual control inventory

- `#book` (select, Book); options: Garden Folio, Paper Tales, Cloud Diary
- `#shelf` (select, Shelf); options: Nature, Tales
- `#place` (button, Place book)
- `#check` (button, Check shelves)

## Feedback to verify

- `#summary` (span)
- `#shelves` (div)
- `#status` (p, role=status)

In the sample, `#status` must expose 1/3 correctly filed. Verify that focus remains visible, the panel has no horizontal overflow, and status updates are understandable without the decorative fan artwork. This is a manual-review guide, not a claim of WCAG certification. Report an accessibility defect in the repository's accessibility issue form.

## Keyboard and feedback review

Native book and shelf selectors, visible titles and separate status. Filed count differs from correct count; Verify by Check after changes.

Try the actual sequence: Place initial Garden under Nature; Check one correct. Select Tales then place same title; still one filed but zero correct. Refile Nature; add Paper Tales under Tales; Check two correct. Inspect focus after every redraw using Tab/Shift+Tab. Repeat at 930, 390 and 320 CSS pixels with reduced-motion preference; check the visible labels and summary while ignoring decorative color/image cues. A responsive keyboard interaction test is not complete assistive technology or WCAG certification. Record a focus or label defect using the actual control name, input value, viewport and expected state.
