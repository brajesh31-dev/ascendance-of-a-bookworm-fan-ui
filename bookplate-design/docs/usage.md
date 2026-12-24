# Bookplate Design: usage

Create an original bookplate with a label, decorative motif and border style.

## Quick walkthrough

Edit sample plate label and choose dashed border.

1. Set `#label` to `Study shelf`.
2. Set `#border` to `dashed`.

The sample should display **Study shelf** at `#name`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set label Study shelf; select dashed border, inspect name and actual CSS border. Choose a new ornament and compare motif. Empty label removes text without removing ornament. Re-enter label.

Model: Label string, ornament option and border style are projected directly into an original plate with textContent, inline borderStyle and uppercase style summary.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `Study shelf`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No trademark artwork, image export, physical manufacture or external service.
