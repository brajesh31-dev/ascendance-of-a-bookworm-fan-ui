# Reading Checklist: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Check the first reading task.

Expected result: `#summary` contains `1/4 DONE`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/reading-checklist.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=reading-checklist node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Native wrapping labels make activation possible through text, click and Space. Textual count complements progress bar. Do not assume completion saves on reload.

A reliable reproduction uses this sequence: Select Read chapter: one of four. Select Choose volume: two. Uncheck first task: one. Clear: zero. Check meter value and text together.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No real reading history, assignment submission or external persistence.
