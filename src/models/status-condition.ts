import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the flow. */
export const StatusCondition = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusCondition = (typeof StatusCondition)[keyof typeof StatusCondition] | (string & {});

export const statusConditionSchema: EnumSchema<StatusCondition> = s.enumOf<StatusCondition>(StatusCondition);
