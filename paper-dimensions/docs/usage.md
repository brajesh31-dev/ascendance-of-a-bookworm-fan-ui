# Paper Dimensions: usage

Preview an abstract page shape with adjustable width and height and calculated area.

## Quick walkthrough

Change the abstract page width to twenty.

1. Set `#width` to `20`.

The sample should display **20 × 18** at `#summary`.

[Run the standalone panel](../index.html) or [load the executable embedding example](../examples/index.html). The source example starts with fresh state; reload if you want to repeat it. Nothing is sent to a service.

## Extended interaction workshop

Initial twelve by eighteen gives 216 square units. Width twenty gives twenty by eighteen and 360. Adjust height ten to compare aspect and area 200. Change back and inspect layout at narrow widths.

Model: Two bounded native inputs set width percentage relative to maximum thirty, aspect ratio width/height and area product. Geometry changes while illustration is decorative.

Start from a clean page and inspect each transition. If an operation is rejected, verify previous accepted state stays intact before repeating. The browser fixture tests the representative result `20 × 18`; the full interaction test covers additional behavior. These exercises use fictional library and print-shop sample data, not connected services.

Abstract geometry only; not physical printing dimensions, file export or fabrication instructions.
