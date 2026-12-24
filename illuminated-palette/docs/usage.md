# Illuminated Palette: usage

Build an original ornamental color strip with three adjustable inks and export palette values.

## Quick walkthrough

Match rose to sapphire; count the two remaining distinct inks.

1. Set `#rose` to `#263d61`.

The sample should display **2 DISTINCT INKS** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial three inks. Set rose equal to blue #263d61: two distinct. Set gold to same: one. Choose distinct gold again and export; inspect three-element JSON with repeated blue retained.

Model: Three native color hex values blue, rose, gold, rendered as swatches with visible hex strings. Distinct count uses Set; export downloads array in original control order.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `2 DISTINCT INKS`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Explicit illuminated-palette.json download only; no automatic upload, import or color certification.
