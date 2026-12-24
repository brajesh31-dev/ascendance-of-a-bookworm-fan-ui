# Reading Room Seats

Reserve sample library event seats on a simple room map with reserved positions disabled.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing local archive: `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-reading-room-seats-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

The intended code-only GitHub Packages installation command, **after publication** and [authentication](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md):

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-room-seats@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The code-only edition ships neutral decoration instead of anime fan illustrations; source and Pages retain the original fan-inspired art with the existing rights notice.

## Component model and actual behavior

12 fixed numbered buttons; indices two and six (seats 3 and 7) reserved and disabled. Selected Set tracks available indices, Clear empties selected only.

### Worked walkthrough

Select Seat 2: one chosen. Select Seat 4: two. Seat 3 remains disabled. Toggle Seat 2 off: one. Clear: zero and reserved buttons stay disabled.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `1 CHOSEN` at `#summary`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named seat buttons, aria-pressed and actual disabled property. Summary counts chosen only, not reserved positions. No actual accessible seating claims.

No real booking, venue allocation, ticket purchase, notification or persistence. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
