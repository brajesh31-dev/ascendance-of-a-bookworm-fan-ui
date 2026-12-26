# Reservation Queue

Manage sample anonymous reservations for a fictional volume, serving first-in order.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing historical illustrated local source archive (not the new code-only preview): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-reservation-queue-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and package/release records are unchanged. The separate planned v0.1.1 preview is exact eligible original JS/CSS plus vetted existing type-only DOM declarations, package metadata and software notices. No HTML, artwork, neutral SVG replacement, examples, named fixtures or applications. Consumer supplies compatible authorized markup; declarations do not establish runtime module exports.

After actual verified v0.1.1 GitHub Packages publication and authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-reservation-queue@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a current registry availability claim. Public npm preparation is separate; actual npmjs.org submission is deferred.

## Component model and actual behavior

Array of exact trimmed case-sensitive aliases, initially Reader A then Reader B. Join rejects empty or duplicate alias. Serve shifts oldest item; button disabled when empty.

### Source-specific state boundary

Case-sensitive duplicate test compares exact trimmed aliases; same name with different case is distinct. New valid join does not clear previous conflict status, so verify actual queue order/count instead of stale status. Serve removes first item; previously served alias may rejoin.

### Worked walkthrough

Join Reader C, repeat: three and duplicate status. Serve: Reader B is first. Serve remaining until empty; Serve disabled. Previously served alias may join again.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1. Reader B` at `#queue .card:first-child`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Native text field, Join/Serve buttons and numbered visible queue; summary reports waiting count, status names served or conflict.

Fictional aliases only, no waitlist contacts, reservation service or notifications. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
