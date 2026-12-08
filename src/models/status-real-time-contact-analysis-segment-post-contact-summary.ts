import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Whether the summary was successfully COMPLETED or FAILED to be generated. */
export const StatusRealTimeContactAnalysisSegmentPostContactSummary = {
  Failed: "FAILED",
  Completed: "COMPLETED",
} as const;
export type StatusRealTimeContactAnalysisSegmentPostContactSummary =
  | (typeof StatusRealTimeContactAnalysisSegmentPostContactSummary)[keyof typeof StatusRealTimeContactAnalysisSegmentPostContactSummary]
  | (string & {});

export const statusRealTimeContactAnalysisSegmentPostContactSummarySchema: EnumSchema<StatusRealTimeContactAnalysisSegmentPostContactSummary> =
  s.enumOf<StatusRealTimeContactAnalysisSegmentPostContactSummary>(
    StatusRealTimeContactAnalysisSegmentPostContactSummary,
  );
