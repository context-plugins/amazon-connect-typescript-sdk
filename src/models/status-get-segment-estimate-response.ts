import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The current status of the query. */
export const StatusGetSegmentEstimateResponse = {
  Running: "RUNNING",
  Succeeded: "SUCCEEDED",
  Failed: "FAILED",
} as const;
export type StatusGetSegmentEstimateResponse =
  | (typeof StatusGetSegmentEstimateResponse)[keyof typeof StatusGetSegmentEstimateResponse]
  | (string & {});

export const statusGetSegmentEstimateResponseSchema: EnumSchema<StatusGetSegmentEstimateResponse> =
  s.enumOf<StatusGetSegmentEstimateResponse>(StatusGetSegmentEstimateResponse);
