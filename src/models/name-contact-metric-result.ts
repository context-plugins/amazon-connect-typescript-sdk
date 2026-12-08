import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The name of the metric that was retrieved. This corresponds to the metric name specified in the
 * request, such as POSITION_IN_QUEUE or ESTIMATED_WAIT_TIME.
 */
export const NameContactMetricResult = {
  EstimatedWaitTime: "ESTIMATED_WAIT_TIME",
  PositionInQueue: "POSITION_IN_QUEUE",
} as const;
export type NameContactMetricResult =
  | (typeof NameContactMetricResult)[keyof typeof NameContactMetricResult]
  | (string & {});

export const nameContactMetricResultSchema: EnumSchema<NameContactMetricResult> =
  s.enumOf<NameContactMetricResult>(NameContactMetricResult);
