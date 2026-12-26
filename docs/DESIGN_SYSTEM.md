# Design system

The illustrated gallery uses an illustrated bindery with parchment, sapphire ink, dusty rose and burnished gold accents. Preserve legible text and distinguish action state from visual decoration. Each component's design token file is a snapshot of its actual CSS custom properties; if a CSS update changes a token, update its contract too.

Historical v0.1.0 neutral SVG art was a fallback, not a fan illustration. Verified v0.1.1 has no markup/art or neutral SVG fallback. Hosts supply compatible original markup and licensed art; Illustrated Imposition is held source-only.

## Applying actual CSS tokens

See [theme customization](THEME_CUSTOMIZATION.md) for override approach. Each panel's design/tokens.json reflects its own stylesheet, and its design guide describes real state feedback. Do not replace selectors or switch artwork rights to implement a particular visual theme. Native control labels, focus rings, status text and invalid-state messages remain essential design elements, not decoration. Use the fixture and browser assertions to confirm interaction after any style change.
