# Theme customization without breaking interaction

The gallery uses an illuminated bookbindery palette: sapphire ink, parchment, dusty rose and burnished gold. Each panel owns its stylesheet; consult its actual design/tokens.json and component design guide rather than assuming central theme globals.

## Add reviewed local overrides

Load a separate stylesheet after the component stylesheet. Keep selectors used by JavaScript and accessible names. The gallery iframe does not inherit parent CSS. Illustrated Imposition uses portrait positions across the original strip; replacing that layout with one static portrait would hide identity. Preserve visible front/back page order and aria-pressed status.

At [Illuminated Palette](../illuminated-palette/index.html), native controls set inline backgrounds. The distinct count detects exact equality, not contrast, so manually check text visibility under custom values. [Paper Dimensions](../paper-dimensions/index.html) changes width and aspect ratio; a fixed-width override conceals model behavior. [Bookplate Design](../bookplate-design/index.html) projects actual border style, motif and label. Retain the output semantics instead of forcing all borders to one style.

## Verify responsive and keyboard meaning

At 930, 390 and 320 CSS pixels, check focus rings, labels, selected state, overflow and disabled actions; repeat with reduced-motion preference and zoom. [Stained Glass Tiles](../stained-glass-tiles/index.html) exposes tile index and color in accessible labels, and restores focus after redraw. [Reading Room Seats](../reading-room-seats/index.html) has actual disabled buttons; do not obscure unavailable positions. [Typesetter Proof](../typesetter-proof/index.html) adjusts its own original paragraph; system font fallback and narrow wrapping may differ across devices.

Record scope, old/new values and actual visual state. Re-run contract, browser and archive gates. Historical v0.1.0 used neutral decorative art. The proposed original-code-only v0.1.1 candidate includes no markup, artwork or neutral replacements and holds Illustrated Imposition. Host-owned compatible markup and independently licensed decoration are required. No anime illustration rights or accessibility certification are granted.
