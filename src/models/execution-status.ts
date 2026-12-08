import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The job status enum string. */
export const ExecutionStatus = {
  Completed: "COMPLETED",
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
} as const;
export type ExecutionStatus = (typeof ExecutionStatus)[keyof typeof ExecutionStatus] | (string & {});

export const executionStatusSchema: EnumSchema<ExecutionStatus> = s.enumOf<ExecutionStatus>(ExecutionStatus);
