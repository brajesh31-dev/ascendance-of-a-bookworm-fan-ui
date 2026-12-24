# Typesetter Proof: usage

Adjust line height and typography on an original sample paragraph.

## Quick walkthrough

Set type size twenty-four and double leading.

1. Set `#size` to `24`.
2. Set `#height` to `2`.

The sample should display **24 PX · 2 LEADING** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Set 24px and leading 2, inspect summary and actual computed line-height. Choose another system font then compare readability. Return to 18 and 1.5; check at 320 width.

Model: Native range font size, selected line-height and font-family controls modify original sample paragraph inline. Summary names size and leading. No downloaded fonts required.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `24 PX · 2 LEADING`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

No official book text, font license bundle, file export or production proofing.
