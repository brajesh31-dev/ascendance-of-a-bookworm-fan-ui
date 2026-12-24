# Ascendance of a Bookworm Fan UI — Illuminated Library Bindery

![Original unofficial Ascendance of a Bookworm-inspired illuminated bindery](art/diary-cover.webp)

**25 independently functional controls · 26 original fan-inspired illustrations · 78 responsive browser cases · 26 local archive installation checks**

[Explore the live gallery](https://brajesh31-dev.github.io/ascendance-of-a-bookworm-fan-ui/) · [Releases](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/releases) · [Packages](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/packages) · [Report an issue](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/issues/new/choose)

A parchment, sapphire, dusty rose and burnished gold illuminated library inspired by Ascendance of a Bookworm: Adopted Daughter of an Archduke, featured in [Anime Corner’s Spring 2026 rankings](https://animecorner.me/spring-2026-anime-of-the-season-rankings/). The illustrations are original fan-inspired compositions, not official frames, logos or scripts. The independent, dependency-free panels focus on fictional library bindery pages, circulation desks, imaginary print counts and decorative archive exercises; no real transactions, practical hazardous processes or external actions.

> **Unofficial fan project.** MIT is for the original software only. Fan illustrations, character and series references are excluded; underlying IP belongs to its respective rights holders. The source and live gallery retain original fan-inspired artwork. The optional registry edition is code-only, with neutral decorative placeholders.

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

For the illustrated local archive (not a registry publication), use:

```bash
npm pack . --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-fan-ui-0.1.0.tgz --ignore-scripts
```

After the code-only GitHub Packages release is published, authenticate using a classic token with `read:packages` as explained in [Installation](docs/INSTALLATION.md) and use:

```bash
npm install @brajesh31-dev/ascendance-of-a-bookworm-fan-ui@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The component commands below target the GitHub registry only, not npmjs.org. They require the corresponding version to have been published. The local illustrated packages continue to work offline. See [package editions](docs/PACKAGES.md) for differences.

## Component catalog

The commands below are for the code-only registry edition **after publication**. Each panel's README also includes an offline archive command and links to its real example, contracts and tests.

| Original preview | Component | Chapter | Interaction | GitHub Packages install |
| --- | --- | --- | --- | --- |
| ![Illustration for Illustrated Imposition](illustrated-imposition/assets/illustrated-imposition.webp) | [Illustrated Imposition](illustrated-imposition/) | Bindery | Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-illustrated-imposition@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Signature Fold Count](signature-fold-count/assets/signature-fold-count.webp) | [Signature Fold Count](signature-fold-count/) | Bindery | Model how many four-page folded signatures are needed for a sample book and show unused pages. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-signature-fold-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Shelf Space](shelf-space/assets/shelf-space.webp) | [Shelf Space](shelf-space/) | Bindery | Visualize remaining shelf space from size and book widths with a live shelf bar. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-shelf-space@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Folio Tabs](folio-tabs/assets/folio-tabs.webp) | [Folio Tabs](folio-tabs/) | Bindery | Select and pin a folio section; clear pinned tabs independently while retaining selected page. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-folio-tabs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Paper Dimensions](paper-dimensions/assets/paper-dimensions.webp) | [Paper Dimensions](paper-dimensions/) | Bindery | Preview an abstract page shape with adjustable width and height and calculated area. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-paper-dimensions@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Bookplate Design](bookplate-design/assets/bookplate-design.webp) | [Bookplate Design](bookplate-design/) | Bindery | Create an original bookplate with a label, decorative motif and border style. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-bookplate-design@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Illuminated Palette](illuminated-palette/assets/illuminated-palette.webp) | [Illuminated Palette](illuminated-palette/) | Bindery | Build an original ornamental color strip with three adjustable inks and export palette values. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-illuminated-palette@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Circulation Desk](circulation-desk/assets/circulation-desk.webp) | [Circulation Desk](circulation-desk/) | Reading | Check sample library books out and return them locally with a clear inventory count. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-circulation-desk@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Return Date](return-date/assets/return-date.webp) | [Return Date](return-date/) | Reading | Calculate a fictional library due date from the selected checkout date and loan length. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-return-date@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Reservation Queue](reservation-queue/assets/reservation-queue.webp) | [Reservation Queue](reservation-queue/) | Reading | Manage sample anonymous reservations for a fictional volume, serving first-in order. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-reservation-queue@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Catalog Search](catalog-search/assets/catalog-search.webp) | [Catalog Search](catalog-search/) | Reading | Filter original fictional book titles by genre and search text. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-catalog-search@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Reading Timer](reading-timer/assets/reading-timer.webp) | [Reading Timer](reading-timer/) | Reading | Start, pause and reset a local reading countdown. No sound or notification is sent. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-timer@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Reading Checklist](reading-checklist/assets/reading-checklist.webp) | [Reading Checklist](reading-checklist/) | Reading | Track completion of sample reading tasks with a progress indicator. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-checklist@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Shop Stock](shop-stock/assets/shop-stock.webp) | [Shop Stock](shop-stock/) | Printing | Calculate fictional book stock after restocking and sample sales. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-shop-stock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Print Sheet Count](print-sheet-count/assets/print-sheet-count.webp) | [Print Sheet Count](print-sheet-count/) | Printing | Estimate sample paper sheet count for an edition from page quantity and pages per sheet. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-print-sheet-count@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Fictional Token Price](fictional-token-price/assets/fictional-token-price.webp) | [Fictional Token Price](fictional-token-price/) | Printing | Calculate a sample order total in fictional copper tokens with a fixed discount. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-fictional-token-price@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Book Box Packing](book-box-packing/assets/book-box-packing.webp) | [Book Box Packing](book-box-packing/) | Printing | Preview number of sample book boxes and books in the final box. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-book-box-packing@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Spine Labels](spine-labels/assets/spine-labels.webp) | [Spine Labels](spine-labels/) | Printing | Generate a live book spine label using a short title and shelf identifier. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-spine-labels@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Typesetter Proof](typesetter-proof/assets/typesetter-proof.webp) | [Typesetter Proof](typesetter-proof/) | Printing | Adjust line height and typography on an original sample paragraph. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-typesetter-proof@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Stained Glass Tiles](stained-glass-tiles/assets/stained-glass-tiles.webp) | [Stained Glass Tiles](stained-glass-tiles/) | Archive | Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-stained-glass-tiles@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Genre Sorting](genre-sorting/assets/genre-sorting.webp) | [Genre Sorting](genre-sorting/) | Archive | Place each sample book into a genre shelf and check classifications. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-genre-sorting@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Bookmark Notes](bookmark-notes/assets/bookmark-notes.webp) | [Bookmark Notes](bookmark-notes/) | Archive | Attach a local reflection to a page number, edit it by saving again and export JSON. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-bookmark-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Chapter Progress](chapter-progress/assets/chapter-progress.webp) | [Chapter Progress](chapter-progress/) | Archive | Mark completed chapter count and see verified percentage and remaining chapters. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-chapter-progress@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Reading Overlap](reading-overlap/assets/reading-overlap.webp) | [Reading Overlap](reading-overlap/) | Archive | Compare two sample readers’ selected genres and show their common preferences only. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-overlap@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |
| ![Illustration for Reading Room Seats](reading-room-seats/assets/reading-room-seats.webp) | [Reading Room Seats](reading-room-seats/) | Archive | Reserve sample library event seats on a simple room map with reserved positions disabled. | `npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-room-seats@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts` |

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

Native labels and controls, keyboard-accessible interactions, visible focus treatment, reduced-motion support and responsive panels are checked at 930, 390, and 320 CSS pixels. Component-specific [accessibility review guides](illustrated-imposition/docs/accessibility.md) document the actual controls and feedback. No blanket accessibility certification is asserted.

No tracking, service calls, sign-in, external posting or database is required. Fictional state remains in the page; explicitly downloading an export creates a local file. Do not use the demos to store personal or sensitive information. See [privacy](docs/PRIVACY.md).

## Testing and quality

```bash
npm test                             # structural and component contract checks
npm run test:docs                    # local Markdown/image links and heading anchors
npm run test:security                # local source/manifest safeguards
npm run test:pack                    # clean offline installation of 26 source archives
npm ci --prefix tools/test-runtime --ignore-scripts
tools/test-runtime/node_modules/.bin/playwright install --only-shell chromium
export PLAYWRIGHT_MODULE="$PWD/tools/test-runtime/node_modules/playwright"
npm run test:browser                 # 78 actual cases at three viewport widths
npm run test:examples                # executable fixture-driven embedding checks
```

[Testing guide](docs/TESTING.md) explains the gates, expected checks and how failures are investigated. Browser installer and audit require access to their own official services; the production panel and offline archive tests do not require network access.

## Release and security

- [Changelog](CHANGELOG.md) · [release process](docs/RELEASE.md) · [package editions](docs/PACKAGES.md)
- [Security policy](SECURITY.md) · [threat model](docs/THREAT_MODEL.md) · [dependency update policy](docs/DEPENDENCIES.md)

Pages publishes only after integrity and browser checks. A manually dispatched release workflow builds code-only, checksummed archives; a separate manual GitHub Packages workflow publishes only staged registry packages after checks. Nothing is published automatically to the public npm registry.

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

The source verification gate tests 25 static contracts, the runtime gate exercises 78 component/gallery browser cases at 930, 390 and 320 CSS pixels, and the fixture gate independently checks 75 embedding examples. A reduced-motion viewport is included. These checks complement manual keyboard, contrast and assistive-technology review; they do not certify accessibility. The offline packaging gate installs all 26 illustrated archives and all 26 neutral code-only archives without lifecycle scripts, verifying listed files and archive integrity.

### Distribution and maintenance discipline

The public illustrated repository and its gallery are fan projects. The original software license does not extend to anime property or fan art. The code-only release stage substitutes original neutral vector decoration and removes source-private registry restriction only in the temporary staged manifests. It retains software, local executable examples and documentation. Registry and release workflows are manually dispatched and build checksummed archives; they do not deploy to npmjs.org. Authenticate only to the specified GitHub Packages host and never paste a token in documentation, code or bug reports.

Maintain one main branch and change one genuine file per commit. A documentation correction is its own meaningful change; do not create empty or duplicate padding commits. Keep the production dependency count zero where possible. Playwright is isolated as a locked development dependency, not required by a gallery visitor. Security checks and advisories are evidence at the time checked, not a promise of perpetual security. Report vulnerabilities privately, with a minimal local reproduction and no personal data. Preserve original code, artwork and their rights notices unless a specific tested improvement requires alteration.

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
