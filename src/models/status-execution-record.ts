import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The status of the action execution. */
export const StatusExecutionRecord = {
  Passed: "PASSED",
  Failed: "FAILED",
  InProgress: "IN_PROGRESS",
  Stopped: "STOPPED",
} as const;
export type StatusExecutionRecord =
  | (typeof StatusExecutionRecord)[keyof typeof StatusExecutionRecord]
  | (string & {});

export const statusExecutionRecordSchema: EnumSchema<StatusExecutionRecord> =
  s.enumOf<StatusExecutionRecord>(StatusExecutionRecord);
