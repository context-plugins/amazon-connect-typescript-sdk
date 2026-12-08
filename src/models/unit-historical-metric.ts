import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The unit for the metric. */
export const UnitHistoricalMetric = {
  Seconds: "SECONDS",
  Count: "COUNT",
  Percent: "PERCENT",
} as const;
export type UnitHistoricalMetric =
  | (typeof UnitHistoricalMetric)[keyof typeof UnitHistoricalMetric]
  | (string & {});

export const unitHistoricalMetricSchema: EnumSchema<UnitHistoricalMetric> =
  s.enumOf<UnitHistoricalMetric>(UnitHistoricalMetric);
