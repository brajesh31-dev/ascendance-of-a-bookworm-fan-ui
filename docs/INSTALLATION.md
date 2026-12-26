# Installation and independent consumer use

## Existing illustrated source

Obtain an authorized checkout and start a local server at its root:

    python3 -m http.server 8080 --bind 127.0.0.1

Open http://127.0.0.1:8080/. Search or filter the chapter gallery, choose a preview and open the same local standalone document. Retain relative source directories and artworks. A local HTTP origin is needed for JSON-backed executable examples; underlying native runtime has no production npm dependency or account service.

For example, run [Illustrated Imposition](../illustrated-imposition/index.html) in the authorized source checkout. Select a folio, swap with another and observe the front/back spread before Undo. Its CSS atlas and named character records remain source-only under the proposed candidate; its four-card source interaction is unchanged.

The three worked tutorials cover bindery, reading and archive examples. The model library is fictional, not a real library operation, printer control, financial service or replacement for production inventory data.

## Historical versus verified archive

Historical v0.1.0 used neutral geometric placeholders and HTML. Preserve existing release and package versions; do not treat them as the new candidate. Verified v0.1.1 contains original JS/CSS, reviewed existing type-only declarations, code-focused docs/license/metadata and excludes all markup, source art, neutral SVG and examples. Illustrated Imposition is held. The remaining 24 controls plus umbrella were published and verified on GitHub Packages. No new npm staging, login, registry polling or public submission is requested now.

Only when an exact reviewed local archive is available and authorized, install it into a clean separate consumer directory:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Download an exact reviewed release archive from the [verified inventory](STAGING-INVENTORY.md). Alternatively, with the authorized GitHub Packages authentication, install the umbrella:

    npm install @brajesh31-dev/ascendance-of-a-bookworm-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts

Individual installation commands are in each eligible component guide. The public npm variants remain offline-ready only.

## Compatible consumer document

Every current chapter is a document-level native IIFE, not a JavaScript component factory. Inspect actual input IDs, output selectors, native control type and styles from the original source/contract when supplying host-owned HTML. Run only after compatible markup exists. Keep IDs unique and isolate CSS; one iframe per existing standalone document is the reliable current design. No multi-instance mount or teardown API is promised.

The verified JS/CSS-only edition does not provide standalone markup, picture placeholders or a gallery. Use appropriately licensed host artwork, never copy held material to work around absent package art. A host test may supply authorized source markup/art outside the archive; the runtime itself must load from actual installed package paths, with exact response bytes and original source declaration integrity checked.

Examples and their original fixtures stay source-side, not package payload. Use local HTTP for the example iframe and JSON fixture, a fresh document before rerunning, and correct native events. Distinguish existing source fixture results from installed-package evidence.

## Troubleshooting

- Blank gallery or missing artwork: inspect local root and relative route, CSS/JS/asset paths.
- Fixture cannot load: use HTTP and check the exact local JSON path.
- Native input does not update: inspect required IDs, markup execution order, input/change event and disabled state.
- Missing markup or art in the new candidate: intentional; host owns its presentation.
- If GitHub Packages is inaccessible, use an exact reviewed release archive or authorized source. Public npm submissions remain deferred.

Development browser tests use a separate locked toolchain. Use an already available compatible runtime, or record unavailable browser verification as pending. Never embed access credentials in code, examples, issue comments or logs. See [packages](PACKAGES.md), [testing](TESTING.md) and [architecture](ARCHITECTURE.md).
