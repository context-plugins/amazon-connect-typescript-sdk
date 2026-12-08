import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow. */
export const StateContactFlow = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateContactFlow = (typeof StateContactFlow)[keyof typeof StateContactFlow] | (string & {});

export const stateContactFlowSchema: EnumSchema<StateContactFlow> =
  s.enumOf<StateContactFlow>(StateContactFlow);
