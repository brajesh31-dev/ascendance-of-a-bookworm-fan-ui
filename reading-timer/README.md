# Reading Timer

Start, pause and reset a local reading countdown. No sound or notification is sent.

Open index.html directly or serve this folder. No runtime dependencies; local only. Original generated fan-inspired illustration; this unofficial project is not endorsed by rights holders. MIT covers original software, not anime IP or third-party artwork. Fictional illustrated library only.

Install an existing historical illustrated local source archive (not the new code-only preview): `npm install --offline ./brajesh31-dev-ascendance-of-a-bookworm-reading-timer-0.1.0.tgz`.

## Examples, tests and contracts

- [Usage walkthrough](docs/usage.md) and [executable embedding example](examples/index.html)
- [Accessibility](docs/accessibility.md) · [integration](docs/integration.md) · [design tokens](docs/design-tokens.md)
- [Data contract](docs/data-contract.md) · [troubleshooting](docs/troubleshooting.md)
- [Behavioral browser test](tests/interaction.cjs) · [contract test](tests/contract.test.cjs)

## Separate v0.1.1 distribution boundary

Historical v0.1.0 source and package/release records are unchanged. The separate planned v0.1.1 preview is exact eligible original JS/CSS plus vetted existing type-only DOM declarations, package metadata and software notices. No HTML, artwork, neutral SVG replacement, examples, named fixtures or applications. Consumer supplies compatible authorized markup; declarations do not establish runtime module exports.

After actual verified v0.1.1 GitHub Packages publication and authentication, the conditional coordinate is:

```sh
npm install @brajesh31-dev/ascendance-of-a-bookworm-reading-timer@0.1.1 --registry=https://npm.pkg.github.com --ignore-scripts
```

This is not a current registry availability claim. Public npm preparation is separate; actual npmjs.org submission is deferred.

## Component model and actual behavior

Remaining and total seconds start at 30. Valid integer input 1–3600 sets both and stops timer, Start sets local one-second interval, Pause stops, Reset restores total. Zero remaining stops and marks COMPLETE.

### Source-specific state boundary

Any duration input first stops the active setInterval; only valid integer1–3600 replaces total/left and redraws. On invalid input old remaining/total and displayed summary/clock persist, possibly stale RUNNING though interval stopped. Pause, Reset or valid duration redraws. Timer decrements once per actual scheduled tick rather than computing elapsed deadline, so background throttling may cause drift; no precise timer or completion alert.

### Worked walkthrough

Set two seconds, Start, wait for COMPLETE and 0:00, then Reset returns 0:02. Pause midway retains count. Change valid duration stops previous run. Browser throttling may change tick scheduling.

The standalone page retains state only in the current document. The independently runnable [example](examples/index.html) starts a new panel instance and uses the [scenario](examples/scenario.json) to assert `0:02` at `#clock`. Compare visible summary and model actions rather than treating an illustration as proof of functionality.

### Accessibility and limitations

Named Start/Pause/Reset and numeric field; visible time and progress. No live announcement certification; no audio or notification when complete.

No precise timer guarantee, medical or official timing, reminders, persistence or sound. See [data contract](docs/data-contract.md) for logical state and [integration](docs/integration.md) to embed. Always re-run the real browser scenario after modifying source markup, selectors, default options or styling.
