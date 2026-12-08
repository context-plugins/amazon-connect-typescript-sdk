import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { intervalPeriodSchema, type IntervalPeriod } from "./interval-period.js";

export type IntervalDetails = {
  /** The timezone applied to requested metrics. */
  timeZone?: string;
  /**
   * IntervalPeriod: An aggregated grouping applied to request metrics. Valid IntervalPeriod values
   * are: FIFTEEN_MIN | THIRTY_MIN | HOUR | DAY | WEEK | TOTAL. For example, if IntervalPeriod is
   * selected THIRTY_MIN, StartTime and EndTime differs by 1 day, then Connect Customer returns 48
   * results in the response. Each result is aggregated by the THIRTY_MIN period. By default Connect
   * Customer aggregates results based on the TOTAL interval period. The following list describes
   * restrictions on StartTime and EndTime based on what IntervalPeriod is requested. FIFTEEN_MIN:
   * The difference between StartTime an
   */
  intervalPeriod?: IntervalPeriod;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const intervalDetailsSchema: Schema<IntervalDetails> = s.object<IntervalDetails>(
  {
    timeZone: s.optional(s.string()),
    intervalPeriod: s.optional(s.lazy(() => intervalPeriodSchema)),
    _keysMap: {
      timeZone: "TimeZone",
      intervalPeriod: "IntervalPeriod",
    },
  },
  { additionalProperties: s.json() },
);
