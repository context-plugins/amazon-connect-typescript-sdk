import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The status of the most recent validation run for this evaluation form. Valid values: IN_PROGRESS,
 * COMPLETED, FAILED.
 */
export const LatestValidationStatus = {
  InProgress: "IN_PROGRESS",
  Completed: "COMPLETED",
  Failed: "FAILED",
} as const;
export type LatestValidationStatus =
  | (typeof LatestValidationStatus)[keyof typeof LatestValidationStatus]
  | (string & {});

export const latestValidationStatusSchema: EnumSchema<LatestValidationStatus> =
  s.enumOf<LatestValidationStatus>(LatestValidationStatus);
