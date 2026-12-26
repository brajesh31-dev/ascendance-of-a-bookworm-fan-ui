# Contributing

The collection welcomes independently useful improvements to controls, accessibility, documentation, visual consistency and testing.

1. Confirm a real problem in the current main-branch version, and use fictional test data.
2. Describe the interaction or documentation change. Preserve the unofficial fan-project attribution and original-code-only license.
3. Work in a local checkout (or contributor fork), keeping the upstream repository's single `main` branch. Each commit must change exactly one genuine path. Avoid generated padding, mechanical duplicates or rewriting history.
4. Run the component-specific browser scenario, all contract checks and applicable packaging/Pages checks.
5. Provide exact reproduction and verification results in the pull request. Independent review is required where applicable; do not self-approve or bypass protections.

See [architecture](docs/ARCHITECTURE.md), [testing](docs/TESTING.md) and [release process](docs/RELEASE.md). For security findings, follow [private reporting](SECURITY.md).

## Candidate and native review boundaries

Keep all 25 original source controls and gallery assets intact. The historical v0.1.0 edition is immutable; proposed v0.1.1 is deferred original JS/CSS plus reviewed existing type-only declarations, code-focused docs/license/metadata, without markup/art/examples. Illustrated Imposition stays source-only due to named identities and artwork coupling. Do not claim legacy staging or source tests validate the new candidate.

Review real independent model behavior: signature count and valid shortage, queue order and duplicate rejection, typographic proof or reading progress. Native selector and fixture observations are not exported JavaScript APIs. Preserve the existing rich examples and actionable output rather than add duplicate docs or unsupported controls.
