# Return Date: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Add eight days to a fixed December sample date.

Expected result: `#due` contains `2027-01-01`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/return-date.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=return-date node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native date and number labels; visible ISO date and summary. Date control locale may change display independently of actual ISO value.

A reliable reproduction uses this sequence: Set 2026-12-24 and eight days: 2027-01-01. Set one day: December 25. Clear date or set zero: INVALID; previous due display may remain, so heed summary. Restore valid value.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Fictional arithmetic; no real due date notices, legal lending terms or calendar integration.

**Model-specific diagnosis:** Native date value is simply required nonempty and days whole1–60; existing UTC-noon arithmetic is sample validation, not arbitrary date string or legal due-date guarantee. Invalid input leaves prior due display intact while summary becomes INVALID. Do not treat a retained date as current valid result.
