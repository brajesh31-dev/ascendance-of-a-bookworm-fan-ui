# Folio Tabs: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Select Gardens and pin its folio.

Expected result: `#summary` contains `1 PINNED`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/folio-tabs.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The verified v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=folio-tabs node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named tab-like buttons use aria-pressed, not an ARIA tab widget; keyboard Enter selects and restores focus. Pin/Clear have separate action labels.

A reliable reproduction uses this sequence: Select Gardens, Pin twice: only one card. Select Library and Pin: two. Clear pins: zero, current page remains Library. Navigate Glossary independently.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No bookmark persistence or synchronization, no reading record export.

**Model-specific diagnosis:** The pin set has insertion order and unique existing section indices. Clicking Pin repeatedly is accepted without duplicating cards, and Clear pins does not change selected section. Rebuilt selection buttons restore focus on tab activation only; the controls are native pressed buttons, not ARIA tablist/panel roles.
