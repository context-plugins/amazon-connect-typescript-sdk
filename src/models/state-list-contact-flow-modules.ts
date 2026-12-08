import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StateListContactFlowModules = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateListContactFlowModules =
  | (typeof StateListContactFlowModules)[keyof typeof StateListContactFlowModules]
  | (string & {});

export const stateListContactFlowModulesSchema: EnumSchema<StateListContactFlowModules> =
  s.enumOf<StateListContactFlowModules>(StateListContactFlowModules);
