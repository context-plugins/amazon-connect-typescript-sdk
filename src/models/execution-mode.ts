import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The mode for data import/export execution. */
export const ExecutionMode = {
  OnDemand: "ON_DEMAND",
  Scheduled: "SCHEDULED",
} as const;
export type ExecutionMode = (typeof ExecutionMode)[keyof typeof ExecutionMode] | (string & {});

export const executionModeSchema: EnumSchema<ExecutionMode> = s.enumOf<ExecutionMode>(ExecutionMode);
