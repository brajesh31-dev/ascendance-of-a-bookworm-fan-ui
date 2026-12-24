# Illustrated Imposition

Arrange four original illustrated folio pages and see both sides of a folded four-page booklet. Validate the page order and undo edits.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-illustrated-imposition-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-illustrated-imposition@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

Four immutable page identities and a permutation represent the booklet. A selected portrait is separate from target position. Place swaps the two entries and snapshots order, while view mode only chooses front, back or both. Front contains positions four and one; back contains two and three.

### Worked walkthrough

Select Tuuli cover using Enter; focus returns to her button. Place at the default first position; Reading order begins Tuuli and ends Rozemyne. Inspect FRONT Page 4 Rozemyne. Switch mode to Back; inspect Page 2 Ferdinand and Page 3 Lutz. Undo restores order without changing viewing mode.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne` at `#reading`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Portrait selection exposes aria-pressed with accessible character and role names. Keyboard focus restores on portrait redraw. Native select and Undo are operable independently; empty-history Undo is disabled.

No production print imposition, file export, persistent state or external action. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
