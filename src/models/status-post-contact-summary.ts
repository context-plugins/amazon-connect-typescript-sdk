import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the summary was successfully COMPLETED or FAILED to be generated. */
export const StatusPostContactSummary = {
  Failed: "FAILED",
  Completed: "COMPLETED",
} as const;
export type StatusPostContactSummary =
  | (typeof StatusPostContactSummary)[keyof typeof StatusPostContactSummary]
  | (string & {});

export const statusPostContactSummarySchema: EnumSchema<StatusPostContactSummary> =
  s.enumOf<StatusPostContactSummary>(StatusPostContactSummary);
