/** DOM selectors for the Shelf Space panel. These are not a network API. */
export type ControlId = "width" | "usedwidth";
export type OutputId = "summary" | "shelf" | "used" | "remaining" | "status";
export type ComponentSlug = "shelf-space";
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
