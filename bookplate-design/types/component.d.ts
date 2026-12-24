/** DOM selectors for the Bookplate Design panel. These are not a network API. */
export type ControlId = "label" | "mark" | "border";
export type OutputId = "summary" | "plate" | "motif" | "name" | "status";
export type ComponentSlug = "bookplate-design";
export type FixtureAction = {kind: "click"; selector: string} | {kind: "value"; selector: string; value: string};
export interface ExampleScenario {
  component: ComponentSlug;
  title: string;
  description: string;
  actions: FixtureAction[];
  expected: {selector: string; text: string};
}
export interface InitialControlState {
  value: string | null;
  checked: boolean | null;
  disabled: boolean;
}
export interface InitialState {
  summary: string;
  status: string;
  controls: Partial<Record<ControlId, InitialControlState>>;
}
