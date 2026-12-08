import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * IntervalPeriod: An aggregated grouping applied to request metrics. Valid IntervalPeriod values
 * are: FIFTEEN_MIN | THIRTY_MIN | HOUR | DAY | WEEK | TOTAL. For example, if IntervalPeriod is
 * selected THIRTY_MIN, StartTime and EndTime differs by 1 day, then Connect Customer returns 48
 * results in the response. Each result is aggregated by the THIRTY_MIN period. By default Connect
 * Customer aggregates results based on the TOTAL interval period. The following list describes
 * restrictions on StartTime and EndTime based on what IntervalPeriod is requested. FIFTEEN_MIN: The
 * difference between StartTime an
 */
export const IntervalPeriod = {
  FifteenMin: "FIFTEEN_MIN",
  ThirtyMin: "THIRTY_MIN",
  Hour: "HOUR",
  Day: "DAY",
  Week: "WEEK",
  Total: "TOTAL",
} as const;
export type IntervalPeriod = (typeof IntervalPeriod)[keyof typeof IntervalPeriod] | (string & {});

export const intervalPeriodSchema: EnumSchema<IntervalPeriod> = s.enumOf<IntervalPeriod>(IntervalPeriod);
