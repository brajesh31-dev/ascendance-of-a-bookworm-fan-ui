# Accessibility engineering and manual inspection

This collection uses native form controls, visible feedback, and accessible names where dynamic controls need them. It has actual responsive browser checks for 25 components plus the gallery at 930, 390 and 320 CSS pixels. Those checks are meaningful, but they are not an accessibility certification; manual assessments are still necessary.

## Review setup

Use a local HTTP server, a modern browser and keyboard. Begin at the gallery, check category/search controls, choose Try panel, and follow the standalone link. Then repeat at narrow width and with reduced motion. Vary browser zoom to 200%. Avoid judging success from artwork alone: labels, summaries, amounts and ready/invalid status convey model state independently.

## Component-specific review matrix

| Feature | Test with keyboard | Check feedback |
| --- | --- | --- |
| Illustrated Imposition | choose Tuuli, Enter, select position, Place, Undo | aria-pressed, focus retention and unique page order |
| Folio Tabs | activate Gardens, Pin, Clear | selected section retained independent of pin count |
| Signature Fold Count | edit page quantity | signature count, blank pages and INVALID |
| Circulation Desk | activate Borrow/Return by title | named control, borrowed/available inventory |
| Reading Timer | edit number, Start, Pause, Reset | visible MM:SS and progress, no sound |
| Reading Checklist | Space on named checkbox | checked state, count and progress |
| Stained Glass Tiles | activate numbered tile, switch mirror | accessible index/color and focus restoration |
| Bookmark Notes | enter page and note, Save twice | count remains one, Remove names page |
| Reading Room Seats | activate Seat 2 and Clear | selected aria-pressed; seats 3 and 7 disabled |

For other controls, open their own accessibility review guide from the catalog. Dynamic redraws can recreate nodes; some explicitly restore focus, others may require moving to another reachable control. Record this behavior, particularly when a button disappears or disables after activation.

## Layout and motion

At each test width verify document horizontal scroll does not exceed viewport. Check form controls, labels and status wrap naturally. The component preview iframes resize to the embedded content; check the standalone panel as well. At reduced motion, gallery scroll selection avoids smooth scrolling. The test configurations use reduced motion at 320 CSS pixels.

Art may be decorative when independent model labels supply the same information. Do not place essential instruction solely in image pixels or create duplicate spoken labels without reviewing impact. Historical v0.1.0 neutral fallback preserved UI independently of art. The new candidate lacks markup and decorations; compatible host markup and accessible presentation must be separately reviewed.

## Report and regression

Use the accessibility issue form with commit, component, browser, viewport, assistive technology where relevant, focus sequence and observed versus expected result. Include only fictional example content. If a genuine security issue occurs, use the private security process. For fixes update source and tests together, then repeat real browser cases and manual review. See [testing](TESTING.md), [contribution guide](../CONTRIBUTING.md) and [support](../SUPPORT.md).
