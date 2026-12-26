# Testing

Use Node 20+ for development. Production demos have no runtime package dependencies. Run:

```sh
npm test
npm run test:security
npm run test:pack
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to its installed module path as needed
npm run test:browser
npm run test:examples
```

The test runner verifies 75 component/viewport combinations plus three gallery/viewport combinations. The independent fixture examples add 75 actual browser cases. Contract tests validate every manifest, package, control ID, fixture and declared output. Archive testing creates a clean temporary npm cache and installs each packed source archive explicitly offline. Security checks cover high-risk new source primitives, public dependency metadata and package staging rules; they are not a full penetration test. Dependency advisory audit requires network access.

To test one panel using its real scenario, set `TEST_ONLY=illustrated-imposition`. Contract tests can also be run directly with `node --test illustrated-imposition/tests/contract.test.cjs`.

If the managed browser installer is unavailable, an already-installed Chromium executable can be explicitly selected for local first-party tests with PLAYWRIGHT_CHROMIUM_EXECUTABLE. Record its version and note that this does not verify the blocked managed-browser download. CI installs the pinned managed browser.

## Gate definitions and evidence

| Gate | Scope | Expected evidence |
| --- | --- | --- |
| Static contract | 25 components, control/output IDs, files, typed selectors, fixtures | 25 passing cases, no missing assets |
| Original browser | 25 standalone panels + gallery at three widths | 78 actual interaction/viewport cases |
| Example browser | independent iframe example for each panel, three widths | 75 verified fixture cases |
| Source package | each of 25 + umbrella, clean temporary install/cache | 26 explicit offline archive installs |
| Historical neutral staging | prior neutral SVG/HTML archive design | v0.1.0 evidence only, not candidate |
| Proposed consumer verification | exact installed JS/CSS and separate authorized markup fixture | passed: 24 controls and umbrella |
| Built Pages examples | explicit 205-file runtime/example artifact | 75 actual cases and 205 exact source bytes |

These counts describe the implemented suite, not a claim that future runs cannot fail. Source and code-only production runtimes have zero npm dependencies. The browser development runtime is version/integrity locked and audited independently. Advisory audit and managed browser downloads require access to their official services. If an installer fails, record the failure, do not claim managed CI success based only on an already-installed local browser.

## Targeted defect reproduction

1. Start with a fresh local server and initial state.
2. Reproduce on the relevant standalone panel rather than only a gallery preview.
3. For a fixture failure, inspect actual selectors and state values; the fixture drives native button events and bubbling input/change. Confirm expected values match independently verified behavior.
4. Use TEST_ONLY to restrict browser testing while debugging, then run all cases when finished.
5. For failure in archive installs, use clean cache and explicit offline flags; check actual included files and package private guard, not just npm exit code.

The imposition test checks actual swap, reading order, sheet layout and Undo. The circulation test checks borrow and return; the bookmark test checks replacement and JSON contents. The memory game checks pair, moves and reset. These examples show why a screenshot is insufficient: test transitions, derived state and rejected actions.

## Confirm the Pages artifact

The builder creates an explicit 205-file artifact: root gallery runtime, cover and catalog, and eight runtime/example paths per component. The example suite can be pointed at the assembled directory, checking actual path resolution without depending on files omitted from the artifact. After publication, require successful verify/deploy jobs at the exact main commit, then compare live asset bytes. No release or package delivery claim before verification.

For manual accessibility review see [accessibility](ACCESSIBILITY.md); for issue handling see [triage runbook](TRIAGE_RUNBOOK.md).

## Worked regression walkthrough

Suppose a page swap appears to duplicate Tuuli. Reproduce from a clean Imposition panel, choose Tuuli by Enter and Place into position one. Inspect all four identities and both sheet faces; summary remains unique. Switch Back, verify one sheet; Undo restores original reading order without resetting view mode. Test focus separately from the visual result.

For reservation queue conflict, join default Reader C twice. Count remains three and duplicate status appears. Serve removes Reader A, Reader B becomes first. Repeat until empty; Serve is disabled. Exact alias comparison is case-sensitive after trimming. This differs from Catalog Search, which converts query to lowercase and filters a fixed list rather than mutating it.

For arithmetic, set Print Sheet Count to 25 pages and ten copies of four pages per sheet. Result is 70, not 63, because rounding applies per copy. Invalid bounds require INVALID and dash. Shop Stock can instead display a valid negative value. Compare model, output and status before weakening an assertion.

For visual feedback, activate Stained Glass Tile 1 with mirror checked; Tile 4 receives color 2 and summary is two. Use native keyboard activation and inspect focus restoration. A click-only test is not complete assistive technology coverage.

## Package archive evidence

The offline gates use fresh temporary directories, explicit offline configuration, no lifecycle scripts, and validate installed files. Inspect archive names and content rather than relying on working local node_modules. The legacy source umbrella contains gallery and all 25 component entry points; verified original-code-only umbrella contains only 24 eligible runtimes and reviewed declarations/docs/license/metadata. Legacy standalone source archives include sibling CSS/JS, artwork, metadata, example fixtures and tests. In the proposed candidate, only audited original runtime/declaration and reviewed license/docs/metadata are eligible. Historical neutral stage included SVG replacement; verified v0.1.1 includes neither source nor replacement art, markup or examples.

Before dispatching any publication, ensure the checked archive is the actual one being published. Compute digest bytes and compare to generated manifests. A version conflict or mismatch is not resolved by overwriting. Read [release](RELEASE.md) for exact preflight and retry boundaries.


## Verified narrower archive evidence

Illustrated Imposition contains named franchise identities and an artwork-linked CSS atlas; hold it source-only. Remaining 24 candidates plus umbrella require exact original JS/CSS path/byte validation and audited existing type-only declarations, no markup/art/examples. Use separately authorized source markup as browser fixture outside the package. Assert installed JS/CSS URLs/bytes and native output, rejecting source fallback. Historical neutral tests do not satisfy this new scope. Actual public npm staging, registry polling and publication remain deferred; GitHub publication is verified.

Installed individual and umbrella tests passed 144 browser cases (72 per mode). [Verified distribution](STAGING-INVENTORY.md) records exact-source gates and archive evidence.
