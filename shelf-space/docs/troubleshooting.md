# Shelf Space: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Allocate sixty of eighty shelf units.

Expected result: `#remaining` contains `20 cm`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/shelf-space.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=shelf-space node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native range/number controls and text complement the visual bar. Negative remaining is intentional for a valid overcapacity scenario, not an input-error message.

A reliable reproduction uses this sequence: Initial eighty shelf and forty-eight used gives sixty percent and thirty-two centimeters. Enter sixty gives twenty centimeters. Enter ninety: OVER CAPACITY and minus ten remaining; full bar. Correct to eighty: zero remaining, one hundred percent.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No physical installation, real inventory or storage/persistence.

**Model-specific diagnosis:** Actual source uses numeric coercion and range comparisons only: fractional values within limits are accepted even if browser step hints differ. Blank usedwidth becomes zero, blank width becomes zero and is invalid. Out-of-range input sets INVALID and returns before changing the previous bar/remaining text. Negative remaining under valid overcapacity is deliberate, not a physical safety assessment.
