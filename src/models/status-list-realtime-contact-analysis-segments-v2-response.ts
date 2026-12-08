import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Status of real-time contact analysis. */
export const StatusListRealtimeContactAnalysisSegmentsV2Response = {
  InProgress: "IN_PROGRESS",
  Failed: "FAILED",
  Completed: "COMPLETED",
} as const;
export type StatusListRealtimeContactAnalysisSegmentsV2Response =
  | (typeof StatusListRealtimeContactAnalysisSegmentsV2Response)[keyof typeof StatusListRealtimeContactAnalysisSegmentsV2Response]
  | (string & {});

export const statusListRealtimeContactAnalysisSegmentsV2ResponseSchema: EnumSchema<StatusListRealtimeContactAnalysisSegmentsV2Response> =
  s.enumOf<StatusListRealtimeContactAnalysisSegmentsV2Response>(
    StatusListRealtimeContactAnalysisSegmentsV2Response,
  );
