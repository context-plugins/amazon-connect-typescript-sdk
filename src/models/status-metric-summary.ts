import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The publish status of the metric. */
export const StatusMetricSummary = {
  Published: "PUBLISHED",
  Saved: "SAVED",
} as const;
export type StatusMetricSummary =
  | (typeof StatusMetricSummary)[keyof typeof StatusMetricSummary]
  | (string & {});

export const statusMetricSummarySchema: EnumSchema<StatusMetricSummary> =
  s.enumOf<StatusMetricSummary>(StatusMetricSummary);
