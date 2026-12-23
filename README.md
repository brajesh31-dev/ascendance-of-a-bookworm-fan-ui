# Ascendance of a Bookworm: Adopted Daughter of an Archduke — Unofficial Fan UI

25 independent functional original bookbindery, reading, printing and archive controls. Inspired by the anime listed #22 Spring and #29 Summer 2026 in [Anime Corner Spring](https://animecorner.me/spring-2026-anime-of-the-season-rankings/) and [Summer](https://animecorner.me/summer-2026-anime-of-the-season-rankings/) rankings. Original generated fan-inspired illustrations, no official assets, copied frames, script or logos; no endorsement or affiliation. MIT original software only, excludes anime IP and fan illustrations. Peaceful fictional library activities and abstract decorative paper layouts, no practical hazardous processes or external actions.

Open index.html via a local static server or each component independently without network. Local archive installation: `npm install --offline ./component-archive.tgz`. No registry publication.

## Components

- [Illustrated Imposition](illustrated-imposition/): Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits.
- [Signature Fold Count](signature-fold-count/): Model how many four-page folded signatures are needed for a sample book and show unused pages.
- [Shelf Space](shelf-space/): Visualize remaining shelf space from size and book widths with a live shelf bar.
- [Folio Tabs](folio-tabs/): Select and pin a folio section; clear pinned tabs independently while retaining selected page.
- [Paper Dimensions](paper-dimensions/): Preview an abstract page shape with adjustable width and height and calculated area.
- [Bookplate Design](bookplate-design/): Create an original bookplate with a label, decorative motif and border style.
- [Illuminated Palette](illuminated-palette/): Build an original ornamental color strip with three adjustable inks and export palette values.
- [Circulation Desk](circulation-desk/): Check sample library books out and return them locally with a clear inventory count.
- [Return Date](return-date/): Calculate a fictional library due date from the selected checkout date and loan length.
- [Reservation Queue](reservation-queue/): Manage sample anonymous reservations for a fictional volume, serving first-in order.
- [Catalog Search](catalog-search/): Filter original fictional book titles by genre and search text.
- [Reading Timer](reading-timer/): Start, pause and reset a local reading countdown. No sound or notification is sent.
- [Reading Checklist](reading-checklist/): Track completion of sample reading tasks with a progress indicator.
- [Shop Stock](shop-stock/): Calculate fictional book stock after restocking and sample sales.
- [Print Sheet Count](print-sheet-count/): Estimate sample paper sheet count for an edition from page quantity and pages per sheet.
- [Fictional Token Price](fictional-token-price/): Calculate a sample order total in fictional copper tokens with a fixed discount.
- [Book Box Packing](book-box-packing/): Preview number of sample book boxes and books in the final box.
- [Spine Labels](spine-labels/): Generate a live book spine label using a short title and shelf identifier.
- [Typesetter Proof](typesetter-proof/): Adjust line height and typography on an original sample paragraph.
- [Stained Glass Tiles](stained-glass-tiles/): Create a symmetrical decorative stained-glass pattern by cycling colors in paired mirror tiles.
- [Genre Sorting](genre-sorting/): Place each sample book into a genre shelf and check classifications.
- [Bookmark Notes](bookmark-notes/): Attach a local reflection to a page number, edit it by saving again and export JSON.
- [Chapter Progress](chapter-progress/): Mark completed chapter count and see verified percentage and remaining chapters.
- [Reading Overlap](reading-overlap/): Compare two sample readers’ selected genres and show their common preferences only.
- [Reading Room Seats](reading-room-seats/): Reserve sample library event seats on a simple room map with reserved positions disabled.

## Verification

Run `node tools/verify-all.cjs` with Playwright and `bash tools/verify-pack.sh` for clean offline archives.
