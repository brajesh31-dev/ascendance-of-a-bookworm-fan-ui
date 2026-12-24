# Catalog Search: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `catalog-search/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Intersect the Nature genre and Cloud query.

Expected: `1 BOOKS` at `#summary`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Choose Nature: Garden Folio and Cloud Diary. Query Cloud: one. Query Paper: zero until choose All. Clear search to restore four. Leading whitespace affects substring match.

Native search and genre select. Count changes reflect visible records. Zero result is expected under conflicting predicates rather than data loss.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No external search or real library catalogue, persistence or export.
