import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The state of the flow. */
export const StateCondition = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateCondition = (typeof StateCondition)[keyof typeof StateCondition] | (string & {});

export const stateConditionSchema: EnumSchema<StateCondition> = s.enumOf<StateCondition>(StateCondition);
