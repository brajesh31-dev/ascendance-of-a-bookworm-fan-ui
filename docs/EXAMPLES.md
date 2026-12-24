# Executable examples

Serve the checkout over local HTTP, navigate to a component's examples folder and press Run sample. The iframe loads the real component; the example fetches its sibling scenario.json, checks its same-origin document, triggers the listed action(s) and compares exact text to an expected value.

Scenario schema:
- component/title/description identify the case;
- actions are {kind: "click", selector: "…"} or {kind: "value", selector: "…", value: "…"};
- expected is {selector: "…", text: "…"}.

Use native DOM values for selects, ranges and color fields. Examples do not accept arbitrary remote selectors or upload data. Reload the panel before repeating. Source examples are developer aids and should not be embedded from an untrusted origin. Type declarations document the fixture shape.

The gallery browser tests and component interaction suites exercise more states than a single example. The example suite checks every sample at three widths.

## Three representative fixtures

- [Illustrated Imposition](../illustrated-imposition/examples/index.html): choose Tuuli, Place, Back; assert updated reading order.
- [Reservation Queue](../reservation-queue/examples/index.html): join Reader C then Serve; assert Reader B is first.
- [Print Sheet Count](../print-sheet-count/examples/index.html): set 25 pages; assert 70 sheets.
- [Stained Glass Tiles](../stained-glass-tiles/examples/index.html): cycle first tile; assert two colored.

Fixtures are not recordings or screenshots. The embedding harness uses the actual same-origin document, finds real native controls and dispatches both input and change with modified values. It compares real rendered text. Run a sample from fresh state, then Reload. Browser tests validate additional interaction boundaries, not merely fixture completion. If a component depends on dynamic accessible labels, refresh when a filtered/re-rendered button disappears rather than targeting stale nodes.
