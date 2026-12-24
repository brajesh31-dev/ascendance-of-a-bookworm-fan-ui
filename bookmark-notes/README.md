# Bookmark Notes

Attach a local reflection to a page number, edit it by saving again and export JSON.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-bookmark-notes-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-bookmark-notes@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Map keyed by integer page 1–200; note trimmed and required. Save overwrites existing page entry. DOM cards sort page ascending; export emits Map pairs in insertion order.

### Worked walkthrough

Save prefilled note on page twelve. Edit Revised note and save same page; count one. Add page two; displayed first, export ordering follows insertion. Remove page twelve via named button.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 NOTES` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native page and note fields with Save/Export. Named Remove page buttons and count; status rejects invalid. Redraw can replace Remove button focus.

Explicit bookmark-notes.json download of [page,note] pairs only. Avoid sensitive notes; no import, remote upload or sync. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
