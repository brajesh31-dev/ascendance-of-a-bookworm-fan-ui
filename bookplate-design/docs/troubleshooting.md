# Bookplate Design: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Edit sample plate label and choose dashed border.

Expected result: `#name` contains `Study shelf`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/bookplate-design.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=bookplate-design node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native text and selects expose explicit labels. Decorative motif is supplementary; status names border not color. Check long text wrapping without truncating controls.

A reliable reproduction uses this sequence: Set label Study shelf; select dashed border, inspect name and actual CSS border. Choose a new ornament and compare motif. Empty label removes text without removing ornament. Re-enter label.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No trademark artwork, image export, physical manufacture or external service.

**Model-specific diagnosis:** The native select inputs use input event, not a change-only programmatic assignment. Literal label and ornament values render via textContent; blank input remains blank. Border is CSS style only; no SVG download, image file or real ownership credential.
