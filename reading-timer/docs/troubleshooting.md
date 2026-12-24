# Reading Timer: troubleshooting

**Sample not changing?** Start from a fresh page and perform this sequence: Set local timer to two seconds without starting it.

Expected result: `#clock` contains `0:02`. If it differs, compare the [scenario](../examples/scenario.json) and [initial-state fixture](../tests/fixtures/initial-state.json). Confirm that the expected native form event was dispatched (a programmatic value assignment alone does not fire input/change).

**Illustration missing?** Check that `assets/reading-timer.webp` exists in the illustrated source checkout; the code-only package intentionally substitutes neutral decoration and uses its own staged asset paths.

**No export?** If this control supports exporting, confirm the browser permits user-initiated downloads and inspect the download shelf. Never paste real personal information into these fictional demos.

**Reproduce in the browser:** from the repo root, `TEST_ONLY=reading-timer node tools/verify-all.cjs` with the verified Playwright module configured. Attach the failing viewport and exact steps, not credentials, to a bug report.

## State-specific diagnosis

Named Start/Pause/Reset and numeric field; visible time and progress. No live announcement certification; no audio or notification when complete.

A reliable reproduction uses this sequence: Set two seconds, Start, wait for COMPLETE and 0:00, then Reset returns 0:02. Pause midway retains count. Change valid duration stops previous run. Browser throttling may change tick scheduling.

Compare count and status with the actual model, not with expected labels alone. Inspect relevant DOM properties and disabled state before editing a browser assertion. If the standalone works but the host fails, check same-origin HTTP, local relative script/style paths and native event dispatch. The [worked example](../examples/scenario.json) specifies a concrete starting point and output. Reload before repeating. No precise timer guarantee, medical or official timing, reminders, persistence or sound.
