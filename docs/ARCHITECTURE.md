# Architecture

The root gallery builds cards from its chapter catalog, filters by category/search and previews the selected standalone HTML page in a same-origin iframe. Each component keeps its own CSS, script, art and manifest, with no runtime framework or npm dependencies.

The independent component manifest points to DOM contracts, design tokens, example and browser test. The root catalog indexes them. Per-component fixture/contract checks catch mismatched IDs, package names, paths and expected state. The browser runner loads each scenario and checks actual control transitions. Examples load a local fixture, interact with native controls and compare output text; they are not replacements for the deeper scenario tests.

Development-only dependencies are version and integrity locked under tools/test-runtime. Pages assembly copies runtime HTML, CSS, JS, art and executable examples. Release staging is separate and substitutes neutral decoration before packing code-only archives.

See [testing](TESTING.md) and [package editions](PACKAGES.md).

## Chapter behavior and boundaries

| Chapter | Representative state | Persistence / output |
| --- | --- | --- |
| Bindery | order permutation and undo, counts, pin set, dimensions, text and color values | palette explicit JSON download only |
| Reading | borrowed set, UTC date addition, FIFO alias array, fixed filtered catalog, interval and checkbox flags | local fictional library state |
| Printing | bounded integer calculations, projected labels, inline font styles | imaginary arithmetic, no printer or commercial integration |
| Archive | mirrored color array, title-to-genre mapping, page-to-note Map, derived progress, intersecting genre sets, selected seat set | bookmark explicit JSON download only |

Cross-panel tutorials present separate learning activities, not shared data: a title borrowed in Circulation Desk does not update another panel, and a seat selection is not a real reservation.

## Lifecycle and feedback

On initial load each script queries its page's controls and outputs. Most construct a local state model or derive preview directly from input values, then call draw. User events update or validate state; rendering reconstructs selected rows or native buttons where needed. Named controls and summary provide observable consequences. The gallery uses a same-origin iframe and ResizeObserver to adjust height of one active demo, rather than executing all 25 scripts concurrently in its root document.

For validation, some controls reject a proposed edit (empty or duplicate reservation alias, unchanged page swap, invalid note page) before changing model. Shop Stock accepts valid negative stock results; invalid numeric values clear that output, while some other panels retain prior derived view alongside INVALID. Preserve this important semantic difference. Tests verify both behavior and feedback.

## Data and asset contracts

Each component manifest maps entry, style, script, art, typed selector definitions, controls, test, example and scenario. Those are local developer interfaces, not service APIs. Component build and stage tooling consume the same inventory. Static contract tests cross-check declared files, IDs, token definitions and fixture expectations. Real browser tests then exercise actual event handlers and computed state; both layers are necessary.

The Pages build copies a deliberate runtime-and-example subset. Tooling, test fixtures, package manifests and policy documents stay in the repository unless required by the executable example. A code-only registry stage is separate and changes art references to neutral SVG; the illustrated source is never silently mutated. See [decision records](ARCHITECTURE_DECISIONS.md), [performance](PERFORMANCE.md) and [package editions](PACKAGES.md).

## Worked lifecycle: illustrated page imposition

Illustrated Imposition uses four immutable page IDs and an order permutation. Choosing a portrait updates selected ID only; Place swaps the chosen ID into selected position and stores the previously accepted order. A same-position attempt does not save a new snapshot. The front layout uses positions 4 and 1, back positions 2 and 3. Switching view mode is a separate presentation choice. Undo restores order but not viewing mode. Verify unique identities, actual labels, portrait offsets, selected focus and disabled Undo after history is empty.

## Worked lifecycle: queues, filters and maps

Catalog Search has four fixed title/genre records. Query tests lowercase title substring and selected genre; filtering never deletes the source records. Reservation Queue instead mutates an actual local array, rejects an exact duplicate alias and serves the first entry. Bookmark Notes stores trimmed text keyed by page number. Saving the same key updates value, visible cards sort by page, but exported Map pairs follow insertion order. Genre Sorting replaces a title's shelf mapping and separately checks correctness; filed and correct counts are not interchangeable.

## Worked lifecycle: arithmetic, time and visual projection

Signature Fold Count groups four abstract pages and shows blank count; Print Sheet Count rounds each copy separately. Fictional Token Price floors the discounted result at zero, unlike Shop Stock which permits a negative result. Return Date adds UTC calendar days to a native date value. Reading Timer owns a local setInterval and cannot guarantee timing under browser throttling. Typesetter Proof uses inline styles for actual font/leading; Stained Glass Tiles changes paired array indices if mirror checked. Text labels and summaries preserve observability independently of decoration.

Gallery creates a same-origin iframe, panels use relative asset paths. Programmatic input changes require native input/change events. The example harness dispatches both events. Export features are explicit downloads without import endpoints. Each panel owns ephemeral state. Manifests and contracts document the DOM integration boundary, not a shared framework API.

## Dependencies and artifacts

The umbrella package contains the original gallery and 25 component folders. Each standalone package includes its own source and developer aid allowlist. The locked Playwright toolchain is only used for development and CI, not by the runtime page. The package verifier unpacks and installs each archive in a separate temporary npm cache/install directory to catch omitted paths.

The code-only staging process starts from a separate output directory, copies allowlisted source files, transforms artwork references, substitutes original neutral SVG graphics, adds registry-only metadata and checks content before pack. It never mutates the illustrated source manifests. Runtime tests use the staged root to catch bad rewritten paths; package publish checks integrity again. Those are independent layers of evidence, not one generic success flag.
