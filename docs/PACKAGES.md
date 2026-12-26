# Package editions and distribution boundaries

The repository has an existing illustrated source/gallery edition, with 25 independently interactive controls and 26 WebP images. Its source manifests are private because the full source includes artwork excluded from the original-software license.

| Edition | Status | Archive boundary |
|---|---|---|
| Illustrated source | Existing source gallery / local inspection | 25 native HTML documents with companion JS, CSS, art and developer examples. Source art not part of MIT code grant. |
| Historical v0.1.0 | Existing release and historical package edition; versions remain unchanged | Earlier neutral geometric artwork and HTML archive design, not the proposed new package format. |
| Proposed v0.1.1 | Deferred, no verified new release or registry submission | 24 candidate original JS/CSS runtimes and audited existing type-only declarations, code-focused docs/license and required packaging metadata. No HTML, art, neutral SVG or examples. |
| Illustrated Imposition | Source-only hold | Named franchise folio identities and a hardcoded source artwork portrait atlas in CSS. Keep original source behavior without attempting to redistribute or substitute its art. |

The other 24 controls plus one umbrella (25 candidate artifacts) still require exact original-code content and path review. The 25-control source gallery is not reduced by that hold. Do not include held runtime in the candidate umbrella or replace source art with neutral placeholders to work around the exclusion.

## Source and historical archives

The baseline local full-source verification checks 26 source manifests, including original chapter markup, examples and source images. The old neutral stage and publisher belong to the historical v0.1.0 design and must not be invoked as evidence for v0.1.1. Do not alter historical tags or versions. GitHub automatic source archives may contain the illustrated source; they are distinct from reviewed explicit software-only release attachments.

## Proposed consumer verification

When separately authorized, audit exact original JS/CSS paths and existing type-only declaration bytes, code-focused documentation and package metadata. Build an explicit allowlist rather than copying source directories. Exclude all component HTML, artwork, neutral replacement decorations, examples, gallery runtime and unreviewed content. The reviewed source declarations describe native selectors and fixtures, not runtime exports.

Install an actual reviewed local artifact offline into a clean consumer with lifecycle scripts disabled. The host must provide compatible native markup and uniquely scoped IDs. Separate authorized source markup/art may be used only as browser test fixtures, not artifact payload. Verify installed JS/CSS response paths and exact bytes, reviewed declarations, native actions and visible state; fail on source-runtime fallback. A source interaction cannot prove an installed package works.

Actual npm staging, login, polling, submission and publication remain deferred. A three-scope offline preparation, when authorized, checks archive layout only; it does not contact registries. Proposed package identities are not available installation endpoints. Do not publish, replace versions, change visibility or spend funds based on this guide.

See [installation](INSTALLATION.md), [release](RELEASE.md), [testing](TESTING.md) and [notice](../NOTICE.md).

## Reviewed package preparation evidence

The [source audit](../tools/source-audit.json) binds each eligible entry and hold to original source paths and hashes. Run `node tools/build-book-code-packages.mjs --source . --output /tmp/book-code-only` in an empty destination and `node tools/verify-book-code-packages.mjs --source . --output /tmp/book-code-only` to reproduce the exact artifacts. The current offline audit verified 75 isolated installs, 432 installed original JS/CSS/type byte comparisons, 651 export resolutions and all 153 deterministic replay files. No HTML, artwork, media, neutral replacements, examples or source-side fixture data enters the reviewed code-only archives. Illustrated Imposition remains in the illustrated source gallery. Public npm submissions remain deferred; local readiness is not public availability.
