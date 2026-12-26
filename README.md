# Ascendance of a Bookworm Fan UI — Illuminated Library Bindery

![Original unofficial Ascendance of a Bookworm-inspired illuminated bindery](art/diary-cover.webp)

**25 independent native controls · 26 existing source illustrations · 78 baseline responsive browser cases · 26 baseline full-source archive checks**

Test counts describe the existing suite, not a fresh run.

[Explore the live gallery](https://brajesh31-dev.github.io/ascendance-of-a-bookworm-fan-ui/) · [Releases](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/releases) · [Packages](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/packages) · [Report an issue](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/issues/new/choose)

A parchment, sapphire, dusty rose and burnished gold illuminated library inspired by Ascendance of a Bookworm: Adopted Daughter of an Archduke. The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on fictional library bindery pages, circulation desks, imaginary print counts and decorative archive exercises; no real transactions, practical hazardous processes or external actions.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. Historical v0.1.0 used a neutral-geometry/HTML archive design. Verified v0.1.1 is a separate deferred original-code-only candidate with no HTML, artwork, replacement SVG or examples. Illustrated Imposition remains source-only.

## Table of contents

- [Live gallery and design](#live-gallery-and-design)
- [Quick start](#quick-start)
- [Installation and packages](#installation-and-packages)
- [Component catalog](#component-catalog)
- [Embedding and examples](#embedding-and-examples)
- [Architecture](#architecture)
- [Accessibility and privacy](#accessibility-and-privacy)
- [Testing and quality](#testing-and-quality)
- [Release and security](#release-and-security)
- [Contribute and license](#contribute-and-license)
- [Workshop and engineering handbook](#workshop-and-engineering-handbook)
- [Documentation directory](#documentation-directory)

## Live gallery and design

[Open GitHub Pages](https://brajesh31-dev.github.io/ascendance-of-a-bookworm-fan-ui/) to filter chapters, search plain-language descriptions and try panels inline or independently. The gallery uses parchment, sapphire, dusty rose and burnished gold details with hand-inked imagery. Every artwork supports a working panel, rather than standing in for functionality.

![Illustrated Imposition illustrated four-page booklet](illustrated-imposition/assets/illustrated-imposition.webp)

The **Illustrated Imposition** swaps four illustrated pages, shows the front 4|1 and back 2|3 reading layout, and restores previous page order with Undo. Reading covers fictional circulation, queues and timers; Printing models local page counts and typesetting; Archive contains symmetrical tiles, genre filing and seat selection.

| Section | Panels | Example |
| --- | ---: | --- |
| Bindery | 7 | Four-page imposition, signature counts, shelves and bookplates |
| Reading | 6 | Circulation, due dates, reservations and checklist |
| Printing | 6 | Fictional stock, sheet counts, token totals and type proof |
| Archive | 6 | Glass tiles, genres, bookmark notes and seats |

## Quick start

```bash
git clone https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui.git
cd ascendance-of-a-bookworm-fan-ui
python3 -m http.server 8080 --bind 127.0.0.1
```

Navigate to `http://127.0.0.1:8080/`. The standalone panels also work directly from their local HTML files; an HTTP server is needed for the JSON-backed embedding examples. No build step, account or network API is required to use them.

## Installation and packages

The illustrated source gallery retains all 25 chapters and their original fan-inspired source assets. Existing private source manifests describe this full-source layout. A local source inspection archive is not an original-code-only registry artifact.

Historical v0.1.0 release/packages used the earlier neutral geometry and HTML format. Preserve that release and all existing versions. The verified v0.1.1 candidate is a distinct format: reviewed original JS/CSS runtime, audited existing type-only declarations, code-focused docs/license and necessary metadata; no HTML, artwork, neutral SVG or examples. Illustrated Imposition has named franchise identities and CSS artwork atlas dependence, so it remains source-only. The other 24 controls plus one umbrella passed exact rights/content and installed-consumer verification. Source gallery count stays 25.

The 25 v0.1.1 original-code packages are verified on GitHub Packages. Public npm staging and submission remain deferred. A downloaded exact reviewed archive may be installed offline:

    npm install --offline --ignore-scripts /path/to/reviewed-code-only-archive.tgz

Use an actual named archive from the [verified release inventory](docs/STAGING-INVENTORY.md). For the GitHub umbrella, authenticate appropriately and run:

    npm install @brajesh31-dev/ascendance-of-a-bookworm-fan-ui@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
 [Installation](docs/INSTALLATION.md), [package editions](docs/PACKAGES.md), and [release](docs/RELEASE.md) explain the separation.

## Component catalog

The catalog lists existing source controls. Its distribution identity column records verified public GitHub Packages v0.1.1 names. Each eligible chapter guide contains its own exact install command. Illustrated Imposition remains source-only. Chapter guides retain historical local archive/registry instructions as prior-edition context, not current submission permission.

| Original preview | Component | Chapter | Interaction | Verified v0.1.1 scope |
| --- | --- | --- | --- | --- |
| ![Illustration for Illustrated Imposition](illustrated-imposition/assets/illustrated-imposition.webp) | [Illustrated Imposition](illustrated-imposition/) | Bindery | Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits. | **Source-only (held)** |
| ![Illustration for Signature Fold Count](signature-fold-count/assets/signature-fold-count.webp) | [Signature Fold Count](signature-fold-count/) | Bindery | Model how many four-page folded signatures are needed for a sample book and show unused pages. | `@brajesh31-dev/ascendance-of-a-bookworm-signature-fold-count@0.1.1` — verified GitHub preview |
| ![Illustration for Shelf Space](shelf-space/assets/shelf-space.webp) | [Shelf Space](shelf-space/) | Bindery | Visualize remaining shelf space from size and book widths with a live shelf bar. | `@brajesh31-dev/ascendance-of-a-bookworm-shelf-space@0.1.1` — verified GitHub preview |
| ![Illustration for Folio Tabs](folio-tabs/assets/folio-tabs.webp) | [Folio Tabs](folio-tabs/) | Bindery | Select and pin a folio section; clear pinned tabs independently while retaining selected page. | `@brajesh31-dev/ascendance-of-a-bookworm-folio-tabs@0.1.1` — verified GitHub preview |
| ![Illustration for Paper Dimensions](paper-dimensions/assets/paper-dimensions.webp) | [Paper Dimensions](paper-dimensions/) | Bindery | Preview an abstract page shape with adjustable width and height and calculated area. | `@brajesh31-dev/ascendance-of-a-bookworm-paper-dimensions@0.1.1` — verified GitHub preview |
| ![Illustration for Bookplate Design](bookplate-design/assets/bookplate-design.webp) | [Bookplate Design](bookplate-design/) | Bindery | Create an original bookplate with a label, decorative motif and border style. | `@brajesh31-dev/ascendance-of-a-bookworm-bookplate-design@0.1.1` — verified GitHub preview |
| ![Illustration for Illuminated Palette](illuminated-palette/assets/illuminated-palette.webp) | [Illuminated Palette](illuminated-palette/) | Bindery | Build an original ornamental color strip with three adjustable inks and export palette values. | `@brajesh31-dev/ascendance-of-a-bookworm-illuminated-palette@0.1.1` — verified GitHub preview |
| ![Illustration for Circulation Desk](circulation-desk/assets/circulation-desk.webp) | [Circulation Desk](circulation-desk/) | Reading | Check sample library books out and return them locally with a clear inventory count. | `@brajesh31-dev/ascendance-of-a-bookworm-circulation-desk@0.1.1` — verified GitHub preview |
| ![Illustration for Return Date](return-date/assets/return-date.webp) | [Return Date](return-date/) | Reading | Calculate a fictional library due date from the selected checkout date and loan length. | `@brajesh31-dev/ascendance-of-a-bookworm-return-date@0.1.1` — verified GitHub preview |
| ![Illustration for Reservation Queue](reservation-queue/assets/reservation-queue.webp) | [Reservation Queue](reservation-queue/) | Reading | Manage sample anonymous reservations for a fictional volume, serving first-in order. | `@brajesh31-dev/ascendance-of-a-bookworm-reservation-queue@0.1.1` — verified GitHub preview |
| ![Illustration for Catalog Search](catalog-search/assets/catalog-search.webp) | [Catalog Search](catalog-search/) | Reading | Filter original fictional book titles by genre and search text. | `@brajesh31-dev/ascendance-of-a-bookworm-catalog-search@0.1.1` — verified GitHub preview |
| ![Illustration for Reading Timer](reading-timer/assets/reading-timer.webp) | [Reading Timer](reading-timer/) | Reading | Start, pause and reset a local reading countdown. No sound or notification is sent. | `@brajesh31-dev/ascendance-of-a-bookworm-reading-timer@0.1.1` — verified GitHub preview |
| ![Illustration for Reading Checklist](reading-checklist/assets/reading-checklist.webp) | [Reading Checklist](reading-checklist/) | Reading | Track completion of sample reading tasks with a progress indicator. | `@brajesh31-dev/ascendance-of-a-bookworm-reading-checklist@0.1.1` — verified GitHub preview |
| ![Illustration for Shop Stock](shop-stock/assets/shop-stock.webp) | [Shop Stock](shop-stock/) | Printing | Calculate fictional book stock after restocking and sample sales. | `@brajesh31-dev/ascendance-of-a-bookworm-shop-stock@0.1.1` — verified GitHub preview |
| ![Illustration for Print Sheet Count](print-sheet-count/assets/print-sheet-count.webp) | [Print Sheet Count](print-sheet-count/) | Printing | Estimate sample paper sheet count for an edition from page quantity and pages per sheet. | `@brajesh31-dev/ascendance-of-a-bookworm-print-sheet-count@0.1.1` — verified GitHub preview |
| ![Illustration for Fictional Token Price](fictional-token-price/assets/fictional-token-price.webp) | [Fictional Token Price](fictional-token-price/) | Printing | Calculate a sample order total in fictional copper tokens with a fixed discount. | `@brajesh31-dev/ascendance-of-a-bookworm-fictional-token-price@0.1.1` — verified GitHub preview |
| ![Illustration for Book Box Packing](book-box-packing/assets/book-box-packing.webp) | [Book Box Packing](book-box-packing/) | Printing | Preview number of sample book boxes and books in the final box. | `@brajesh31-dev/ascendance-of-a-bookworm-book-box-packing@0.1.1` — verified GitHub preview |
| ![Illustration for Spine Labels](spine-labels/assets/spine-labels.webp) | [Spine Labels](spine-labels/) | Printing | Generate a live book spine label using a short title and shelf identifier. | `@brajesh31-dev/ascendance-of-a-bookworm-spine-labels@0.1.1` — verified GitHub preview |
| ![Illustration for Typesetter Proof](typesetter-proof/assets/typesetter-proof.webp) | [Typesetter Proof](typesetter-proof/) | Printing | Adjust line height and typography on an original sample paragraph. | `@brajesh31-dev/ascendance-of-a-bookworm-typesetter-proof@0.1.1` — verified GitHub preview |
| ![Illustration for Stained Glass Tiles](stained-glass-tiles/assets/stained-glass-tiles.webp) | [Stained Glass Tiles](stained-glass-tiles/) | Archive | Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles. | `@brajesh31-dev/ascendance-of-a-bookworm-stained-glass-tiles@0.1.1` — verified GitHub preview |
| ![Illustration for Genre Sorting](genre-sorting/assets/genre-sorting.webp) | [Genre Sorting](genre-sorting/) | Archive | Place each sample book into a genre shelf and check classifications. | `@brajesh31-dev/ascendance-of-a-bookworm-genre-sorting@0.1.1` — verified GitHub preview |
| ![Illustration for Bookmark Notes](bookmark-notes/assets/bookmark-notes.webp) | [Bookmark Notes](bookmark-notes/) | Archive | Attach a local reflection to a page number, edit it by saving again and export JSON. | `@brajesh31-dev/ascendance-of-a-bookworm-bookmark-notes@0.1.1` — verified GitHub preview |
| ![Illustration for Chapter Progress](chapter-progress/assets/chapter-progress.webp) | [Chapter Progress](chapter-progress/) | Archive | Mark completed chapter count and see verified percentage and remaining chapters. | `@brajesh31-dev/ascendance-of-a-bookworm-chapter-progress@0.1.1` — verified GitHub preview |
| ![Illustration for Reading Overlap](reading-overlap/assets/reading-overlap.webp) | [Reading Overlap](reading-overlap/) | Archive | Compare two sample readers’ selected genres and show their common preferences only. | `@brajesh31-dev/ascendance-of-a-bookworm-reading-overlap@0.1.1` — verified GitHub preview |
| ![Illustration for Reading Room Seats](reading-room-seats/assets/reading-room-seats.webp) | [Reading Room Seats](reading-room-seats/) | Archive | Reserve sample library event seats on a simple room map with reserved positions disabled. | `@brajesh31-dev/ascendance-of-a-bookworm-reading-room-seats@0.1.1` — verified GitHub preview |

## Embedding and examples

Each panel has an executable local example that loads its standalone HTML in an iframe and applies an actual sample interaction, with expected-state verification. Visit [Illustrated Imposition example](illustrated-imposition/examples/index.html) with the local server running; press **Run sample**. Examples are local and deliberately omit remote actions.

```html
<iframe src="illustrated-imposition/index.html" title="Illustrated Imposition interactive panel"></iframe>
```

See [examples guide](docs/EXAMPLES.md) and [architecture](docs/ARCHITECTURE.md). A machine-readable [catalog](catalog.json) links every component, independent package, fixture and test.

## Architecture

```text
index.html, gallery.js, gallery.css       # searchable gallery
art/diary-cover.webp                    # original unofficial cover
component-name/
  index.html, component-name.css, component-name.js
  assets/                               # original fan-inspired image
  component.json, package.json, LICENSE  # package & component metadata
  contracts/, types/, design/            # DOM and CSS design contracts
  docs/, examples/, tests/               # runbook, fixtures, interaction tests
docs/                                    # collection-level developer guides
tools/                                   # browser, static, pack and security validation
.github/                                 # CI, Pages, manual release/packages and templates
```

The gallery's iframe loads local component pages; component source uses native DOM APIs and CSS. There are zero runtime npm dependencies. Only the browser-test runtime uses version-locked development tooling.

## Accessibility and privacy

The source uses native labels and controls, keyboard-accessible interactions, visible focus treatment and reduced-motion support; the baseline suite defines responsive checks at 930, 390, and 320 CSS pixels. Component-specific [accessibility review guides](illustrated-imposition/docs/accessibility.md) document the actual controls and feedback. No blanket accessibility certification is asserted.

No tracking, service calls, sign-in, external posting or database is required. Fictional state remains in the page; explicitly downloading an export creates a local file. Do not use the demos to store personal or sensitive information. See [privacy](docs/PRIVACY.md).

## Testing and quality

```bash
npm test                             # structural and component contract checks
npm run test:docs                    # local Markdown/image links and heading anchors
npm run test:security                # local source/manifest safeguards
npm run test:pack                    # clean offline installation of 26 source archives
# Use an already available compatible Playwright/Chromium runtime
# Set PLAYWRIGHT_MODULE to its installed module path if required
npm run test:browser                 # 78 actual cases at three viewport widths
npm run test:examples                # executable fixture-driven embedding checks
```

[Testing guide](docs/TESTING.md) explains the gates, expected checks and how failures are investigated. Browser installer and audit require access to their own official services; the production panel and offline archive tests do not require network access.

## Release and security

- [Changelog](CHANGELOG.md) · [release process](docs/RELEASE.md) · [package editions](docs/PACKAGES.md)
- [Security policy](SECURITY.md) · [threat model](docs/THREAT_MODEL.md) · [dependency update policy](docs/DEPENDENCIES.md)

Pages publishes only after integrity and browser checks. The baseline neutral-geometry/HTML stage and manual workflows belong to historical v0.1.0, not evidence for v0.1.1. The strict original-code candidate requires separately reviewed exact allowlists and installed-runtime verification. Actual npm staging and submissions remain deferred; no new candidate GitHub publication is verified.

## Contribute and license

See [Contributing](CONTRIBUTING.md), [Code of conduct](CODE_OF_CONDUCT.md), [support](SUPPORT.md) and [attribution notice](NOTICE.md). Maintain a single `main` branch and one real changed path per commit. Keep changes independently reviewable and exercise their actual entry points.

[MIT software license](LICENSE) covers the original software only. Anime property and fan-inspired illustrations are not relicensed. No endorsement or affiliation.


## Workshop and engineering handbook

The visual direction is an open illustrated book rather than a generic dashboard. The restrained parchment surface makes sapphire selection and dusty-rose accent legible; burnished gold lines separate page objects from inputs. The folio artwork is strictly supplementary to real native controls. A user can identify which page is selected, which order is valid, and which actions are unavailable through text, buttons and state feedback without inferring behavior from the artwork.

The walkthroughs below explain representative independent models. Start a local server, open a panel, and replay the verified sample. Every page owns its state. The title chosen in one example does not become a record in another, and clicking a fictional reservation or seat never contacts a service.

### Bindery: swapping, folding and visual projection

Choose Tuuli's portrait in Illustrated Imposition, place it in first position and compare both faces of the booklet. The front is Page 4 beside Page 1 and the back Page 2 beside Page 3. The original four identities are retained by swapping, so the unique count is invariant. Focus returns to the chosen portrait after selection; Undo restores the last accepted order. Switching view mode merely hides a sheet face; it does not rewrite the page order. This is an abstract four-page model, not manufacturing or printer instructions.

Signature Fold Count demonstrates ceil(pages/4) and unused positions. For eight pages expect two signatures, no blanks; for nine expect three and three blanks. Shelf Space uses typed width and remaining measurement rather than only a painted bar. Folio Tabs separates current selection from pinned sections, so clearing does not change the current page. Paper Dimensions, Bookplate Design and Illuminated Palette are examples of projection from native input values to geometry, border styles, text and color. The distinct ink count checks equality, not perceptual contrast; only an explicit Export downloads color values.

![Bindery design study](bookplate-design/assets/bookplate-design.webp)

### Reading: independent collections and local time

Circulation Desk holds a Set of borrowed title indices. Each row has a title-specific Borrow or Return button and derived availability. Borrowed plus available remains three. Reservation Queue differs: order matters, exact trimmed aliases cannot duplicate, and Serve removes the front. Catalog Search filters four fixed records rather than changing them. Use Nature and Cloud together for one visible result; clear query to recover other matching titles. Return Date adds calendar days in UTC, not time of day, and is not a real overdue policy.

Reading Timer starts from a selected number of seconds and explicitly stops at zero. It is not precise under tab throttling, does not play music or sound or issue notifications, and never contacts a scheduler. Reading Checklist counts native checkbox states. No reading records persist on refresh or leave the document.

![Reading-room design study](circulation-desk/assets/circulation-desk.webp)

### Printing: distinguish invalid from valid shortage

The stock model computes opening stock plus arrival minus sold. A negative integer stock is a meaningful fictional shortage; invalid input clears the result instead. Print Sheet Count rounds each copy separately, so 25 pages at four pages per sheet across ten sample copies produces seventy sheets. Fictional Token Price is fixed-discount arithmetic floored at zero and never uses actual money. Book Box Packing rounds the number of boxes and calculates the actual count in the last box. These demonstrations are neither production printing methods nor transactions. Spine Labels project text rather than interpreting HTML, and Typesetter Proof changes actual paragraph size and leading. Use the text summary and style in tests rather than an image alone.

![Typesetter visual study](typesetter-proof/assets/typesetter-proof.webp)

### Archive: classification, notes and accessible visual state

Stained Glass Tiles models twelve positions in three rows with a mirrored column toggle. Cycling the first tile with Mirror selected changes its fourth-column partner too. The summary counts positions changed from the base color. Buttons expose index and color number and restore focus. Genre Sorting stores one shelf per title; changing a shelf replaces the earlier assignment. The Check action compares assignments with a fixed model, so filed count and correct count can differ. Bookmark Notes stores a map of page-number keys; saving again replaces the same record rather than duplicating it. Display sorting by page is separate from export insertion order. Chapter Progress computes rounded percentages, Reading Overlap intersects two genre sets, and Reading Room Seats uses reserved disabled positions independently of chosen available seats.

![Archive decorative study](stained-glass-tiles/assets/stained-glass-tiles.webp)

### Work with the actual contracts

A developer starts from the manifest, not from guessed selectors. Each component has a native-control contract, output contract, typed selector declarations, design tokens, initial and expected fixtures, independent browser scenario and a static check that verifies file paths and selector definitions. The embedding example loads a clean same-origin iframe and a fixture JSON file; value assignments dispatch native input and change events, while click actions use actual controls. Inspect the exact target output after the example executes. Reload resets the example page. If a component uses persistent API calls in your own derivative, you need to design your own authentication, privacy and data handling, rather than assuming this local demo already provides those.

The source verification gate tests 25 static contracts, the runtime gate exercises 78 component/gallery browser cases at 930, 390 and 320 CSS pixels, and the fixture gate independently checks 75 embedding examples. A reduced-motion viewport is included. These checks complement manual keyboard, contrast and assistive-technology review; they do not certify accessibility. Historical full-source and neutral-edition packaging gates each installed 26 archives offline with lifecycle scripts disabled. They do not verify the proposed narrower candidate.

### Distribution and maintenance discipline

The public illustrated source and gallery remain unofficial fan projects. Historical v0.1.0 used neutral decoration, executable examples and HTML; preserve those earlier versions. Verified v0.1.1 instead omits HTML, art, neutral substitutes and examples, and holds Illustrated Imposition. The legacy stage/publisher scripts belong to the historical edition, not authorization for a new registry operation. Future offline preparation, installed runtime verification, release and package state must each be evidenced separately. Actual npm staging and submission remain deferred.

Maintain one main branch and change one genuine file per commit. A documentation correction is its own meaningful change; do not create empty or duplicate padding commits. Keep the production dependency count zero where possible. Playwright is isolated as a locked development dependency, not required by a gallery visitor. Security checks and advisories are evidence at the time checked, not a promise of perpetual security. Report vulnerabilities privately, with a minimal local reproduction and no personal data. Preserve original code, artwork and their rights notices unless a specific tested improvement requires alteration.

## Original-code consumer boundary

The current standalone scripts are native document IIFEs. Existing type files describe actual selectors, scenario and fixture structure, not exported runtime factories or CustomEvent APIs. Every host document must supply compatible native markup with unique expected IDs. Keep independent instances isolated, and distinguish visible DOM state from host-owned persistent data. The proposed JS/CSS-only archive does not ship a runnable illustrated document.

Illustrated Imposition remains source-only because its selected page identities refer to the franchise and its CSS portrait atlas depends on existing artwork. This does not remove the original four-page permutation/undo model from the source gallery. The other technical candidates require exact allowlist and source byte reviews independently.

```mermaid
flowchart LR
  A[Searchable gallery] --> B[Local chapter iframe]
  A --> C[Standalone chapter]
  B --> D[Native input handlers]
  C --> D
  D --> E[Local model and validation]
  E --> F[DOM or geometric display]
  E --> G[Authored local download]
  H[Source WebP artwork] --> B
  H --> I[Imposition portrait atlas]
  I --> F
```

For future authorized original-code archive tests, serve the exact installed CSS/JS through installed paths and supply separately authorized compatible fixture markup/art. Verify response bytes, paths, actual native action/state and existing type declaration integrity; reject source runtime fallback. Source gallery browser results, historical neutral archive results and proposed installed artifact evidence are different. The proposed umbrella must contain only the eligible 24 control runtime paths, not the held imposition or gallery markup/assets. Archive verification variants do not authorize registry login or submission.

## Documentation directory

- [Accessibility](docs/ACCESSIBILITY.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Architecture Decisions](docs/ARCHITECTURE_DECISIONS.md)
- [Dependencies](docs/DEPENDENCIES.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Examples](docs/EXAMPLES.md)
- [Faq](docs/FAQ.md)
- [Installation](docs/INSTALLATION.md)
- [Maintainers](docs/MAINTAINERS.md)
- [Packages](docs/PACKAGES.md)
- [Performance](docs/PERFORMANCE.md)
- [Privacy](docs/PRIVACY.md)
- [Release](docs/RELEASE.md)
- [Testing](docs/TESTING.md)
- [Theme Customization](docs/THEME_CUSTOMIZATION.md)
- [Threat Model](docs/THREAT_MODEL.md)
- [Triage Runbook](docs/TRIAGE_RUNBOOK.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Tutorial Archive](docs/TUTORIAL_ARCHIVE.md)
- [Tutorial Bindery](docs/TUTORIAL_BINDERY.md)
- [Tutorial Reading](docs/TUTORIAL_READING.md)

## Original-code archive preparation

All 24 eligible original runtime pairs and their existing type-only declarations passed the exact source audit, while Illustrated Imposition remains source-only because its runtime references fan artwork and character data. Three destination variants, 75 archives including umbrella packages, passed offline installation with 432 exact installed original JS/CSS/type byte matches and 651 export resolutions. The [audit roster](tools/source-audit.json), [package documentation](docs/PACKAGES.md) and [release procedure](docs/RELEASE.md) describe the boundary between historical v0.1.0 and the verified separate v0.1.1. All 25 illustrated chapters remain in the full source and gallery. No public npm submission has taken place.

## Verified v0.1.1 distribution

[Distribution inventory](docs/STAGING-INVENTORY.md) records 25 verified new public GitHub package versions, 25 named releases, 75 exact release attachments and 50 prepared public npm scope archives not submitted. All 26 earlier v0.1.0 versions and the historical umbrella release remain unchanged. All 51 canonical live gallery and example URLs passed direct verification.
