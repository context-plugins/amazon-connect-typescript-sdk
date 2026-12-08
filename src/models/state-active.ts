import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The type of flow module. */
export const StateActive = {
  Active: "ACTIVE",
  Archived: "ARCHIVED",
} as const;
export type StateActive = (typeof StateActive)[keyof typeof StateActive] | (string & {});

export const stateActiveSchema: EnumSchema<StateActive> = s.enumOf<StateActive>(StateActive);
