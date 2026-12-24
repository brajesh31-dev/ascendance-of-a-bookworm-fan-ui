# Frequently asked questions

## Is this an official bookbinding or library management tool?

No. These are fictional independent UI models. They do not operate a printer, provide real library services, manage physical storage or perform real purchases. The artistic references are unofficial.

## Why are there no books after a search?

The title query and genre selection intersect; a term may not satisfy both filters. Clear the query or choose All to restore matching rows.

## Why did Undo or Serve become disabled?

Imposition Undo requires an accepted previous order. Queue Serve requires at least one alias waiting. Reading Room Seats keeps two reserved positions disabled; Clear never changes those reserved positions. These are intentional local rules.

## Can I install the artwork from a public npm registry?

The illustrated source manifests are private to protect against accidental registry publishing. Offline local tarballs are tested. The optional GitHub Packages edition stages original code plus neutral SVGs and requires verified publication and authentication. No public npmjs.org publishing. See [package editions](PACKAGES.md).

## Do tests prove every interaction is accessible and secure?

No. Native control/feedback, viewport and actual interaction tests, static security checks and locked advisory audits are useful layers. They do not establish full WCAG certification or absence of all vulnerabilities. Review [accessibility](ACCESSIBILITY.md), [testing](TESTING.md), [threat model](THREAT_MODEL.md), and report issues through the proper route.
