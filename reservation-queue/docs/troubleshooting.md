# Reservation Queue: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Join as Reader C and serve first-in Reader A.

Expected result: `#queue .card:first-child` contains `1. Reader B`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/reservation-queue.webp` exists in the illustrated source checkout; the original artwork is in the illustrated source. The proposed v0.1.1 code-only preview intentionally omits all HTML and illustrations, including neutral replacements. Test in authorized compatible consumer markup rather than asserting source image paths in the archive.

**No export?** This panel has no file export action. Do not expect a download; use its actual local output.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=reservation-queue node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native text field, Join/Serve buttons and numbered visible queue; summary reports waiting count, status names served or conflict.

A reliable reproduction uses this sequence: Join Reader C, repeat: three and duplicate status. Serve: Reader B is first. Serve remaining until empty; Serve disabled. Previously served alias may join again.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. Fictional aliases only, no waitlist contacts, reservation service or notifications.

**Model-specific diagnosis:** Case-sensitive duplicate test compares exact trimmed aliases; same name with different case is distinct. New valid join does not clear previous conflict status, so verify actual queue order/count instead of stale status. Serve removes first item; previously served alias may rejoin.
