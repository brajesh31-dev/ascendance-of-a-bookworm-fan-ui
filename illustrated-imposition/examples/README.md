# Illustrated Imposition: executable example

Serve the repository via local HTTP (see [installation](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/INSTALLATION.md)), then open `illustrated-imposition/examples/` in your browser. Press **Run sample** to apply the fixture to the embedded panel and compare the exact outcome. Press **Reload panel** before repeating. The harness loads only relative local files.

Sample: Swap Tuuli into the first page and inspect the new reading order with only the back sheet displayed.

Expected: `Reading order: Tuuli → Ferdinand → Lutz → Rozemyne` at `#reading`. See [scenario syntax](https://github.com/brajesh31-dev/ascendance-of-a-bookworm-fan-ui/blob/main/docs/EXAMPLES.md) to adapt the example to your own licensed assets.

## Practice and diagnose

Select Tuuli cover using Enter; focus returns to her button. Place at the default first position; Reading order begins Tuuli and ends Rozemyne. Inspect FRONT Page 4 Rozemyne. Switch mode to Back; inspect Page 2 Ferdinand and Page 3 Lutz. Undo restores order without changing viewing mode.

Portrait selection exposes aria-pressed with accessible character and role names. Keyboard focus restores on portrait redraw. Native select and Undo are operable independently; empty-history Undo is disabled.

The example has its own resettable in-page state and exact expected fixture. A changed control label or option may cause the harness to fail; compare native event dispatch and field state first. Rerun the interactive scenario from the original panel before changing fixture data. No production print imposition, file export, persistent state or external action.
