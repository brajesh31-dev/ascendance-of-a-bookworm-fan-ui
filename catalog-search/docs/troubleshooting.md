# Catalog Search: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Intersect the Nature genre and Cloud query.

Expected result: `#summary` contains `1 BOOKS`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/catalog-search.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The verified v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=catalog-search node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native search and genre select. Count changes reflect visible records. Zero result is expected under conflicting predicates rather than data loss.

A reliable reproduction uses this sequence: Choose Nature: Garden Folio and Cloud Diary. Query Cloud: one. Query Paper: zero until choose All. Clear search to restore four. Leading whitespace affects substring match.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No external search or real library catalogue, persistence or export.

**Model-specific diagnosis:** Title query is lowercase substring without trim (not genre text); genre predicate is exact. Native select listens to input, not just change event alone. Fixed title records remain in original order after filtering; no sorting, real catalogue, export or storage.
